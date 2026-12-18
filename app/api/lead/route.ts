import { NextResponse } from "next/server";
import { site } from "@/lib/site";

export const runtime = "nodejs";

const LIMITS: Record<string, number> = {
  name: 120,
  email: 200,
  website: 300,
  business: 160,
  message: 4000,
};

function clean(value: unknown, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function POST(req: Request) {
  const to = process.env.LEAD_EMAIL;
  if (!to) {
    console.error("LEAD_EMAIL is not set; lead not delivered.");
    return NextResponse.json({ ok: false, reason: "not-configured" }, { status: 503 });
  }

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, reason: "bad-request" }, { status: 400 });
  }

  // Bots fill the hidden field or submit faster than a person can type.
  const startedAt = Number(body.startedAt);
  if (clean(body.company_url, 200) || (startedAt && Date.now() - startedAt < 2500)) {
    return NextResponse.json({ ok: true });
  }

  const form = body.form === "audit" ? "Free audit" : "Contact";
  const fields = Object.fromEntries(
    Object.entries(LIMITS).map(([key, max]) => [key, clean(body[key], max)]),
  );

  if (!fields.name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
    return NextResponse.json({ ok: false, reason: "invalid" }, { status: 422 });
  }

  const payload = {
    _subject: `${form === "Free audit" ? "Free audit request" : "New enquiry"} from ${fields.name} (nirjharpaul.com)`,
    _template: "table",
    _captcha: "false",
    _replyto: fields.email,
    Form: form,
    Name: fields.name,
    Email: fields.email,
    Website: fields.website || "-",
    Business: fields.business || "-",
    Message: fields.message || "-",
  };

  try {
    const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(to)}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Origin: site.url,
        Referer: `${site.url}/`,
      },
      body: JSON.stringify(payload),
      cache: "no-store",
    });
    const data = (await res.json().catch(() => ({}))) as { success?: string | boolean; message?: string };
    const delivered = res.ok && String(data.success) === "true";
    if (!delivered) {
      console.error("FormSubmit did not accept the lead:", res.status, data.message);
      return NextResponse.json({ ok: false, reason: "upstream" }, { status: 502 });
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("FormSubmit request failed:", err);
    return NextResponse.json({ ok: false, reason: "upstream" }, { status: 502 });
  }
}
