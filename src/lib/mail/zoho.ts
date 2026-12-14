import nodemailer, { type Transporter } from "nodemailer";

let cachedTransporter: Transporter | null = null;

export const DEFAULT_MAIN_SITE_URL = "https://www.onecommunityhomehealth.com";

export function getZohoConfig() {
  const host = process.env.SMTP_HOST || "smtp.zoho.com";
  const port = Number(process.env.SMTP_PORT || 465);
  const secure =
    process.env.SMTP_SECURE !== undefined
      ? process.env.SMTP_SECURE === "true"
      : port === 465;
  const user = process.env.SMTP_USER || "";
  const pass = process.env.SMTP_PASS || "";
  const from =
    process.env.SMTP_FROM ||
    (user ? `One Community Home Health <${user}>` : "admin@boringthinkers.com");

  return { host, port, secure, user, pass, from };
}

export function getZohoTransporter(): Transporter {
  if (cachedTransporter) return cachedTransporter;

  const { host, port, secure, user, pass } = getZohoConfig();

  if (!user || !pass) {
    throw new Error(
      "Zoho SMTP credentials (SMTP_USER / SMTP_PASS) are missing in environment variables."
    );
  }

  cachedTransporter = nodemailer.createTransport({
    host,
    port,
    secure,
    auth: {
      user,
      pass,
    },
    connectionTimeout: 15000,
    greetingTimeout: 15000,
    socketTimeout: 20000,
  });

  return cachedTransporter;
}

export async function verifyZohoTransporter(): Promise<{
  ok: boolean;
  host: string;
  port: number;
  user: string;
  error?: string;
}> {
  const { host, port, user } = getZohoConfig();
  try {
    const transporter = getZohoTransporter();
    await transporter.verify();
    return { ok: true, host, port, user };
  } catch (err) {
    return {
      ok: false,
      host,
      port,
      user,
      error: err instanceof Error ? err.message : String(err),
    };
  }
}

export async function sendAdminOtpEmail(params: {
  to: string;
  name: string;
  otp: string;
  expiresMinutes: number;
}) {
  const { from } = getZohoConfig();
  const transporter = getZohoTransporter();
  const siteUrl = (
    process.env.NEXT_PUBLIC_SITE_URL || DEFAULT_MAIN_SITE_URL
  ).replace(/\/$/, "");
  const loginUrl = `${siteUrl}/admin/login`;

  const html = `
    <!doctype html>
    <html lang="en">
      <body style="margin:0;padding:0;background-color:#F4F4F2;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#F4F4F2;padding:36px 16px;">
          <tr>
            <td align="center">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:560px;background-color:#FFFFFF;border-radius:20px;overflow:hidden;border:1px solid #E2E8F0;">
                <tr>
                  <td style="background-color:#07162C;padding:30px 34px;border-bottom:4px solid #E4B95A;">
                    <p style="margin:0 0 6px;font-size:11px;letter-spacing:0.2em;text-transform:uppercase;color:#E4B95A;font-weight:700;">
                      One Community Home Health · CMS Studio
                    </p>
                    <h1 style="margin:0;font-size:24px;line-height:1.25;color:#FFFFFF;font-weight:700;">
                      Your Admin Verification Code
                    </h1>
                  </td>
                </tr>
                <tr>
                  <td style="padding:32px 34px;">
                    <p style="margin:0 0 14px;color:#07162C;font-size:15px;">
                      Hello <strong>${escapeHtml(params.name)}</strong>,
                    </p>
                    <p style="margin:0 0 22px;color:#475569;font-size:14px;line-height:1.65;">
                      Enter the 6-digit verification code below to sign in to the One Community Home Health CMS Studio. This code is valid for <strong>${params.expiresMinutes} minutes</strong>.
                    </p>
                    <div style="background-color:#F4F4F2;border:1.5px dashed #07162C;border-radius:14px;padding:22px;text-align:center;margin:24px 0;">
                      <span style="font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;font-size:36px;font-weight:800;letter-spacing:10px;color:#07162C;">
                        ${params.otp}
                      </span>
                    </div>
                    <p style="margin:0 0 18px;font-size:13px;color:#475569;">
                      Admin sign-in page:
                      <a href="${escapeHtml(loginUrl)}" style="color:#07162C;font-weight:700;text-decoration:underline;">${escapeHtml(loginUrl)}</a>
                    </p>
                    <p style="margin:0;color:#64748B;font-size:12px;line-height:1.55;">
                      If you did not request this code, you can safely ignore this email. Never share your verification code with anyone.
                    </p>
                  </td>
                </tr>
                <tr>
                  <td style="background-color:#F8FAFC;border-top:1px solid #E2E8F0;padding:18px 34px;text-align:center;">
                    <p style="margin:0;font-size:12px;color:#64748B;">
                      One Community Home Health · <a href="${escapeHtml(siteUrl)}" style="color:#07162C;font-weight:600;text-decoration:none;">${escapeHtml(siteUrl)}</a>
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </body>
    </html>
  `;

  await transporter.sendMail({
    from,
    to: params.to,
    subject: `Your CMS Verification Code: ${params.otp}`,
    text: `Hello ${params.name},\n\nYour One Community Home Health CMS Studio verification code is: ${params.otp}\n\nThis code expires in ${params.expiresMinutes} minutes.\n\nAdmin Login: ${loginUrl}\nWebsite: ${siteUrl}`,
    html,
  });
}

export async function sendPasswordResetEmail(params: {
  to: string;
  name: string;
  code: string;
  resetUrl: string;
  siteUrl?: string;
  expiresMinutes: number;
}) {
  const { from } = getZohoConfig();
  const transporter = getZohoTransporter();
  const siteUrl = (
    params.siteUrl ||
    process.env.NEXT_PUBLIC_SITE_URL ||
    DEFAULT_MAIN_SITE_URL
  ).replace(/\/$/, "");

  const html = `
    <!doctype html>
    <html lang="en">
      <body style="margin:0;padding:0;background-color:#F4F4F2;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#F4F4F2;padding:36px 16px;">
          <tr>
            <td align="center">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:560px;background-color:#FFFFFF;border-radius:20px;overflow:hidden;border:1px solid #E2E8F0;">
                <tr>
                  <td style="background-color:#07162C;padding:30px 34px;border-bottom:4px solid #E4B95A;">
                    <p style="margin:0 0 6px;font-size:11px;letter-spacing:0.2em;text-transform:uppercase;color:#E4B95A;font-weight:700;">
                      One Community Home Health · CMS Studio
                    </p>
                    <h1 style="margin:0;font-size:24px;line-height:1.25;color:#FFFFFF;font-weight:700;">
                      Reset Your Admin Password
                    </h1>
                  </td>
                </tr>
                <tr>
                  <td style="padding:32px 34px;">
                    <p style="margin:0 0 14px;color:#07162C;font-size:15px;">
                      Hello <strong>${escapeHtml(params.name)}</strong>,
                    </p>
                    <p style="margin:0 0 22px;color:#475569;font-size:14px;line-height:1.65;">
                      We received a request to reset your password for the One Community Home Health CMS Studio. Use the 6-digit code below or click the button to choose a new password. Valid for <strong>${params.expiresMinutes} minutes</strong>.
                    </p>
                    <div style="background-color:#F4F4F2;border:1.5px dashed #07162C;border-radius:14px;padding:22px;text-align:center;margin:22px 0;">
                      <span style="font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;font-size:36px;font-weight:800;letter-spacing:10px;color:#07162C;">
                        ${params.code}
                      </span>
                    </div>
                    <table role="presentation" cellspacing="0" cellpadding="0" style="margin:24px 0;">
                      <tr>
                        <td style="border-radius:999px;background-color:#E4B95A;">
                          <a href="${escapeHtml(params.resetUrl)}" style="display:inline-block;padding:14px 28px;font-size:14px;font-weight:700;color:#07162C;text-decoration:none;border-radius:999px;">
                            Reset Password Now &rarr;
                          </a>
                        </td>
                      </tr>
                    </table>
                    <p style="margin:0 0 14px;font-size:12px;color:#64748B;word-break:break-all;">
                      Direct link: <a href="${escapeHtml(params.resetUrl)}" style="color:#07162C;font-weight:600;">${escapeHtml(params.resetUrl)}</a>
                    </p>
                    <p style="margin:0;color:#64748B;font-size:12px;line-height:1.55;">
                      If you did not request a password reset, you can safely ignore this email—your current password remains unchanged.
                    </p>
                  </td>
                </tr>
                <tr>
                  <td style="background-color:#07162C;padding:18px 34px;text-align:center;">
                    <p style="margin:0;font-size:12px;color:rgba(255,255,255,0.75);">
                      One Community Home Health · <a href="${escapeHtml(siteUrl)}" style="color:#E4B95A;font-weight:600;text-decoration:none;">${escapeHtml(siteUrl)}</a>
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </body>
    </html>
  `;

  await transporter.sendMail({
    from,
    to: params.to,
    subject: `Password Reset Code: ${params.code} — One Community Home Health CMS`,
    text: `Hello ${params.name},\n\nYour password reset code is: ${params.code} (valid for ${params.expiresMinutes} minutes).\n\nReset Password Link: ${params.resetUrl}\n\nMain Website: ${siteUrl}`,
    html,
  });
}

export async function sendAdminInviteEmail(params: {
  to: string;
  name: string;
  invitedBy: string;
  role: string;
  siteUrl?: string;
  loginUrl: string;
  temporaryPassword?: string;
  initialOtp?: string;
}) {
  const { from } = getZohoConfig();
  const transporter = getZohoTransporter();
  const siteUrl = (
    params.siteUrl ||
    process.env.NEXT_PUBLIC_SITE_URL ||
    DEFAULT_MAIN_SITE_URL
  ).replace(/\/$/, "");
  const loginUrl = params.loginUrl || `${siteUrl}/admin/login`;
  const rolePretty = params.role
    .replace(/_/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());

  const otpSection = params.temporaryPassword
    ? `
      <div style="background-color:#FBF8F2;border:1px solid #E8DFC8;border-radius:14px;padding:20px 22px;margin:24px 0;">
        <p style="margin:0 0 8px;font-size:11px;font-weight:700;letter-spacing:0.16em;text-transform:uppercase;color:#996515;">
          Your Temporary Sign-In Password
        </p>
        <div style="background-color:#FFFFFF;border:1.5px dashed #07162C;border-radius:10px;padding:16px;text-align:center;margin:10px 0 12px;">
          <span style="font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;font-size:24px;font-weight:800;letter-spacing:2px;color:#07162C;">
            ${escapeHtml(params.temporaryPassword)}
          </span>
        </div>
        <p style="margin:0;font-size:12px;color:#5B6B7C;line-height:1.5;">
          Sign in using your email and this temporary password, then rename your password anytime inside <strong>CMS Studio → Password &amp; Security</strong>.
        </p>
      </div>
    `
    : params.initialOtp
    ? `
      <div style="background-color:#FBF8F2;border:1px solid #E8DFC8;border-radius:14px;padding:20px 22px;margin:24px 0;">
        <p style="margin:0 0 8px;font-size:11px;font-weight:700;letter-spacing:0.16em;text-transform:uppercase;color:#996515;">
          Quick-Start 6-Digit Code
        </p>
        <div style="background-color:#FFFFFF;border:1.5px dashed #07162C;border-radius:10px;padding:16px;text-align:center;margin:10px 0 12px;">
          <span style="font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;font-size:32px;font-weight:800;letter-spacing:9px;color:#07162C;">
            ${params.initialOtp}
          </span>
        </div>
      </div>
    `
    : "";

  const html = `
    <!doctype html>
    <html lang="en">
      <body style="margin:0;padding:0;background-color:#F4F4F2;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#F4F4F2;padding:40px 16px;">
          <tr>
            <td align="center">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:580px;background-color:#FFFFFF;border-radius:22px;overflow:hidden;border:1px solid #E2E8F0;box-shadow:0 8px 30px rgba(7,22,44,0.08);">
                <!-- Brand Header -->
                <tr>
                  <td style="background-color:#07162C;padding:34px 36px;border-bottom:4px solid #E4B95A;">
                    <p style="margin:0 0 8px;font-size:11px;letter-spacing:0.22em;text-transform:uppercase;color:#E4B95A;font-weight:700;">
                      One Community Home Health · CMS Studio
                    </p>
                    <h1 style="margin:0;font-size:26px;line-height:1.25;color:#FFFFFF;font-weight:700;">
                      Welcome to the Admin Team
                    </h1>
                    <p style="margin:10px 0 0;font-size:14px;color:rgba(255,255,255,0.78);line-height:1.5;">
                      Your administrator account is active and ready to manage the website.
                    </p>
                  </td>
                </tr>

                <!-- Main Body -->
                <tr>
                  <td style="padding:34px 36px;">
                    <p style="margin:0 0 16px;color:#07162C;font-size:16px;">
                      Hello <strong>${escapeHtml(params.name)}</strong>,
                    </p>
                    <p style="margin:0 0 20px;color:#475569;font-size:14px;line-height:1.7;">
                      <strong>${escapeHtml(params.invitedBy)}</strong> has invited you to join the <strong>One Community Home Health CMS Studio</strong> with the role:
                    </p>

                    <div style="margin:0 0 24px;">
                      <span style="display:inline-block;background-color:#07162C;color:#E4B95A;font-size:12px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;padding:7px 16px;border-radius:999px;">
                        ${escapeHtml(rolePretty)}
                      </span>
                    </div>

                    <!-- Primary Login CTA -->
                    <table role="presentation" cellspacing="0" cellpadding="0" style="margin:24px 0;">
                      <tr>
                        <td style="border-radius:999px;background-color:#E4B95A;">
                          <a href="${escapeHtml(loginUrl)}" style="display:inline-block;padding:14px 30px;font-size:14px;font-weight:700;color:#07162C;text-decoration:none;border-radius:999px;">
                            Sign In to Admin CMS Studio &rarr;
                          </a>
                        </td>
                      </tr>
                    </table>

                    <!-- Explicit Login Route Card -->
                    <div style="background-color:#F8FAFC;border:1px solid #E2E8F0;border-radius:14px;padding:18px 20px;margin:22px 0;">
                      <p style="margin:0 0 6px;font-size:11px;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;color:#64748B;">
                        Your Admin Login Route
                      </p>
                      <p style="margin:0 0 10px;font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;font-size:13px;word-break:break-all;">
                        <a href="${escapeHtml(loginUrl)}" style="color:#07162C;font-weight:700;text-decoration:underline;">${escapeHtml(loginUrl)}</a>
                      </p>
                      <p style="margin:0;font-size:12px;color:#475569;">
                        Sign-in Email: <strong style="color:#07162C;">${escapeHtml(params.to)}</strong> (Email &amp; Password Login)
                      </p>
                    </div>

                    ${otpSection}

                    <!-- Quick Guide -->
                    <div style="border-top:1px solid #E2E8F0;padding-top:20px;margin-top:24px;">
                      <p style="margin:0 0 10px;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.12em;color:#07162C;">
                        What You Can Manage Inside CMS Studio
                      </p>
                      <ul style="margin:0;padding-left:18px;color:#475569;font-size:13px;line-height:1.8;">
                        <li>Edit every page, section, and English/Spanish translation with live side-by-side preview</li>
                        <li>Double-click any text directly on the live website to edit in place</li>
                        <li>Customize Light &amp; Dark Mode theme colors globally or per section</li>
                        <li>Manage embedded Request Care, Referral, and CNA application form URLs</li>
                      </ul>
                    </div>
                  </td>
                </tr>

                <!-- Brand Footer -->
                <tr>
                  <td style="background-color:#07162C;padding:22px 36px;text-align:center;">
                    <p style="margin:0 0 6px;font-size:13px;font-weight:600;color:#FFFFFF;">
                      One Community Home Health
                    </p>
                    <p style="margin:0;font-size:12px;color:rgba(255,255,255,0.7);">
                      Main Website:
                      <a href="${escapeHtml(siteUrl)}" style="color:#E4B95A;font-weight:600;text-decoration:underline;">${escapeHtml(siteUrl)}</a>
                      &nbsp;·&nbsp;
                      Admin Portal:
                      <a href="${escapeHtml(loginUrl)}" style="color:#E4B95A;font-weight:600;text-decoration:underline;">/admin/login</a>
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </body>
    </html>
  `;

  await transporter.sendMail({
    from,
    to: params.to,
    subject: "Welcome to One Community Home Health — Admin CMS Studio Access",
    text: `Hello ${params.name},\n\n${params.invitedBy} has invited you to the One Community Home Health CMS Studio as ${rolePretty}.\n\nAdmin Login Route: ${loginUrl}\nSign-in Email: ${params.to}${params.temporaryPassword ? `\nTemporary Password: ${params.temporaryPassword}\n(You can change your password anytime under Password & Security after signing in.)` : ""}\n\nMain Website: ${siteUrl}`,
    html,
  });
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
