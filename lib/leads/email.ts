import 'server-only';
import type { Transporter } from 'nodemailer';
import { BUSINESS } from '../site-config';
import { whatsappUrl } from '../whatsapp';
import { escapeHtml } from './validation';
import type { ValidatedUpload } from './uploads';
import type { DeliveryResult, LeadRecord } from './types';

/**
 * Lead email delivery through ONE of two providers (server-only env vars, never NEXT_PUBLIC_*):
 *  - Resend HTTP API   → RESEND_API_KEY + EMAIL_FROM (preferred when set)
 *  - SMTP (nodemailer) → SMTP_HOST + EMAIL_FROM (Google Workspace, Microsoft 365, Zoho, SES, Brevo…)
 *
 * Recipients: LEAD_NOTIFICATION_EMAIL (default info@nanoshieldfabricglow.com) plus, only when
 * configured, LEAD_SECONDARY_NOTIFICATION_EMAIL.
 */

export const NOTIFICATION_SUBJECT = 'New Website Enquiry — Nano Shield';

const EMAIL_RE = /^[^\s@<>(),;:"]+@[^\s@<>(),;:"]+\.[a-z]{2,}$/i;

export type EmailProvider = 'resend' | 'smtp' | 'none';

export function emailProvider(): EmailProvider {
  if (!process.env.EMAIL_FROM) return 'none';
  if (process.env.RESEND_API_KEY) return 'resend';
  if (process.env.SMTP_HOST) return 'smtp';
  return 'none';
}

export function emailConfigured(): boolean {
  return emailProvider() !== 'none';
}

/** Primary + optional secondary notification recipients (validated, de-duplicated). */
export function notificationRecipients(): string[] {
  const primary = (process.env.LEAD_NOTIFICATION_EMAIL || BUSINESS.email).trim();
  const secondary = (process.env.LEAD_SECONDARY_NOTIFICATION_EMAIL || '').trim();
  const list = [primary, secondary].filter((e) => e && EMAIL_RE.test(e));
  return [...new Set(list.map((e) => e.toLowerCase()))];
}

type Mail = {
  to: string[];
  replyTo?: string;
  subject: string;
  text: string;
  html: string;
  headers?: Record<string, string>;
  attachments?: { filename: string; content: Buffer; contentType: string }[];
};

async function sendViaResend(mail: Mail): Promise<void> {
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: process.env.EMAIL_FROM,
      to: mail.to,
      reply_to: mail.replyTo || undefined,
      subject: mail.subject,
      text: mail.text,
      html: mail.html,
      headers: mail.headers,
      attachments: mail.attachments?.map((a) => ({ filename: a.filename, content: a.content.toString('base64'), content_type: a.contentType })),
    }),
    signal: AbortSignal.timeout(20_000),
  });
  if (!res.ok) {
    // Resend error bodies contain no secrets; keep only a short message for the server log.
    const body = await res.text().catch(() => '');
    throw new Error(`Resend API ${res.status}: ${body.slice(0, 200)}`);
  }
}

async function sendViaSmtp(mail: Mail): Promise<void> {
  const t = await getTransporter();
  await t.sendMail({
    from: process.env.EMAIL_FROM,
    to: mail.to.join(', '),
    replyTo: mail.replyTo || undefined,
    subject: mail.subject,
    text: mail.text,
    html: mail.html,
    headers: mail.headers,
    attachments: mail.attachments,
  });
}

function deliver(mail: Mail): Promise<void> {
  return emailProvider() === 'resend' ? sendViaResend(mail) : sendViaSmtp(mail);
}

let transporter: Transporter | null = null;

async function getTransporter(): Promise<Transporter> {
  if (!transporter) {
    const nodemailer = await import('nodemailer');
    const port = Number(process.env.SMTP_PORT || 587);
    transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port,
      secure: process.env.SMTP_SECURE ? process.env.SMTP_SECURE === 'true' : port === 465,
      auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASSWORD } : undefined,
      requireTLS: process.env.SMTP_REQUIRE_TLS === 'true',
      tls: process.env.SMTP_ALLOW_INSECURE_TLS === 'true' ? { rejectUnauthorized: false } : undefined,
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 20_000,
    });
  }
  return transporter;
}

const DUBAI_TIME = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Dubai', dateStyle: 'full', timeStyle: 'short' });

function rows(lead: LeadRecord): [string, string][] {
  return [
    ['Enquiry reference', lead.reference],
    ['Customer name', lead.name],
    ['Contact number', lead.phone],
    ['Email', lead.email || 'Not provided'],
    ['Location', lead.city],
    ['Requested service', lead.serviceLabel],
    ['Surface / material', lead.surface || 'Not specified'],
    ['Quantity / area', lead.quantity || 'Not specified'],
    ['Preferred date', lead.preferredDate || 'Flexible / not specified'],
    ['Customer message', lead.details || '—'],
    ['Photos attached', lead.attachments.length ? String(lead.attachments.length) : 'None'],
    ['Submitted', `${DUBAI_TIME.format(new Date(lead.createdAt))} (UAE time) — ${lead.createdAt}`],
  ];
}

export function renderNotification(lead: LeadRecord) {
  const r = rows(lead);
  const text = `New website enquiry — ${lead.reference}\n\n${r.map(([k, v]) => `${k}: ${v}`).join('\n')}\n\nReply on WhatsApp: https://wa.me/${lead.phone.replace(/\D/g, '')}\nCall: ${lead.phone}\n`;
  const html = `<!doctype html><html><body style="font-family:Arial,Helvetica,sans-serif;background:#f6f3ec;padding:24px;color:#101b2b">
<table role="presentation" style="max-width:640px;margin:0 auto;background:#ffffff;border-radius:12px;overflow:hidden;border:1px solid #e6dcc6" width="100%" cellpadding="0" cellspacing="0">
<tr><td style="background:#101b2b;color:#e4d2a8;padding:20px 24px;font-size:18px;font-weight:bold">New Website Enquiry — Nano Shield</td></tr>
<tr><td style="padding:20px 24px"><table role="presentation" width="100%" cellpadding="8" cellspacing="0" style="border-collapse:collapse;font-size:14px">
${r.map(([k, v]) => `<tr><td style="border-bottom:1px solid #eee;color:#6b5a35;width:38%;vertical-align:top"><strong>${escapeHtml(k)}</strong></td><td style="border-bottom:1px solid #eee;white-space:pre-wrap">${escapeHtml(v)}</td></tr>`).join('')}
</table>
<p style="margin-top:20px;font-size:14px"><a href="https://wa.me/${lead.phone.replace(/\D/g, '')}" style="color:#101b2b">Reply on WhatsApp</a> · <a href="tel:${escapeHtml(lead.phone)}" style="color:#101b2b">Call customer</a></p>
<p style="font-size:12px;color:#888">This message contains personal data. Handle it confidentially and delete it when no longer needed.</p>
</td></tr></table></body></html>`;
  return { text, html };
}

export function renderAcknowledgement(lead: LeadRecord) {
  const wa = whatsappUrl({ service: lead.serviceLabel.toLowerCase(), city: lead.city, reference: lead.reference });
  const text = `Dear ${lead.name},

Thank you for contacting ${BUSINESS.name}. We have received your quotation request.

Your enquiry reference: ${lead.reference}
Service: ${lead.serviceLabel}
Location: ${lead.city}

A member of our team will review your request and contact you to confirm the details and your quotation. If you would like to share photos or add information, you can message us on WhatsApp: ${wa}

Phone: ${BUSINESS.phoneDisplay}
Email: ${BUSINESS.email}
Website: ${BUSINESS.url}

Kind regards,
${BUSINESS.name}

You are receiving this email because you submitted an enquiry on our website. We use your details only to respond to this enquiry.`;
  const html = `<!doctype html><html><body style="font-family:Arial,Helvetica,sans-serif;background:#f6f3ec;padding:24px;color:#101b2b">
<table role="presentation" style="max-width:600px;margin:0 auto;background:#ffffff;border-radius:12px;overflow:hidden;border:1px solid #e6dcc6" width="100%" cellpadding="0" cellspacing="0">
<tr><td style="background:#101b2b;color:#e4d2a8;padding:22px 24px;font-size:20px;font-family:Georgia,serif;letter-spacing:1px">NANO SHIELD <span style="color:#ffffff;font-size:13px;letter-spacing:2px">FABRIC GLOW</span></td></tr>
<tr><td style="padding:24px;font-size:15px;line-height:1.6">
<p>Dear ${escapeHtml(lead.name)},</p>
<p>Thank you for contacting ${escapeHtml(BUSINESS.name)}. We have received your quotation request.</p>
<table role="presentation" cellpadding="6" cellspacing="0" style="background:#faf7f1;border-radius:8px;font-size:14px;width:100%">
<tr><td><strong>Enquiry reference</strong></td><td>${escapeHtml(lead.reference)}</td></tr>
<tr><td><strong>Service</strong></td><td>${escapeHtml(lead.serviceLabel)}</td></tr>
<tr><td><strong>Location</strong></td><td>${escapeHtml(lead.city)}</td></tr></table>
<p>A member of our team will review your request and contact you to confirm the details and your quotation.</p>
<p><a href="${escapeHtml(wa)}" style="display:inline-block;background:#c6a66b;color:#101b2b;padding:12px 20px;border-radius:999px;text-decoration:none;font-weight:bold">Continue on WhatsApp</a></p>
<p style="font-size:13px;color:#555">Phone: <a href="tel:${BUSINESS.phoneE164}">${BUSINESS.phoneDisplay}</a> · Email: <a href="mailto:${BUSINESS.email}">${BUSINESS.email}</a></p>
<p>Kind regards,<br>${escapeHtml(BUSINESS.name)}</p>
<p style="font-size:11px;color:#999">You are receiving this email because you submitted an enquiry on ${escapeHtml(BUSINESS.url)}. We use your details only to respond to this enquiry.</p>
</td></tr></table></body></html>`;
  return { text, html };
}

export async function sendNotification(lead: LeadRecord, files: ValidatedUpload[]): Promise<DeliveryResult> {
  if (!emailConfigured()) return { channel: 'email', configured: false, ok: false };
  try {
    const { text, html } = renderNotification(lead);
    await deliver({
      to: notificationRecipients(),
      replyTo: lead.email || undefined,
      subject: NOTIFICATION_SUBJECT,
      text,
      html,
      headers: { 'X-Enquiry-Reference': lead.reference },
      attachments: files.map((f) => ({ filename: f.filename, content: f.content, contentType: f.contentType })),
    });
    return { channel: 'email', configured: true, ok: true };
  } catch (e) {
    return { channel: 'email', configured: true, ok: false, error: (e as Error).message };
  }
}

export async function sendAcknowledgement(lead: LeadRecord): Promise<DeliveryResult> {
  if (!emailConfigured() || !lead.email || process.env.SEND_CUSTOMER_ACKNOWLEDGEMENT === 'false') {
    return { channel: 'acknowledgement', configured: false, ok: false };
  }
  try {
    const { text, html } = renderAcknowledgement(lead);
    await deliver({
      to: [lead.email],
      replyTo: notificationRecipients()[0] || BUSINESS.email,
      subject: `We received your enquiry (${lead.reference}) — Nano Shield`,
      text,
      html,
    });
    return { channel: 'acknowledgement', configured: true, ok: true };
  } catch (e) {
    return { channel: 'acknowledgement', configured: true, ok: false, error: (e as Error).message };
  }
}
