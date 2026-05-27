/**
 * Test data helpers — sinh file sample tại runtime để tránh commit binary.
 */
import * as fs from 'fs';
import * as path from 'path';
import * as os from 'os';

const TMP_ROOT = path.join(os.tmpdir(), 'fr-ii-07-files');

export function ensureTmpDir(): string {
  if (!fs.existsSync(TMP_ROOT)) fs.mkdirSync(TMP_ROOT, { recursive: true });
  return TMP_ROOT;
}

/**
 * Minimal valid PDF (< 1KB) cho tests upload hợp lệ.
 */
export function makeSmallPdf(testName: string): string {
  ensureTmpDir();
  const fp = path.join(TMP_ROOT, `auto_${slug(testName)}_${Date.now()}.pdf`);
  const content = Buffer.from(
    '%PDF-1.4\n1 0 obj<</Type/Catalog/Pages 2 0 R>>endobj\n2 0 obj<</Type/Pages/Count 1/Kids[3 0 R]>>endobj\n3 0 obj<</Type/Page/Parent 2 0 R/MediaBox[0 0 300 300]>>endobj\nxref\n0 4\n0000000000 65535 f\n0000000010 00000 n\n0000000053 00000 n\n0000000100 00000 n\ntrailer<</Size 4/Root 1 0 R>>\nstartxref\n150\n%%EOF',
    'binary'
  );
  fs.writeFileSync(fp, content);
  return fp;
}

/**
 * Sinh file đúng N bytes với đuôi chỉ định.
 */
export function makeFileOfSize(testName: string, ext: string, sizeBytes: number): string {
  ensureTmpDir();
  const fp = path.join(TMP_ROOT, `auto_${slug(testName)}_${Date.now()}.${ext}`);
  const buf = Buffer.alloc(sizeBytes, 0x61);
  fs.writeFileSync(fp, buf);
  return fp;
}

function slug(s: string): string {
  return s.replace(/[^a-zA-Z0-9]+/g, '_').toLowerCase();
}
