/**
 * Contextual WhatsApp click-to-chat links.
 * Dependency-free so it can be unit-tested with plain Node.
 */

export const WHATSAPP_NUMBER = '971525125623';

export type WhatsAppContext = {
  /** Human readable service name, e.g. "sofa cleaning". */
  service?: string;
  /** City name, e.g. "Dubai". */
  city?: string;
  /** Enquiry reference after a form submission. */
  reference?: string;
};

export function buildWhatsAppMessage(ctx: WhatsAppContext = {}): string {
  const where = ctx.city ? ` in ${ctx.city}` : ' in the UAE';
  if (ctx.reference) {
    const about = ctx.service ? ` for ${ctx.service}` : '';
    return `Hello Nano Shield, I have just submitted a quotation request on your website${about}${where}. My enquiry reference is ${ctx.reference}.`;
  }
  if (ctx.service) {
    return `Hello Nano Shield, I am interested in your ${ctx.service} service${where}. I would like to request a quotation.`;
  }
  return `Hello Nano Shield, I am interested in your professional cleaning and surface protection services${where}. I would like to request a quotation.`;
}

/** Returns a correctly URL-encoded https://wa.me link. */
export function whatsappUrl(ctx: WhatsAppContext = {}): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(buildWhatsAppMessage(ctx))}`;
}
