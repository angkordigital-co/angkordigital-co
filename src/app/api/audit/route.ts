import { NextResponse } from "next/server";

export const runtime = "nodejs";

interface AuditRequest {
  name?: string;
  url?: string;
  email?: string;
}

function isValidUrl(raw: string): boolean {
  try {
    const u = new URL(raw.startsWith("http") ? raw : `https://${raw}`);
    return ["http:", "https:"].includes(u.protocol);
  } catch {
    return false;
  }
}

function isValidEmail(raw: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(raw);
}

export async function POST(request: Request) {
  let body: AuditRequest;
  try {
    body = (await request.json()) as AuditRequest;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const name = (body.name ?? "").trim();
  const url = (body.url ?? "").trim();
  const email = (body.email ?? "").trim();

  if (!url || !isValidUrl(url)) {
    return NextResponse.json(
      { error: "A valid website URL is required." },
      { status: 400 }
    );
  }
  if (!email || !isValidEmail(email)) {
    return NextResponse.json(
      { error: "A valid email address is required." },
      { status: 400 }
    );
  }

  const webhookUrl = process.env.N8N_AUDIT_WEBHOOK_URL;
  if (!webhookUrl) {
    console.error("N8N_AUDIT_WEBHOOK_URL is not configured.");
    return NextResponse.json(
      {
        error:
          "Audit service is not yet configured. Please email hello@angkordigital.co.",
      },
      { status: 503 }
    );
  }

  try {
    const res = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, url, email }),
      signal: AbortSignal.timeout(10_000),
    });

    if (!res.ok) {
      const text = await res.text().catch(() => "");
      console.error(`Audit webhook returned ${res.status}: ${text}`);
      return NextResponse.json(
        { error: "Audit service is temporarily unavailable." },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Audit webhook call failed:", err);
    return NextResponse.json(
      { error: "Audit service is temporarily unavailable." },
      { status: 502 }
    );
  }
}
