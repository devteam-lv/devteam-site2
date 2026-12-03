import { ReplitConnectors } from "@replit/connectors-sdk";
import { SubmitContactMessageBody } from "@workspace/api-zod";
import { Router, type IRouter } from "express";

const router: IRouter = Router();

const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 3;
const requestCounts = new Map<string, { count: number; windowStartedAt: number }>();

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[character] ?? character;
  });
}

function isRateLimited(ip: string, now: number): boolean {
  const existing = requestCounts.get(ip);

  if (!existing || now - existing.windowStartedAt >= RATE_LIMIT_WINDOW_MS) {
    requestCounts.set(ip, { count: 1, windowStartedAt: now });
    if (requestCounts.size > 5000) {
      for (const [address, entry] of requestCounts) {
        if (now - entry.windowStartedAt >= RATE_LIMIT_WINDOW_MS) {
          requestCounts.delete(address);
        }
      }
    }
    return false;
  }

  if (existing.count >= RATE_LIMIT_MAX_REQUESTS) return true;
  existing.count += 1;
  return false;
}

router.post("/contact", async (req, res): Promise<void> => {
  const parsed = SubmitContactMessageBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Please check the required fields and try again." });
    return;
  }

  const { name, email, phone, message, companyWebsite } = parsed.data;

  // Quietly accept filled honeypot submissions without sending email.
  if (companyWebsite?.trim()) {
    res.json({ ok: true });
    return;
  }

  const now = Date.now();
  const clientIp = req.ip ?? req.socket.remoteAddress ?? "unknown";
  if (isRateLimited(clientIp, now)) {
    res.setHeader("Retry-After", "900");
    res.status(429).json({ error: "Too many requests. Please try again later." });
    return;
  }

  const plainText = [
    "New contact request from DEVTEAM.lv",
    "",
    `Name: ${name}`,
    `Email: ${email}`,
    `Phone: ${phone?.trim() || "Not provided"}`,
    "",
    "Message:",
    message,
  ].join("\n");

  const html = `
    <h2>New contact request from DEVTEAM.lv</h2>
    <p><strong>Name:</strong> ${escapeHtml(name)}</p>
    <p><strong>Email:</strong> ${escapeHtml(email)}</p>
    <p><strong>Phone:</strong> ${escapeHtml(phone?.trim() || "Not provided")}</p>
    <p><strong>Message:</strong></p>
    <p>${escapeHtml(message).replace(/\r?\n/g, "<br>")}</p>
  `;

  try {
    const connectors = new ReplitConnectors();
    const response = await connectors.proxy("resend", "/emails", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        from: "DEVTEAM Website <website@devteam.lv>",
        to: ["info@devteam.lv"],
        reply_to: email,
        subject: `Website contact request — ${name}`,
        text: plainText,
        html,
      }),
    });

    if (!response.ok) {
      req.log.error(
        { statusCode: response.status },
        "Contact email provider rejected a request",
      );
      res.status(502).json({ error: "We could not send your message. Please try again later." });
      return;
    }

    res.json({ ok: true });
  } catch {
    req.log.error("Contact email delivery failed");
    res.status(502).json({ error: "We could not send your message. Please try again later." });
  }
});

export default router;
