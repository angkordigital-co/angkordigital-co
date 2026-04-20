"use client";

import { useState } from "react";

type FormState = "idle" | "submitting" | "success" | "error";

export default function GeoAuditForm() {
  const [state, setState] = useState<FormState>("idle");
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setState("submitting");

    const fd = new FormData(event.currentTarget);
    const payload = {
      name: String(fd.get("name") ?? "").trim(),
      url: String(fd.get("url") ?? "").trim(),
      email: String(fd.get("email") ?? "").trim(),
    };

    try {
      const res = await fetch("/api/audit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json().catch(() => ({}))) as {
        error?: string;
      };
      if (!res.ok) {
        throw new Error(
          data.error ?? "Something went wrong. Please try again."
        );
      }
      window.location.href = "/geo-audit/thank-you";
    } catch (err) {
      setState("error");
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  const busy = state === "submitting";

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto max-w-xl rounded-2xl bg-navy-900/80 border border-navy-800 p-6 md:p-8 text-left space-y-4"
      noValidate
    >
      <div>
        <label
          htmlFor="audit-name"
          className="block text-sm font-medium text-slate-300 mb-1.5"
        >
          Your name
        </label>
        <input
          id="audit-name"
          name="name"
          type="text"
          autoComplete="name"
          disabled={busy}
          className="w-full px-4 py-3 rounded-lg bg-navy-950 border border-navy-700 text-slate-50 placeholder:text-slate-500 focus:border-solar-500 focus:outline-none focus:ring-2 focus:ring-solar-500/30 disabled:opacity-60"
          placeholder="Jane Smith"
        />
      </div>

      <div>
        <label
          htmlFor="audit-url"
          className="block text-sm font-medium text-slate-300 mb-1.5"
        >
          Website URL <span className="text-solar-500">*</span>
        </label>
        <input
          id="audit-url"
          name="url"
          type="url"
          autoComplete="url"
          required
          disabled={busy}
          className="w-full px-4 py-3 rounded-lg bg-navy-950 border border-navy-700 text-slate-50 placeholder:text-slate-500 focus:border-solar-500 focus:outline-none focus:ring-2 focus:ring-solar-500/30 disabled:opacity-60"
          placeholder="https://yourcompany.com"
        />
      </div>

      <div>
        <label
          htmlFor="audit-email"
          className="block text-sm font-medium text-slate-300 mb-1.5"
        >
          Email address <span className="text-solar-500">*</span>
        </label>
        <input
          id="audit-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          disabled={busy}
          className="w-full px-4 py-3 rounded-lg bg-navy-950 border border-navy-700 text-slate-50 placeholder:text-slate-500 focus:border-solar-500 focus:outline-none focus:ring-2 focus:ring-solar-500/30 disabled:opacity-60"
          placeholder="jane@yourcompany.com"
        />
      </div>

      <button
        type="submit"
        disabled={busy}
        className="w-full px-6 py-4 rounded-lg bg-solar-500 hover:bg-solar-400 disabled:bg-solar-500/60 disabled:cursor-not-allowed text-navy-950 font-semibold transition-all duration-200 hover:shadow-glow active:scale-[0.98]"
      >
        {busy ? "Starting your audit…" : "Get my free GEO audit"}
      </button>

      {error && (
        <p
          role="alert"
          className="text-sm text-red-300 bg-red-900/20 border border-red-800/50 rounded-lg px-4 py-3"
        >
          {error}
        </p>
      )}

      <p className="text-xs text-slate-500 text-center">
        By submitting you agree to receive your audit report and one follow-up
        email from Angkor Digital. See our{" "}
        <a href="/privacy" className="underline hover:text-slate-300">
          privacy policy
        </a>
        .
      </p>
    </form>
  );
}
