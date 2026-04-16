"use client";

import { useEffect } from "react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error("Global error:", error);
  }, [error]);

  return (
    <html lang="en">
      <body style={{ margin: 0, backgroundColor: "#0a0f1a" }}>
        <main
          style={{
            minHeight: "100vh",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: "#0a0f1a",
            fontFamily:
              'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
          }}
        >
          <div
            style={{
              textAlign: "center",
              padding: "48px 24px",
              maxWidth: "600px",
            }}
          >
            {/* Error Icon */}
            <div
              style={{
                marginBottom: "32px",
                display: "flex",
                justifyContent: "center",
              }}
            >
              <div
                style={{
                  width: "128px",
                  height: "128px",
                  borderRadius: "50%",
                  backgroundColor: "rgba(239, 68, 68, 0.1)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  border: "1px solid rgba(239, 68, 68, 0.2)",
                }}
              >
                <svg
                  width="64"
                  height="64"
                  fill="none"
                  stroke="#ef4444"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                  />
                </svg>
              </div>
            </div>

            {/* Title */}
            <h1
              style={{
                fontSize: "32px",
                fontWeight: "bold",
                color: "#f8fafc",
                marginBottom: "16px",
              }}
            >
              Critical Error
            </h1>

            {/* Description */}
            <p
              style={{
                color: "#94a3b8",
                fontSize: "18px",
                marginBottom: "32px",
                lineHeight: 1.6,
              }}
            >
              A critical error has occurred. Please refresh the page or contact
              support if the problem persists.
            </p>

            {/* Error digest */}
            {error.digest && (
              <p
                style={{
                  color: "#64748b",
                  fontSize: "14px",
                  marginBottom: "24px",
                  fontFamily: "monospace",
                }}
              >
                Error ID: {error.digest}
              </p>
            )}

            {/* Actions */}
            <div
              style={{
                display: "flex",
                gap: "16px",
                justifyContent: "center",
                flexWrap: "wrap",
              }}
            >
              <button
                onClick={reset}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "12px 24px",
                  backgroundColor: "#fbbf24",
                  color: "#0a0f1a",
                  fontWeight: "600",
                  borderRadius: "8px",
                  border: "none",
                  cursor: "pointer",
                  fontSize: "16px",
                  transition: "background-color 0.3s",
                }}
                onMouseOver={(e) =>
                  (e.currentTarget.style.backgroundColor = "#fcd34d")
                }
                onMouseOut={(e) =>
                  (e.currentTarget.style.backgroundColor = "#fbbf24")
                }
              >
                Try Again
              </button>

              {/* Plain <a> is intentional here — global-error.tsx replaces the entire
                  <html> tree when root-level rendering crashes. next/link depends on
                  app router state which may be broken in that scenario. */}
              {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
              <a
                href="/"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "12px 24px",
                  border: "1px solid #334155",
                  color: "#e2e8f0",
                  fontWeight: "600",
                  borderRadius: "8px",
                  textDecoration: "none",
                  fontSize: "16px",
                  transition: "all 0.3s",
                }}
              >
                Back to Home
              </a>
            </div>
          </div>
        </main>
      </body>
    </html>
  );
}
