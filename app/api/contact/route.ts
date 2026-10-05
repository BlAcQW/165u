// Receives the contact form, validates it, and emails it via Resend (https://resend.com).
// Without RESEND_API_KEY set (e.g. local development) the message is only logged.
// Environment variables are listed in .env.example.

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const escape = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export async function POST(request: Request) {
  let data: Record<string, unknown>;
  try {
    data = await request.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  const field = (key: string, max: number) => String(data[key] ?? "").trim().slice(0, max);
  const message = {
    name: field("name", 200),
    email: field("email", 200),
    company: field("company", 200),
    topic: field("topic", 100),
    message: field("message", 5000),
  };

  if (!message.name || !message.message) {
    return Response.json({ error: "Please fill in your name and message." }, { status: 400 });
  }
  if (!EMAIL.test(message.email)) {
    return Response.json({ error: "Please enter a valid email address." }, { status: 400 });
  }

  const { RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL } = process.env;
  if (!RESEND_API_KEY || !CONTACT_TO_EMAIL) {
    console.log("[contact] email not configured — enquiry received:", message);
    return Response.json({ ok: true });
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: CONTACT_FROM_EMAIL || "Website <onboarding@resend.dev>",
      to: CONTACT_TO_EMAIL.split(",").map((s) => s.trim()),
      reply_to: message.email,
      subject: `${message.topic || "Enquiry"} from ${message.name}`,
      html: `
        <p><strong>Name:</strong> ${escape(message.name)}</p>
        <p><strong>Email:</strong> ${escape(message.email)}</p>
        <p><strong>Organisation:</strong> ${escape(message.company || "—")}</p>
        <p><strong>Enquiry type:</strong> ${escape(message.topic || "—")}</p>
        <p style="white-space:pre-wrap">${escape(message.message)}</p>`,
    }),
  });

  if (!res.ok) {
    console.error("[contact] Resend error", res.status, await res.text());
    return Response.json({ error: "Sorry, your message couldn't be sent. Please email us directly." }, { status: 502 });
  }
  return Response.json({ ok: true });
}
