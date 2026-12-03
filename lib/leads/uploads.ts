/**
 * Optional photo upload validation. Files are verified by their magic bytes
 * (not the browser-supplied MIME type or file name) and renamed server-side.
 */

export const UPLOAD_LIMITS = {
  maxFiles: 3,
  maxFileBytes: 5 * 1024 * 1024,
  maxTotalBytes: 12 * 1024 * 1024,
} as const;

export type ValidatedUpload = { filename: string; contentType: string; size: number; content: Buffer };

function sniff(buf: Buffer): { ext: string; type: string } | null {
  if (buf.length < 12) return null;
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return { ext: 'jpg', type: 'image/jpeg' };
  if (buf.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return { ext: 'png', type: 'image/png' };
  if (buf.toString('ascii', 0, 4) === 'RIFF' && buf.toString('ascii', 8, 12) === 'WEBP') return { ext: 'webp', type: 'image/webp' };
  if (buf.toString('ascii', 4, 8) === 'ftyp' && /^(heic|heix|hevc|heim|heis|mif1|msf1)$/.test(buf.toString('ascii', 8, 12)))
    return { ext: 'heic', type: 'image/heic' };
  return null;
}

export async function validateUploads(files: File[], reference: string): Promise<{ ok: true; files: ValidatedUpload[] } | { ok: false; error: string }> {
  const real = files.filter((f) => f && typeof f === 'object' && f.size > 0);
  if (real.length > UPLOAD_LIMITS.maxFiles) return { ok: false, error: `Please upload no more than ${UPLOAD_LIMITS.maxFiles} photos.` };
  let total = 0;
  const out: ValidatedUpload[] = [];
  for (const [i, file] of real.entries()) {
    if (file.size > UPLOAD_LIMITS.maxFileBytes) return { ok: false, error: 'Each photo must be 5 MB or smaller.' };
    total += file.size;
    if (total > UPLOAD_LIMITS.maxTotalBytes) return { ok: false, error: 'Photos must total 12 MB or less.' };
    const content = Buffer.from(await file.arrayBuffer());
    const kind = sniff(content);
    if (!kind) return { ok: false, error: 'Photos must be JPG, PNG, WEBP or HEIC images.' };
    out.push({ filename: `${reference}-photo-${i + 1}.${kind.ext}`, contentType: kind.type, size: content.length, content });
  }
  return { ok: true, files: out };
}
