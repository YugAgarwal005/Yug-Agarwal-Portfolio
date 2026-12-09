import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, ArrowRight, ArrowUpRight, CheckCircle2, ChevronDown, Loader2, AlertCircle } from "lucide-react";
import { siteConfig } from "@/src/lib/site";
import { usePortfolio } from "@/src/context/PortfolioContext";

const WEB3FORMS_ACCESS_KEY = "871ef633-313f-4c14-9fb6-f2f98af7445b";

const OPPORTUNITY_OPTIONS = [
  "Internship (Software / Full-Stack)",
  "Full-Time Role",
  "Project / Freelance",
  "Collaboration",
  "Just saying hi",
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactModal() {
  const { contactOpen, closeContact, prefersReducedMotion } = usePortfolio();
  const dialogRef = useRef(null);
  const nameInputRef = useRef(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [opportunity, setOpportunity] = useState(OPPORTUNITY_OPTIONS[0]);
  const [message, setMessage] = useState("");
  const [botcheck, setBotcheck] = useState(false);

  const [status, setStatus] = useState("idle"); // "idle" | "sending" | "success" | "error"
  const [errorMsg, setErrorMsg] = useState("");

  // Reset error when reopening after close; focus first input on open
  useEffect(() => {
    if (!contactOpen) return;
    if (status === "error") {
      setStatus("idle");
      setErrorMsg("");
    }
    const timer = setTimeout(() => {
      if (status !== "success") {
        nameInputRef.current?.focus();
      } else {
        const closeBtn = dialogRef.current?.querySelector("[data-close-btn]");
        closeBtn?.focus();
      }
    }, 40);
    return () => clearTimeout(timer);
  }, [contactOpen, status]);

  // Escape dismissal + focus trap inside dialog
  useEffect(() => {
    if (!contactOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeContact();
        return;
      }

      if (e.key === "Tab" && dialogRef.current) {
        const focusable = Array.from(
          dialogRef.current.querySelectorAll(
            'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]):not([type="hidden"]):not([tabindex="-1"]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        ).filter((el) => el.offsetParent !== null);

        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === first || !dialogRef.current.contains(document.activeElement)) {
            e.preventDefault();
            last.focus();
          }
        } else if (document.activeElement === last || !dialogRef.current.contains(document.activeElement)) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [contactOpen, closeContact]);

  const handleClose = () => {
    closeContact();
    if (status === "success") {
      setTimeout(() => {
        setStatus("idle");
        setName("");
        setEmail("");
        setOpportunity(OPPORTUNITY_OPTIONS[0]);
        setMessage("");
        setErrorMsg("");
      }, 220);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === "sending") return;

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName) {
      setStatus("error");
      setErrorMsg("Please enter your name.");
      return;
    }
    if (!EMAIL_RE.test(trimmedEmail)) {
      setStatus("error");
      setErrorMsg("Please enter a valid email address.");
      return;
    }
    if (trimmedMessage.length < 10) {
      setStatus("error");
      setErrorMsg("Please enter a message of at least 10 characters.");
      return;
    }

    setStatus("sending");
    setErrorMsg("");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          name: trimmedName,
          email: trimmedEmail,
          subject: `Portfolio: ${opportunity} — ${trimmedName}`,
          message: trimmedMessage,
          botcheck,
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok || data.success === false) {
        throw new Error(data.message || "Unable to send your message right now.");
      }

      setStatus("success");
    } catch (err) {
      setStatus("error");
      setErrorMsg(
        err instanceof Error && err.message
          ? err.message
          : "Something went wrong while sending your message."
      );
    }
  };

  return (
    <AnimatePresence>
      {contactOpen && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-modal-title"
          data-lenis-prevent
        >
          {/* Blurred Dimmed Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={handleClose}
            className="fixed inset-0 backdrop-blur-sm"
            style={{ backgroundColor: "rgba(11, 14, 17, 0.78)" }}
          />

          {/* Dark Surface Dialog Container */}
          <motion.div
            ref={dialogRef}
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            data-lenis-prevent
            className="relative z-10 w-full max-w-[560px] max-h-[90dvh] overflow-y-auto rounded-2xl bg-[var(--surface)] border border-[var(--border)] text-[var(--text)] my-auto"
            style={{
              boxShadow: "0 28px 72px -20px rgba(0, 0, 0, 0.88)",
            }}
          >
            {/* Gold Hairline Top Edge */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-[1.5px]"
              style={{ backgroundColor: "rgba(240, 180, 76, 0.65)" }}
            />

            <div className="p-5 sm:p-7 space-y-5">
              {/* Header */}
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="eyebrow-label text-[var(--accent)]">
                    GET IN TOUCH
                  </div>
                  <h2
                    id="contact-modal-title"
                    className="font-editorial text-2xl sm:text-3xl font-medium tracking-tight text-[var(--text)]"
                  >
                    Let&apos;s build something <em>together</em>.
                  </h2>
                  <p className="text-xs sm:text-sm text-[var(--muted)]">
                    Have a role, project or opportunity? Send a message below.
                  </p>
                </div>

                <button
                  type="button"
                  data-close-btn
                  onClick={handleClose}
                  aria-label="Close contact modal"
                  className="p-2 rounded-lg shrink-0 cursor-pointer transition-colors bg-[var(--surface-2)] text-[var(--muted)] border border-[var(--border)] hover:border-[var(--accent-border)] hover:text-[var(--text)]"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Status Announcer */}
              <div className="sr-only" aria-live="polite">
                {status === "sending" && "Sending your message."}
                {status === "success" && "Thanks — I'll get back to you soon."}
                {status === "error" && errorMsg}
              </div>

              {status === "success" ? (
                <div className="py-8 px-4 rounded-xl text-center space-y-4 bg-[var(--surface-2)] border border-[var(--border)]">
                  <div className="mx-auto size-12 rounded-full flex items-center justify-center bg-[var(--accent-2-soft)] border border-[var(--accent-2-border)] text-[var(--accent-2)]">
                    <CheckCircle2 size={24} aria-hidden="true" />
                  </div>
                  <p className="font-editorial text-xl font-medium text-[var(--text)]">
                    Thanks — I&apos;ll get back to you soon.
                  </p>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[#0b0e11]"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  {/* Hidden Honeypot */}
                  <input
                    type="checkbox"
                    name="botcheck"
                    checked={botcheck}
                    onChange={(e) => setBotcheck(e.target.checked)}
                    tabIndex={-1}
                    autoComplete="off"
                    className="hidden"
                    aria-hidden="true"
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="contact-name" className="eyebrow-label block text-[var(--muted)]">
                        Your name *
                      </label>
                      <input
                        ref={nameInputRef}
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Jane Doe"
                        disabled={status === "sending"}
                        className="w-full h-11 px-3.5 rounded-lg text-sm bg-[var(--surface-2)] text-[var(--text)] border border-[var(--border-strong)] placeholder:text-[var(--muted)]/60 focus:outline-none focus:border-[var(--accent)] focus:ring-1 focus:ring-[var(--accent)] transition-colors disabled:opacity-60"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="contact-email" className="eyebrow-label block text-[var(--muted)]">
                        Your email *
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        disabled={status === "sending"}
                        className="w-full h-11 px-3.5 rounded-lg text-sm bg-[var(--surface-2)] text-[var(--text)] border border-[var(--border-strong)] placeholder:text-[var(--muted)]/60 focus:outline-none focus:border-[var(--accent)] focus:ring-1 focus:ring-[var(--accent)] transition-colors disabled:opacity-60"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-opportunity" className="eyebrow-label block text-[var(--muted)]">
                      Opportunity type
                    </label>
                    <div className="relative">
                      <select
                        id="contact-opportunity"
                        name="opportunity"
                        value={opportunity}
                        onChange={(e) => setOpportunity(e.target.value)}
                        disabled={status === "sending"}
                        style={{ colorScheme: "dark" }}
                        className="w-full h-11 pl-3.5 pr-10 rounded-lg text-sm appearance-none bg-[var(--surface-2)] text-[var(--text)] border border-[var(--border-strong)] focus:outline-none focus:border-[var(--accent)] focus:ring-1 focus:ring-[var(--accent)] transition-colors cursor-pointer disabled:opacity-60"
                      >
                        {OPPORTUNITY_OPTIONS.map((opt) => (
                          <option key={opt} value={opt} className="bg-[#181d24] text-[#ece9e2]">
                            {opt}
                          </option>
                        ))}
                      </select>
                      <ChevronDown
                        size={16}
                        aria-hidden="true"
                        className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[var(--muted)]"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-message" className="eyebrow-label block text-[var(--muted)]">
                      Message *
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      required
                      minLength={10}
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell me about the role, timeline, or project..."
                      disabled={status === "sending"}
                      className="w-full p-3.5 rounded-lg text-sm resize-y min-h-[108px] bg-[var(--surface-2)] text-[var(--text)] border border-[var(--border-strong)] placeholder:text-[var(--muted)]/60 focus:outline-none focus:border-[var(--accent)] focus:ring-1 focus:ring-[var(--accent)] transition-colors disabled:opacity-60"
                    />
                  </div>

                  {status === "error" && (
                    <div
                      role="alert"
                      className="p-3 rounded-lg text-xs sm:text-sm flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-[rgba(239,68,68,0.1)] border border-[rgba(239,68,68,0.35)] text-[#fca5a5]"
                    >
                      <div className="flex items-start gap-2">
                        <AlertCircle size={15} className="shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{errorMsg}</span>
                      </div>
                      <a
                        href={siteConfig.links.gmailCompose}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-semibold underline underline-offset-2 text-[var(--accent)] hover:text-[var(--accent-hover)] shrink-0"
                      >
                        <span>Send via Gmail instead</span>
                        <ArrowUpRight size={13} aria-hidden="true" />
                      </a>
                    </div>
                  )}

                  <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <a
                      href={siteConfig.links.gmailCompose}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-[var(--muted)] hover:text-[var(--accent)] transition-colors"
                    >
                      <span>Or email via Gmail</span>
                      <ArrowUpRight size={12} aria-hidden="true" />
                    </a>

                    <button
                      type="submit"
                      disabled={status === "sending"}
                      className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-lg text-sm font-semibold cursor-pointer transition-colors bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[#0b0e11] disabled:opacity-65 disabled:cursor-not-allowed"
                    >
                      {status === "sending" ? (
                        <>
                          <Loader2 size={15} className="animate-spin" aria-hidden="true" />
                          <span>Sending...</span>
                        </>
                      ) : (
                        <>
                          <span>Send message</span>
                          <ArrowRight size={15} aria-hidden="true" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
