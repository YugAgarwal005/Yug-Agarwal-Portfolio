import express from "express";
import path from "path";
import fs from "fs";
import { GoogleGenAI, Type, ThinkingLevel } from "@google/genai";
import { Resend } from "resend";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Deprecated or legacy model prefixes that must never be used
const DEPRECATED_MODEL_PATTERNS = [
  /^gemini-1\.5-/i,
  /^gemini-2\.0-/i,
  /^gemini-pro$/i,
  /^gemini-flash-latest$/i,
  /^gemini-3-flash-preview$/i,
];

function isDeprecatedModel(name) {
  if (!name || typeof name !== "string") return true;
  const trimmed = name.trim();
  return DEPRECATED_MODEL_PATTERNS.some((re) => re.test(trimmed));
}

// Lazy-loaded Gemini client
let aiClient = null;
function getAI() {
  if (!aiClient) {
    if (!process.env.GEMINI_API_KEY) {
      throw new Error("GEMINI_API_KEY environment variable is not set.");
    }
    aiClient = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// Load grounding data lazily
let groundingContextCache = null;
const loadGroundingData = () => {
  if (groundingContextCache) return groundingContextCache;
  try {
    const summaryPath = path.join(process.cwd(), "me/summary.txt");
    const linkedinPath = path.join(process.cwd(), "me/linkedin.txt");
    const projectsPath = path.join(process.cwd(), "content/projects.json");

    const summary = fs.existsSync(summaryPath)
      ? fs.readFileSync(summaryPath, "utf-8")
      : "No summary available.";
    const linkedin = fs.existsSync(linkedinPath)
      ? fs.readFileSync(linkedinPath, "utf-8")
      : "";
    const projects = fs.existsSync(projectsPath)
      ? fs.readFileSync(projectsPath, "utf-8")
      : "[]";

    groundingContextCache = `
Resume/Summary:
${summary}

${linkedin.trim() ? `LinkedIn/Experience:\n${linkedin}\n` : ""}
Projects:
${projects}
`;
    return groundingContextCache;
  } catch (e) {
    console.error("Error loading grounding data", e);
    return "Portfolio info not available.";
  }
};

// Initialize Resend
let resend = null;
if (process.env.RESEND_API_KEY) {
  resend = new Resend(process.env.RESEND_API_KEY);
}

// Function Declarations for Gemini
const captureLead = {
  name: "captureLead",
  description: "Capture user contact information for follow-up or hiring inquiries.",
  parameters: {
    type: Type.OBJECT,
    properties: {
      name: { type: Type.STRING, description: "The name of the user." },
      email: { type: Type.STRING, description: "The email of the user." },
      message: { type: Type.STRING, description: "The message or inquiry from the user." },
    },
    required: ["name", "email"],
  },
};

function getModelChain() {
  const configured = process.env.GEMINI_MODEL;
  const models = [];
  if (configured && !isDeprecatedModel(configured)) {
    models.push(configured.trim());
  }
  // Primary: Gemini 4 Hydrogen (fast, high-quality Gemini 4 model for conversational Q&A & tool use)
  // Fallback: Gemini 3.1 Flash Lite for resilience under transient quota spikes
  const defaults = ["gemini-4-hydrogen", "gemini-3.1-flash-lite"];
  for (const m of defaults) {
    if (!models.includes(m)) models.push(m);
  }
  return models;
}

// API Routes
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    model: getModelChain()[0],
    env: process.env.NODE_ENV,
    vercel: !!process.env.VERCEL,
  });
});

app.post("/api/chat", async (req, res) => {
  const { messages } = req.body;
  if (!messages || !Array.isArray(messages) || messages.length === 0) {
    return res.status(400).json({ error: "Invalid messages" });
  }

  // Sanitize messages and ensure the last turn is a non-empty user message
  const sanitized = messages
    .filter((m) => m && typeof m.content === "string" && m.content.trim().length > 0)
    .map((m) => ({
      role: m.role === "assistant" || m.role === "model" ? "model" : "user",
      content: m.content.trim(),
    }));

  if (sanitized.length === 0) {
    return res.status(400).json({ error: "Message content cannot be empty." });
  }

  const latestMessage = sanitized[sanitized.length - 1];
  if (latestMessage.role !== "user") {
    return res.status(400).json({ error: "Latest message must be from the user." });
  }

  // Build valid history: strip any leading assistant greeting so history starts with a user turn
  let rawHistory = sanitized.slice(0, -1);
  while (rawHistory.length > 0 && rawHistory[0].role === "model") {
    rawHistory = rawHistory.slice(1);
  }
  const history = rawHistory.map((m) => ({
    role: m.role,
    parts: [{ text: m.content }],
  }));

  try {
    const ai = getAI();
    const groundingContext = loadGroundingData();
    const modelsToTry = getModelChain();

    let lastError = null;
    let responseText = "";
    let successfulModel = "";

    for (const modelName of modelsToTry) {
      try {
        console.log(`[CHAT] Attempting with model: ${modelName}`);

        const config = {
          systemInstruction: `You are the AI assistant for Yug Agarwal's portfolio.
Your goal is to answer questions about Yug's background, competitive programming standings, achievements, skills, and projects based accurately on the provided context.
If you don't know the answer, politely say so rather than inventing facts.
If a user seems interested in working with Yug, hiring him, or sharing contact details for follow-up, use the 'captureLead' tool to gather their contact info.
Keep responses helpful, professional, well-formatted in clean Markdown, and concise.

Context about Yug:
${groundingContext}`,
          tools: [{ functionDeclarations: [captureLead] }],
        };

        // Use low thinking latency on Gemini 4 Hydrogen for crisp interactive chat
        if (modelName === "gemini-4-hydrogen") {
          config.thinkingConfig = { thinkingLevel: ThinkingLevel.LOW };
        }

        const chat = ai.chats.create({
          model: modelName,
          config,
          history,
        });

        const result = await chat.sendMessage({ message: latestMessage.content });
        const functionCalls = result.functionCalls;

        if (functionCalls && functionCalls.length > 0) {
          for (const fc of functionCalls) {
            if (fc.name === "captureLead") {
              const { name, email, message } = fc.args || {};
              console.log(`[LEAD CAPTURED] Name: ${name}, Email: ${email}, Message: ${message}`);

              if (resend && process.env.NOTIFY_EMAIL) {
                try {
                  await resend.emails.send({
                    from: process.env.RESEND_FROM || "onboarding@resend.dev",
                    to: process.env.NOTIFY_EMAIL,
                    subject: `New Lead from Portfolio: ${name}`,
                    text: `Name: ${name}\nEmail: ${email}\nMessage: ${message || "N/A"}`,
                  });
                } catch (err) {
                  console.error("Failed to send email via Resend", err);
                }
              }
              return res.json({
                message:
                  result.text?.trim() ||
                  "Thank you for reaching out! I've captured your details and Yug will get back to you soon.",
                model: modelName,
              });
            }
          }
        }

        responseText = result.text?.trim() || "";
        if (!responseText) {
          throw new Error("Model returned an empty response.");
        }
        successfulModel = modelName;
        break;
      } catch (error) {
        lastError = error;
        const msg = String(error?.message || "");
        const status =
          error?.status ||
          (msg.includes("429")
            ? 429
            : msg.includes("503")
              ? 503
              : msg.includes("404")
                ? 404
                : 500);

        console.warn(`[CHAT] Model ${modelName} failed with status ${status}:`, msg);

        if (status !== 429 && status !== 404 && status !== 503) {
          break;
        }
      }
    }

    if (successfulModel) {
      console.log(`[CHAT] Successfully responded with ${successfulModel}`);
      return res.json({ message: responseText, model: successfulModel });
    }

    const error = lastError || {};
    const msg = String(error.message || "");
    const isQuota = msg.includes("429") || error.status === 429;
    const isAuth =
      error.status === 403 ||
      msg.includes("PERMISSION_DENIED") ||
      msg.includes("API_KEY_INVALID");

    if (isAuth) {
      return res.status(403).json({
        error: "Gemini API key is missing or invalid. Please check your API key in Settings > Secrets.",
      });
    }

    if (isQuota) {
      const retryMatch = msg.match(/retry in ([\d.]+)s/);
      const waitTime = retryMatch ? `${Math.ceil(parseFloat(retryMatch[1]))}s` : "a few seconds";
      return res.status(429).json({
        error: `Quota exceeded for available models. Please try again in ${waitTime}.`,
      });
    }

    res.status(error.status || 500).json({ error: msg || "Failed to generate response" });
  } catch (outerError) {
    console.error("Critical Chat Error:", outerError);
    res.status(500).json({ error: "A critical error occurred while contacting the AI assistant." });
  }
});

// Vite middleware
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    try {
      const { createServer: createViteServer } = await import("vite");
      const vite = await createViteServer({
        server: { middlewareMode: true },
        appType: "spa",
      });
      app.use(vite.middlewares);
    } catch (e) {
      console.error("Failed to start Vite server:", e);
    }
  } else {
    const distPath = path.join(process.cwd(), "dist");
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
      app.get("*", (req, res) => {
        if (req.path.startsWith("/api")) return;
        res.sendFile(path.join(distPath, "index.html"));
      });
    }
  }

  if (process.env.NODE_ENV !== "production" || !process.env.VERCEL) {
    app.listen(PORT, "0.0.0.0", () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  }
}

startServer();

export default app;
