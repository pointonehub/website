import { Resend } from "resend";

const recipient = process.env.CONTACT_TO_EMAIL || "pointoneconsult@gmail.com";
const maxRequestBytes = 8_192;

type ContactPayload = {
  name?: unknown;
  company?: unknown;
  email?: unknown;
  context?: unknown;
  honeypot?: unknown;
};

function asText(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[character];
  });
}

export async function POST(request: Request) {
  const contentLength = Number(request.headers.get("content-length") || 0);
  if (contentLength > maxRequestBytes) {
    return Response.json(
      { error: "Your message is too large." },
      { status: 413 },
    );
  }

  let payload: ContactPayload;
  try {
    const body: unknown = await request.json();
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return Response.json({ error: "Invalid request." }, { status: 400 });
    }
    payload = body as ContactPayload;
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  if (
    new TextEncoder().encode(JSON.stringify(payload)).byteLength >
    maxRequestBytes
  ) {
    return Response.json(
      { error: "Your message is too large." },
      { status: 413 },
    );
  }

  // Never report a honeypot submission as sent: no email is sent on this path.
  if (asText(payload.honeypot)) {
    console.warn(
      "Discarded contact submission because the honeypot was filled.",
    );
    return Response.json(
      { error: "We couldn’t send your message. Please try again." },
      { status: 400 },
    );
  }

  const name = asText(payload.name);
  const company = asText(payload.company);
  const email = asText(payload.email);
  const context = asText(payload.context);

  if (
    !name ||
    name.length > 120 ||
    !company ||
    company.length > 160 ||
    !email ||
    email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    !context ||
    context.length > 5_000
  ) {
    return Response.json(
      { error: "Please check the form fields and try again." },
      { status: 400 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  if (!apiKey || !from) {
    console.error(
      "Contact form email is not configured: RESEND_API_KEY or RESEND_FROM_EMAIL is missing.",
    );
    return Response.json(
      { error: "The contact form is temporarily unavailable." },
      { status: 503 },
    );
  }

  const resend = new Resend(apiKey);
  const safeName = escapeHtml(name);
  const safeCompany = escapeHtml(company);
  const safeEmail = escapeHtml(email);
  const safeContext = escapeHtml(context);
  const subjectCompany = company.replace(/[\r\n]+/g, " ").slice(0, 160);

  try {
    const { error } = await resend.emails.send({
      from,
      to: [recipient],
      replyTo: email,
      subject: `New Point One website inquiry — ${subjectCompany}`,
      text: [
        "New website inquiry for Point One",
        `Name: ${name}`,
        `Company: ${company}`,
        `Email: ${email}`,
        "",
        "Engagement context:",
        context,
      ].join("\n"),
      html: `<h2>New Business inquiry</h2><p><strong>Name:</strong> ${safeName}</p><p><strong>Company:</strong> ${safeCompany}</p><p><strong>Email:</strong> ${safeEmail}</p><h3>Engagement context</h3><p style="white-space:pre-wrap">${safeContext}</p>`,
    });

    if (error) {
      console.error("Resend rejected a contact inquiry:", error.message);
      return Response.json(
        { error: "We couldn’t send your message. Please try again." },
        { status: 502 },
      );
    }

    return Response.json({ ok: true });
  } catch (error) {
    console.error(
      "Resend contact email failed:",
      error instanceof Error ? error.message : "Unknown error",
    );
    return Response.json(
      { error: "We couldn’t send your message. Please try again." },
      { status: 502 },
    );
  }
}
