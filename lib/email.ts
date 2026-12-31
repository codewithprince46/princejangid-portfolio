import nodemailer from 'nodemailer';

export interface ContactEmailPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
  submittedAt: string;
}

export function isGmailConfigured(): boolean {
  const user = process.env.GMAIL_USER?.trim();
  const pass = process.env.GMAIL_APP_PASSWORD?.replace(/\s+/g, '').trim();
  return Boolean(user && pass);
}

export async function sendContactEmailViaGmail(
  payload: ContactEmailPayload
): Promise<{ sent: boolean; error?: string }> {
  const gmailUser = process.env.GMAIL_USER?.trim();
  const gmailAppPassword = process.env.GMAIL_APP_PASSWORD?.replace(/\s+/g, '').trim();

  if (!gmailUser || !gmailAppPassword) {
    return {
      sent: false,
      error:
        'Gmail SMTP is not configured yet. Please set GMAIL_USER and GMAIL_APP_PASSWORD in .env.local.',
    };
  }

  try {
    const transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 465,
      secure: true,
      auth: {
        user: gmailUser,
        pass: gmailAppPassword,
      },
    });

    const recipient = 'princejangid4664@gmail.com';

    await transporter.sendMail({
      from: `"Prince Portfolio" <${gmailUser}>`,
      to: recipient,
      replyTo: payload.email,
      subject: `[Portfolio Inquiry] ${payload.subject}`,
      text: [
        `New Portfolio Contact Submission`,
        `--------------------------------`,
        `Name: ${payload.name}`,
        `Email: ${payload.email}`,
        `Subject: ${payload.subject}`,
        `Submitted: ${payload.submittedAt}`,
        ``,
        `Project Description:`,
        payload.message,
      ].join('\n'),
      html: `
        <!DOCTYPE html>
        <html lang="en">
          <body style="margin:0;padding:24px;background-color:#09090D;font-family:Inter,system-ui,-apple-system,sans-serif;color:#F4F4F6;">
            <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:620px;margin:0 auto;background-color:#111118;border:1px solid rgba(167,139,250,0.25);border-radius:16px;overflow:hidden;">
              <tr>
                <td style="padding:28px 32px;background:linear-gradient(135deg,rgba(139,92,246,0.25),rgba(17,17,24,0.95));border-bottom:1px solid rgba(255,255,255,0.08);">
                  <p style="margin:0 0 6px 0;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#C4B5FD;">New Portfolio Inquiry</p>
                  <h1 style="margin:0;font-size:22px;line-height:1.3;color:#FFFFFF;">${escapeHtml(payload.subject)}</h1>
                </td>
              </tr>
              <tr>
                <td style="padding:28px 32px;">
                  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin-bottom:20px;background-color:#09090D;border:1px solid rgba(255,255,255,0.08);border-radius:12px;">
                    <tr>
                      <td style="padding:14px 18px;border-bottom:1px solid rgba(255,255,255,0.06);font-size:13px;">
                        <strong style="color:#A78BFA;">Client Name:</strong>
                        <span style="color:#F4F4F6;margin-left:8px;">${escapeHtml(payload.name)}</span>
                      </td>
                    </tr>
                    <tr>
                      <td style="padding:14px 18px;border-bottom:1px solid rgba(255,255,255,0.06);font-size:13px;">
                        <strong style="color:#A78BFA;">Client Email:</strong>
                        <a href="mailto:${escapeHtml(payload.email)}" style="color:#C4B5FD;margin-left:8px;text-decoration:none;">${escapeHtml(payload.email)}</a>
                      </td>
                    </tr>
                    <tr>
                      <td style="padding:14px 18px;font-size:13px;">
                        <strong style="color:#A78BFA;">Submitted At:</strong>
                        <span style="color:#D4D4D8;margin-left:8px;">${escapeHtml(payload.submittedAt)}</span>
                      </td>
                    </tr>
                  </table>

                  <p style="margin:0 0 10px 0;font-size:12px;letter-spacing:1.5px;text-transform:uppercase;color:#A78BFA;">Project Description</p>
                  <div style="padding:18px;background-color:#09090D;border:1px solid rgba(255,255,255,0.08);border-radius:12px;font-size:14px;line-height:1.7;color:#E4E4E7;white-space:pre-wrap;">${escapeHtml(payload.message)}</div>
                </td>
              </tr>
              <tr>
                <td style="padding:16px 32px;border-top:1px solid rgba(255,255,255,0.06);font-size:12px;color:#71717A;">
                  Reply directly to this email to respond to ${escapeHtml(payload.name)}.
                </td>
              </tr>
            </table>
          </body>
        </html>
      `,
    });

    return { sent: true };
  } catch (err) {
    return {
      sent: false,
      error:
        err instanceof Error
          ? err.message
          : 'Unable to deliver email via Gmail SMTP.',
    };
  }
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
