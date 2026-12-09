import React from "react";
import Monogram from "./Monogram";

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("ErrorBoundary caught an error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          className="min-h-screen flex flex-col items-center justify-center p-6 text-center"
          style={{ backgroundColor: "var(--bg)", color: "var(--text)" }}
        >
          <div
            className="max-w-md w-full p-8 sm:p-10 rounded-2xl space-y-5"
            style={{
              backgroundColor: "var(--surface)",
              border: "1px solid var(--border)",
            }}
          >
            <div className="flex justify-center">
              <Monogram size={44} />
            </div>
            <h1 className="font-editorial text-2xl sm:text-3xl font-medium tracking-tight">
              Something went <em>wrong</em>
            </h1>
            <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
              An unexpected interface error occurred. Return to the homepage to reload the portfolio cleanly.
            </p>
            <button
              type="button"
              onClick={() => {
                window.location.href = "/";
              }}
              className="w-full h-11 rounded-lg text-sm font-semibold cursor-pointer transition-colors"
              style={{
                backgroundColor: "var(--accent)",
                color: "#0b0e11",
              }}
            >
              Return Home
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
