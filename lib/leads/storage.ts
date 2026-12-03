import 'server-only';
import { appendFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import type { Pool } from 'pg';
import type { DeliveryResult, LeadRecord } from './types';

/**
 * Private lead storage adapters.
 *
 *  - PostgreSQL  (recommended) — set DATABASE_URL.
 *  - JSONL file  (self-hosted servers / local testing) — set LEAD_FILE_STORAGE_PATH
 *    to a directory OUTSIDE /public. Not suitable for serverless platforms
 *    whose file system is ephemeral.
 *
 * Neither is publicly reachable; leads are never exposed through any route.
 */

export const LEADS_TABLE_SQL = `
CREATE TABLE IF NOT EXISTS leads (
  id              BIGSERIAL PRIMARY KEY,
  reference       TEXT        NOT NULL UNIQUE,
  status          TEXT        NOT NULL DEFAULT 'new'
                  CHECK (status IN ('new','contacted','quotation_sent','follow_up','converted','closed')),
  created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
  name            TEXT        NOT NULL,
  phone           TEXT        NOT NULL,
  email           TEXT,
  city            TEXT        NOT NULL,
  service         TEXT        NOT NULL,
  surface         TEXT,
  quantity        TEXT,
  preferred_date  DATE,
  details         TEXT,
  attachments     JSONB       NOT NULL DEFAULT '[]'::jsonb,
  source          TEXT        NOT NULL DEFAULT 'website',
  internal_notes  TEXT
);
CREATE INDEX IF NOT EXISTS leads_status_idx ON leads (status);
CREATE INDEX IF NOT EXISTS leads_created_at_idx ON leads (created_at DESC);
`;

let pool: Pool | null = null;
let tableReady: Promise<void> | null = null;

async function getPool(): Promise<Pool> {
  if (!pool) {
    const { Pool } = await import('pg');
    const ssl = process.env.DATABASE_SSL === 'false' ? false : process.env.DATABASE_SSL === 'true' ? { rejectUnauthorized: true } : undefined;
    pool = new Pool({ connectionString: process.env.DATABASE_URL, max: 3, ssl, connectionTimeoutMillis: 8000 });
  }
  return pool;
}

async function storeInPostgres(lead: LeadRecord): Promise<void> {
  const db = await getPool();
  tableReady ??= db.query(LEADS_TABLE_SQL).then(() => undefined);
  try {
    await tableReady;
  } catch (e) {
    tableReady = null;
    throw e;
  }
  await db.query(
    `INSERT INTO leads (reference, status, created_at, name, phone, email, city, service, surface, quantity, preferred_date, details, attachments, source)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14)`,
    [lead.reference, lead.status, lead.createdAt, lead.name, lead.phone, lead.email, lead.city, lead.service, lead.surface, lead.quantity, lead.preferredDate, lead.details, JSON.stringify(lead.attachments), lead.source],
  );
}

async function storeInFile(lead: LeadRecord): Promise<void> {
  const dir = path.resolve(process.env.LEAD_FILE_STORAGE_PATH!);
  const publicDir = path.resolve(process.cwd(), 'public');
  if (dir === publicDir || dir.startsWith(publicDir + path.sep)) throw new Error('LEAD_FILE_STORAGE_PATH must not be inside /public');
  await mkdir(dir, { recursive: true, mode: 0o700 });
  await appendFile(path.join(dir, 'leads.jsonl'), JSON.stringify(lead) + '\n', { encoding: 'utf8', mode: 0o600 });
}

export function storageConfigured(): { postgres: boolean; file: boolean } {
  return { postgres: Boolean(process.env.DATABASE_URL), file: Boolean(process.env.LEAD_FILE_STORAGE_PATH) };
}

export async function storeLead(lead: LeadRecord): Promise<DeliveryResult[]> {
  const cfg = storageConfigured();
  const results: DeliveryResult[] = [];
  if (cfg.postgres) {
    try {
      await storeInPostgres(lead);
      results.push({ channel: 'postgres', configured: true, ok: true });
    } catch (e) {
      results.push({ channel: 'postgres', configured: true, ok: false, error: (e as Error).message });
    }
  }
  if (cfg.file) {
    try {
      await storeInFile(lead);
      results.push({ channel: 'file', configured: true, ok: true });
    } catch (e) {
      results.push({ channel: 'file', configured: true, ok: false, error: (e as Error).message });
    }
  }
  return results;
}
