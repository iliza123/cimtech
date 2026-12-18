import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export const runtime = "nodejs";

const MAX_ATTACHMENTS = 8;
const MAX_ATTACHMENT_BYTES = 10 * 1024 * 1024; // 10 MB per file
const MAX_TOTAL_ATTACHMENT_BYTES = 25 * 1024 * 1024; // 25 MB total

function requiredEnv(name: string): string {
  const value = process.env[name]?.trim();
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

type InquiryEmailData = {
  name: string;
  email: string;
  phone: string;
  company: string;
  brief: string;
  attachmentNames: string[];
  submittedAt: string;
};

function buildInquiryEmailHtml(data: InquiryEmailData): string {
  const { name, email, phone, company, brief, attachmentNames, submittedAt } =
    data;

  const firstName = escapeHtml(name.split(/\s+/)[0] || "sender");

  const field = (label: string, valueHtml: string) => `
    <tr>
      <td style="padding:0 0 18px;">
        <p style="margin:0 0 3px;font-family:Arial,Helvetica,sans-serif;font-size:11px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#8a9690;">
          ${label}
        </p>
        <p style="margin:0;font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.5;color:#101826;">
          ${valueHtml}
        </p>
      </td>
    </tr>`;

  const attachmentsHtml =
    attachmentNames.length > 0
      ? `
        <tr>
          <td style="padding:0 0 18px;">
            <p style="margin:0 0 3px;font-family:Arial,Helvetica,sans-serif;font-size:11px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#8a9690;">
              Attachments
            </p>
            <p style="margin:0;font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.6;color:#101826;">
              ${attachmentNames.map((f) => escapeHtml(f)).join("<br />")}
            </p>
          </td>
        </tr>`
      : "";

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>New project inquiry</title>
</head>
<body style="margin:0;padding:0;background:#f0f2f1;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f0f2f1;padding:24px 12px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#2bbf52;border-collapse:collapse;">
          <tr>
            <td style="padding:6px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#ffffff;border-collapse:collapse;">

                <!-- Header -->
                <tr>
                  <td style="background:#0a121c;padding:26px 28px 22px;">
                    <p style="margin:0;font-family:Arial,Helvetica,sans-serif;font-size:17px;font-weight:700;color:#ffffff;">
                      CIMtech <span style="color:#2bbf52;">Green Energy</span>
                    </p>
                    <p style="margin:6px 0 0;font-family:Arial,Helvetica,sans-serif;font-size:10px;letter-spacing:0.16em;text-transform:uppercase;color:#ffffff;">
                      Advanced Manufacturing Company Canada
                    </p>
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:18px;">
                      <tr>
                        <td style="height:2px;line-height:2px;font-size:0;background:#2bbf52;">&nbsp;</td>
                      </tr>
                    </table>
                    <p style="margin:16px 0 0;font-family:Arial,Helvetica,sans-serif;font-size:11px;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;color:#2bbf52;">
                      New project inquiry
                    </p>
                    <p style="margin:8px 0 0;font-family:Arial,Helvetica,sans-serif;font-size:22px;font-weight:700;line-height:1.25;color:#ffffff;">
                      ${escapeHtml(name)}
                    </p>
                    <p style="margin:6px 0 0;font-family:Arial,Helvetica,sans-serif;font-size:12px;color:#ffffff;">
                      ${escapeHtml(submittedAt)}
                    </p>
                  </td>
                </tr>

                <!-- Details -->
                <tr>
                  <td style="padding:26px 28px 8px;">
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                      ${field("Name", escapeHtml(name))}
                      ${field(
                        "Email",
                        `<a href="mailto:${escapeHtml(email)}" style="color:#1f8f3d;text-decoration:none;">${escapeHtml(email)}</a>`
                      )}
                      ${
                        phone
                          ? field(
                              "Phone",
                              `<a href="tel:${escapeHtml(phone.replace(/[^\d+]/g, ""))}" style="color:#101826;text-decoration:none;">${escapeHtml(phone)}</a>`
                            )
                          : ""
                      }
                      ${company ? field("Company", escapeHtml(company)) : ""}
                      <tr>
                        <td style="padding:0 0 18px;">
                          <p style="margin:0 0 8px;font-family:Arial,Helvetica,sans-serif;font-size:11px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#8a9690;">
                            Project brief
                          </p>
                          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f5f7f5;border-collapse:collapse;">
                            <tr>
                              <td style="padding:14px 16px;font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.6;color:#101826;white-space:pre-wrap;">${escapeHtml(brief)}</td>
                            </tr>
                          </table>
                        </td>
                      </tr>
                      ${attachmentsHtml}
                    </table>
                  </td>
                </tr>

                <!-- Reply -->
                <tr>
                  <td style="padding:6px 28px 28px;">
                    <a href="mailto:${escapeHtml(email)}?subject=${encodeURIComponent(`Re: Project inquiry from ${name}`)}"
                       style="display:inline-block;padding:12px 22px;background:#2bbf52;color:#ffffff;font-family:Arial,Helvetica,sans-serif;font-size:12px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;text-decoration:none;">
                      Reply to ${firstName} →
                    </a>
                  </td>
                </tr>

                <!-- Footer -->
                <tr>
                  <td style="padding:14px 28px;background:#f7f8f7;border-top:1px solid #e6ebe7;">
                    <p style="margin:0;font-family:Arial,Helvetica,sans-serif;font-size:11px;line-height:1.5;color:#8a9690;">
                      Sent from the CIMtech Green Energy website · Vancouver, Canada
                    </p>
                  </td>
                </tr>

              </table>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

export async function POST(request: Request) {
  try {
    const smtpHost = requiredEnv("SMTP_HOST");
    const smtpPort = Number(requiredEnv("SMTP_PORT"));
    const smtpUser = requiredEnv("SMTP_USER");
    const smtpPass = requiredEnv("SMTP_PASS");
    const smtpFrom = requiredEnv("SMTP_FROM");
    const contactToEmail = requiredEnv("CONTACT_TO_EMAIL");

    if (!Number.isFinite(smtpPort) || smtpPort <= 0) {
      throw new Error("Missing required environment variable: SMTP_PORT");
    }

    const formData = await request.formData();

    const firstName = String(formData.get("firstName") || "").trim();
    const lastName = String(formData.get("lastName") || "").trim();
    const nameField = String(formData.get("name") || "").trim();
    const name =
      nameField || [firstName, lastName].filter(Boolean).join(" ").trim();
    const email = String(formData.get("email") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    const company = String(formData.get("company") || "").trim();
    const brief = String(formData.get("brief") || "").trim();

    if (!name || !email || !brief) {
      return NextResponse.json(
        { error: "Name, email, and project brief are required." },
        { status: 400 }
      );
    }

    if (!isValidEmail(email)) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    const files = formData
      .getAll("attachments")
      .filter((entry): entry is File => entry instanceof File && entry.size > 0);

    if (files.length > MAX_ATTACHMENTS) {
      return NextResponse.json(
        { error: `You can attach up to ${MAX_ATTACHMENTS} files.` },
        { status: 400 }
      );
    }

    let totalBytes = 0;
    const attachments: { filename: string; content: Buffer; contentType: string }[] =
      [];

    for (const file of files) {
      if (file.size > MAX_ATTACHMENT_BYTES) {
        return NextResponse.json(
          {
            error: `"${file.name}" is too large. Max size per file is 10 MB.`,
          },
          { status: 400 }
        );
      }
      totalBytes += file.size;
      if (totalBytes > MAX_TOTAL_ATTACHMENT_BYTES) {
        return NextResponse.json(
          { error: "Total attachment size exceeds 25 MB." },
          { status: 400 }
        );
      }
      const buffer = Buffer.from(await file.arrayBuffer());
      attachments.push({
        filename: file.name,
        content: buffer,
        contentType: file.type || "application/octet-stream",
      });
    }

    const subject = `Project inquiry from ${name}`;
    const submittedAt = new Intl.DateTimeFormat("en-CA", {
      dateStyle: "medium",
      timeStyle: "short",
      timeZone: "America/Vancouver",
    }).format(new Date());

    const textLines = [
      "NEW PROJECT INQUIRY — CIMtech Green Energy Website",
      `Received: ${submittedAt} (PT)`,
      "",
      `Name: ${name}`,
      `Email: ${email}`,
      phone ? `Phone: ${phone}` : null,
      company ? `Company: ${company}` : null,
      "",
      "Project Brief:",
      brief,
      attachments.length
        ? `\nAttachments (${attachments.length}):\n${attachments
            .map((a) => `- ${a.filename}`)
            .join("\n")}`
        : null,
    ].filter((line): line is string => line !== null);

    const html = buildInquiryEmailHtml({
      name,
      email,
      phone,
      company,
      brief,
      attachmentNames: attachments.map((a) => a.filename),
      submittedAt: `Received ${submittedAt} PT`,
    });

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      // 465/8465/443 use implicit SSL; 2525/587/etc. use STARTTLS
      secure: smtpPort === 465 || smtpPort === 8465 || smtpPort === 443,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    await transporter.sendMail({
      from: `"CIMtech Green Energy Website" <${smtpFrom}>`,
      to: contactToEmail,
      replyTo: email,
      subject,
      text: textLines.join("\n"),
      html,
      attachments,
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[contact] Failed to send email:", error);
    const message =
      error instanceof Error && error.message.startsWith("Missing required")
        ? "Email is not configured on the server."
        : "Unable to send your message. Please try again later.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
