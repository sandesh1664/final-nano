#!/usr/bin/env node
// Private lead-management CLI (no public web interface = nothing to attack).
//
//   node scripts/leads.mjs list [--status new] [--limit 50]
//   node scripts/leads.mjs show NSF-261203-ABCDEF
//   node scripts/leads.mjs status NSF-261203-ABCDEF contacted [--note "Called, sending quote"]
//   node scripts/leads.mjs stats
//   node scripts/leads.mjs init                      (create the PostgreSQL table)
//
// Uses DATABASE_URL (PostgreSQL) when set, otherwise LEAD_FILE_STORAGE_PATH (JSONL file).
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const STATUSES = ['new', 'contacted', 'quotation_sent', 'follow_up', 'converted', 'closed'];
const [cmd, ...rest] = process.argv.slice(2);
const flag = (name, fallback) => {
  const i = rest.indexOf(`--${name}`);
  return i >= 0 ? rest[i + 1] : fallback;
};
const die = (msg) => {
  console.error(msg);
  process.exit(1);
};

let db = null;
if (process.env.DATABASE_URL) {
  const { default: pg } = await import('pg');
  db = new pg.Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: process.env.DATABASE_SSL === 'true' ? { rejectUnauthorized: true } : process.env.DATABASE_SSL === 'false' ? false : undefined,
  });
} else if (!process.env.LEAD_FILE_STORAGE_PATH) {
  die('Set DATABASE_URL or LEAD_FILE_STORAGE_PATH.');
}
const file = process.env.LEAD_FILE_STORAGE_PATH ? path.join(path.resolve(process.env.LEAD_FILE_STORAGE_PATH), 'leads.jsonl') : null;

async function fileLeads() {
  const raw = await readFile(file, 'utf8').catch(() => '');
  return raw.split('\n').filter(Boolean).map((l) => JSON.parse(l));
}
const fmt = (l) =>
  `${l.reference}  ${String(l.status).padEnd(14)}  ${new Date(l.created_at ?? l.createdAt).toISOString().slice(0, 16).replace('T', ' ')}  ${String(l.city).padEnd(10)}  ${l.service}`;

try {
  switch (cmd) {
    case 'init': {
      if (!db) die('init requires DATABASE_URL');
      await db.query(await readFile(new URL('../db/schema.sql', import.meta.url), 'utf8'));
      console.log('leads table ready');
      break;
    }
    case 'list': {
      const status = flag('status');
      const limit = Number(flag('limit', 50));
      if (status && !STATUSES.includes(status)) die(`status must be one of: ${STATUSES.join(', ')}`);
      let rows;
      if (db) {
        rows = (await db.query(`SELECT * FROM leads ${status ? 'WHERE status = $2' : ''} ORDER BY created_at DESC LIMIT $1`, status ? [limit, status] : [limit])).rows;
      } else {
        rows = (await fileLeads()).filter((l) => !status || l.status === status).reverse().slice(0, limit);
      }
      console.log(rows.length ? rows.map(fmt).join('\n') : 'No leads found.');
      break;
    }
    case 'show': {
      const ref = rest[0] || die('usage: show <reference>');
      const lead = db ? (await db.query('SELECT * FROM leads WHERE reference = $1', [ref])).rows[0] : (await fileLeads()).find((l) => l.reference === ref);
      console.log(lead ? JSON.stringify(lead, null, 2) : 'Not found.');
      break;
    }
    case 'status': {
      const [ref, status] = rest;
      if (!ref || !STATUSES.includes(status)) die(`usage: status <reference> <${STATUSES.join('|')}> [--note "..."]`);
      const note = flag('note');
      if (db) {
        const r = await db.query(
          `UPDATE leads SET status = $2, updated_at = now(),
             internal_notes = CASE WHEN $3::text IS NULL THEN internal_notes ELSE concat_ws(E'\\n', internal_notes, to_char(now(),'YYYY-MM-DD HH24:MI') || ' — ' || $3::text) END
           WHERE reference = $1`,
          [ref, status, note ?? null],
        );
        if (!r.rowCount) die('Not found.');
      } else {
        const leads = await fileLeads();
        const lead = leads.find((l) => l.reference === ref) || die('Not found.');
        lead.status = status;
        lead.updatedAt = new Date().toISOString();
        if (note) lead.internalNotes = [lead.internalNotes, `${lead.updatedAt.slice(0, 16)} — ${note}`].filter(Boolean).join('\n');
        await writeFile(file, leads.map((l) => JSON.stringify(l)).join('\n') + '\n', { mode: 0o600 });
      }
      console.log(`${ref} → ${status}`);
      break;
    }
    case 'stats': {
      const rows = db ? (await db.query('SELECT status, count(*)::int AS n FROM leads GROUP BY status')).rows : Object.entries((await fileLeads()).reduce((a, l) => ((a[l.status] = (a[l.status] || 0) + 1), a), {})).map(([status, n]) => ({ status, n }));
      for (const s of STATUSES) console.log(`${s.padEnd(15)} ${rows.find((r) => r.status === s)?.n ?? 0}`);
      break;
    }
    default:
      console.log('Commands: list [--status s] [--limit n] | show <ref> | status <ref> <status> [--note "..."] | stats | init');
  }
} finally {
  await db?.end();
}
