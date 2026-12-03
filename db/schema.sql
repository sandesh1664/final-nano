-- Nano Shield — private lead storage (PostgreSQL 13+).
-- The application creates this table automatically on the first enquiry, but you
-- can also run it manually:  psql "$DATABASE_URL" -f db/schema.sql
--
-- Lead statuses: new → contacted → quotation_sent → follow_up → converted | closed
-- This table contains personal data. Restrict database access to authorised staff only.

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
