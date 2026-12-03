import 'server-only';
import type { Transporter } from 'nodemailer';
import { BUSINESS } from '../site-config';
import { whatsappUrl } from '../whatsapp';
import { escapeHtml } from './validation';
import type { ValidatedUpload } from './uploads';
import type { DeliveryResult, LeadRecord } from './types';

/**
 * SMTP email delivery (works with Google Workspace, Microsoft 365, Zoho,
 * Amazon SES, Brevo, Postmark, Resend SMTP, etc.). All credentials come from
 * server-only environment variables — never NEXT_PUBLIC_*.
 */

export const NOTIFICATION_SUBJECT = 'New Website Enquiry — Nano Shield';

export function emailConfigured(): boolean {
  return Boolean(process.env.SMTP_HOST && process.env.EMAIL_FROM);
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
  const html = `<!doctype html><html><body style="font-family:Arial,Helvetica,sans-serif;background:#f6f3ec;padding:24px;color:#0b1a33">
<table role="presentation" style="max-width:640px;margin:0 auto;background:#ffffff;border-radius:12px;overflow:hidden;border:1px solid #e6dcc6" width="100%" cellpadding="0" cellspacing="0">
<tr><td style="background:#0b1a33;color:#e3cfa3;padding:20px 24px;font-size:18px;font-weight:bold">New Website Enquiry — Nano Shield</td></tr>
<tr><td style="padding:20px 24px"><table role="presentation" width="100%" cellpadding="8" cellspacing="0" style="border-collapse:collapse;font-size:14px">
${r.map(([k, v]) => `<tr><td style="border-bottom:1px solid #eee;color:#6b5a35;width:38%;vertical-align:top"><strong>${escapeHtml(k)}</strong></td><td style="border-bottom:1px solid #eee;white-space:pre-wrap">${escapeHtml(v)}</td></tr>`).join('')}
</table>
<p style="margin-top:20px;font-size:14px"><a href="https://wa.me/${lead.phone.replace(/\D/g, '')}" style="color:#0b1a33">Reply on WhatsApp</a> · <a href="tel:${escapeHtml(lead.phone)}" style="color:#0b1a33">Call customer</a></p>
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
  const html = `<!doctype html><html><body style="font-family:Arial,Helvetica,sans-serif;background:#f6f3ec;padding:24px;color:#0b1a33">
<table role="presentation" style="max-width:600px;margin:0 auto;background:#ffffff;border-radius:12px;overflow:hidden;border:1px solid #e6dcc6" width="100%" cellpadding="0" cellspacing="0">
<tr><td style="background:#0b1a33;color:#e3cfa3;padding:22px 24px;font-size:20px;font-family:Georgia,serif;letter-spacing:1px">NANO SHIELD <span style="color:#ffffff;font-size:13px;letter-spacing:2px">FABRIC GLOW</span></td></tr>
<tr><td style="padding:24px;font-size:15px;line-height:1.6">
<p>Dear ${escapeHtml(lead.name)},</p>
<p>Thank you for contacting ${escapeHtml(BUSINESS.name)}. We have received your quotation request.</p>
<table role="presentation" cellpadding="6" cellspacing="0" style="background:#faf7f1;border-radius:8px;font-size:14px;width:100%">
<tr><td><strong>Enquiry reference</strong></td><td>${escapeHtml(lead.reference)}</td></tr>
<tr><td><strong>Service</strong></td><td>${escapeHtml(lead.serviceLabel)}</td></tr>
<tr><td><strong>Location</strong></td><td>${escapeHtml(lead.city)}</td></tr></table>
<p>A member of our team will review your request and contact you to confirm the details and your quotation.</p>
<p><a href="${escapeHtml(wa)}" style="display:inline-block;background:#c9a96e;color:#0b1a33;padding:12px 20px;border-radius:999px;text-decoration:none;font-weight:bold">Continue on WhatsApp</a></p>
<p style="font-size:13px;color:#555">Phone: <a href="tel:${BUSINESS.phoneE164}">${BUSINESS.phoneDisplay}</a> · Email: <a href="mailto:${BUSINESS.email}">${BUSINESS.email}</a></p>
<p>Kind regards,<br>${escapeHtml(BUSINESS.name)}</p>
<p style="font-size:11px;color:#999">You are receiving this email because you submitted an enquiry on ${escapeHtml(BUSINESS.url)}. We use your details only to respond to this enquiry.</p>
</td></tr></table></body></html>`;
  return { text, html };
}

export async function sendNotification(lead: LeadRecord, files: ValidatedUpload[]): Promise<DeliveryResult> {
  if (!emailConfigured()) return { channel: 'email', configured: false, ok: false };
  try {
    const t = await getTransporter();
    const { text, html } = renderNotification(lead);
    await t.sendMail({
      from: process.env.EMAIL_FROM,
      to: process.env.LEAD_NOTIFICATION_EMAIL || BUSINESS.email,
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
    const t = await getTransporter();
    const { text, html } = renderAcknowledgement(lead);
    await t.sendMail({
      from: process.env.EMAIL_FROM,
      to: lead.email,
      replyTo: process.env.LEAD_NOTIFICATION_EMAIL || BUSINESS.email,
      subject: `We received your enquiry (${lead.reference}) — Nano Shield`,
      text,
      html,
    });
    return { channel: 'acknowledgement', configured: true, ok: true };
  } catch (e) {
    return { channel: 'acknowledgement', configured: true, ok: false, error: (e as Error).message };
  }
}
