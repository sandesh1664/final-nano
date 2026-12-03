/**
 * Google Search Console "HTML file" verification.
 *
 * Set GOOGLE_SITE_VERIFICATION_FILE to the exact file name Google gives you
 * (e.g. "google1a2b3c4d5e6f7a8b.html"). The file is then served at
 * https://<domain>/google1a2b3c4d5e6f7a8b.html via a rewrite in next.config.ts.
 * Any other file name returns 404. No token is hardcoded.
 */
export const dynamic = 'force-dynamic';

export async function GET(_req: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  const expected = process.env.GOOGLE_SITE_VERIFICATION_FILE?.trim();
  if (!expected || !/^google[0-9a-f]{6,32}\.html$/.test(expected) || file !== expected) {
    return new Response('Not found', { status: 404, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
  }
  return new Response(`google-site-verification: ${expected}`, {
    status: 200,
    headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' },
  });
}
