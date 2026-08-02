import nodemailer from "nodemailer";
import type Transporter from "nodemailer/lib/mailer";

const PLACEHOLDER_PASS = "your_gmail_app_password_here";

export function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

type ContactEmailData = {
  name: string;
  email: string;
  company?: string;
  phone?: string;
  subject: string;
  message: string;
};

type ReviewEmailData = {
  name: string;
  email: string;
  company?: string;
  role?: string;
  rating: number;
  message: string;
  consent: true;
};

export class EmailConfigError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "EmailConfigError";
  }
}

export class EmailSendError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "EmailSendError";
  }
}

function sanitizeEnv(value: string | undefined): string {
  if (!value) return "";
  return value
    .replace(/^\uFEFF/, "")
    .trim()
    .replace(/^["']|["']$/g, "");
}

function getSmtpConfig() {
  const user = sanitizeEnv(process.env.SMTP_USER);
  const pass = sanitizeEnv(process.env.SMTP_PASS).replace(/\s+/g, "");

  if (!user || !pass) {
    return null;
  }

  if (pass === PLACEHOLDER_PASS) {
    return null;
  }

  if (pass.length !== 16) {
    throw new EmailConfigError(
      "SMTP_PASS must be a 16-character Google App Password (no spaces). Generate a new one at https://myaccount.google.com/apppasswords"
    );
  }

  return { user, pass };
}

async function createGmailTransporter(
  user: string,
  pass: string
): Promise<Transporter> {
  const transports = [
    {
      name: "gmail-service",
      options: {
        service: "gmail",
        auth: { user, pass },
      },
    },
    {
      name: "smtp-587",
      options: {
        host: "smtp.gmail.com",
        port: 587,
        secure: false,
        auth: { user, pass },
      },
    },
    {
      name: "smtp-465",
      options: {
        host: "smtp.gmail.com",
        port: 465,
        secure: true,
        auth: { user, pass },
      },
    },
  ];

  let lastError: Error | undefined;

  for (const transport of transports) {
    const transporter = nodemailer.createTransport(transport.options);
    try {
      await transporter.verify();
      return transporter;
    } catch (error) {
      lastError = error instanceof Error ? error : new Error(String(error));
    }
  }

  throw lastError ?? new Error("Could not connect to Gmail SMTP");
}

function formatSmtpError(error: unknown): string {
  const message = error instanceof Error ? error.message : String(error);

  if (message.includes("Invalid login") || message.includes("535")) {
    return [
      "Gmail rejected the App Password. Fix steps:",
      "1. Log in to the Google account configured in SMTP_USER (e.g. contact@acubent.com).",
      "2. Enable 2-Step Verification: https://myaccount.google.com/security",
      "3. Delete old App Passwords and create a NEW one: https://myaccount.google.com/apppasswords",
      "4. Copy the 16-character password (no spaces) into SMTP_PASS in .env.local",
      "5. Stop and restart: npm run dev",
    ].join(" ");
  }

  return `Failed to send email: ${message}`;
}

export async function sendContactEmail(data: ContactEmailData): Promise<void> {
  const config = getSmtpConfig();

  if (!config) {
    throw new EmailConfigError(
      "SMTP is not configured. Set SMTP_USER and SMTP_PASS in .env.local, then restart the dev server."
    );
  }

  const recipient = sanitizeEnv(process.env.SMTP_TO) || config.user;

  try {
    const transporter = await createGmailTransporter(config.user, config.pass);

    await transporter.sendMail({
      from: `"Acubent Website" <${config.user}>`,
      to: recipient,
      replyTo: data.email,
      subject: `[Acubent Contact] ${data.subject}`,
      html: `
        <h2>New contact form message</h2>
        <p><strong>Name:</strong> ${escapeHtml(data.name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(data.email)}</p>
        ${data.company ? `<p><strong>Company:</strong> ${escapeHtml(data.company)}</p>` : ""}
        ${data.phone ? `<p><strong>Phone:</strong> ${escapeHtml(data.phone)}</p>` : ""}
        <p><strong>Subject:</strong> ${escapeHtml(data.subject)}</p>
        <p><strong>Message:</strong></p>
        <p>${escapeHtml(data.message).replace(/\n/g, "<br>")}</p>
      `,
      text: [
        "New contact form message",
        "",
        `Name: ${data.name}`,
        `Email: ${data.email}`,
        data.company ? `Company: ${data.company}` : "",
        data.phone ? `Phone: ${data.phone}` : "",
        `Subject: ${data.subject}`,
        "",
        "Message:",
        data.message,
      ]
        .filter(Boolean)
        .join("\n"),
    });
  } catch (error) {
    if (error instanceof EmailConfigError) {
      throw error;
    }
    throw new EmailSendError(formatSmtpError(error));
  }
}

export async function sendReviewEmail(data: ReviewEmailData): Promise<void> {
  const config = getSmtpConfig();

  if (!config) {
    throw new EmailConfigError(
      "SMTP is not configured. Set SMTP_USER and SMTP_PASS in .env.local, then restart the dev server."
    );
  }

  const recipient = sanitizeEnv(process.env.SMTP_TO) || config.user;
  const stars = "★".repeat(data.rating) + "☆".repeat(5 - data.rating);

  try {
    const transporter = await createGmailTransporter(config.user, config.pass);

    await transporter.sendMail({
      from: `"Acubent Website" <${config.user}>`,
      to: recipient,
      replyTo: data.email,
      subject: `[Acubent Review] ${data.rating}/5 from ${data.name}`,
      html: `
        <h2>New client review submission</h2>
        <p><strong>Name:</strong> ${escapeHtml(data.name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(data.email)}</p>
        ${data.company ? `<p><strong>Company:</strong> ${escapeHtml(data.company)}</p>` : ""}
        ${data.role ? `<p><strong>Role:</strong> ${escapeHtml(data.role)}</p>` : ""}
        <p><strong>Rating:</strong> ${data.rating}/5 (${stars})</p>
        <p><strong>Publish consent:</strong> Yes</p>
        <p><strong>Review:</strong></p>
        <p>${escapeHtml(data.message).replace(/\n/g, "<br>")}</p>
        <hr>
        <p><em>Add approved reviews manually to src/data/reviews.ts</em></p>
      `,
      text: [
        "New client review submission",
        "",
        `Name: ${data.name}`,
        `Email: ${data.email}`,
        data.company ? `Company: ${data.company}` : "",
        data.role ? `Role: ${data.role}` : "",
        `Rating: ${data.rating}/5`,
        "Publish consent: Yes",
        "",
        "Review:",
        data.message,
        "",
        "Add approved reviews manually to src/data/reviews.ts",
      ]
        .filter(Boolean)
        .join("\n"),
    });
  } catch (error) {
    if (error instanceof EmailConfigError) {
      throw error;
    }
    throw new EmailSendError(formatSmtpError(error));
  }
}
