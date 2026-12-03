import type { LeadStatus } from './validation.ts';

export type LeadRecord = {
  reference: string;
  status: LeadStatus;
  createdAt: string;
  name: string;
  phone: string;
  email: string | null;
  city: string;
  service: string;
  serviceLabel: string;
  surface: string | null;
  quantity: string | null;
  preferredDate: string | null;
  details: string | null;
  attachments: { filename: string; contentType: string; size: number }[];
  source: 'website';
};

export type DeliveryResult = { channel: string; configured: boolean; ok: boolean; error?: string };
