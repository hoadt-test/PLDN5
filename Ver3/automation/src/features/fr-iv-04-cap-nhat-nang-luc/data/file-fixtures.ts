import * as fs from 'fs';
import * as path from 'path';

const FIXTURE_DIR = path.join(__dirname);

function ensureDir() {
  if (!fs.existsSync(FIXTURE_DIR)) fs.mkdirSync(FIXTURE_DIR, { recursive: true });
}

function makeFile(filename: string, sizeBytes: number, header: Buffer): string {
  ensureDir();
  const p = path.join(FIXTURE_DIR, filename);
  if (fs.existsSync(p) && fs.statSync(p).size === sizeBytes) return p;
  const buf = Buffer.alloc(sizeBytes, 0x20);
  header.copy(buf, 0);
  fs.writeFileSync(p, buf);
  return p;
}

const PDF_MAGIC = Buffer.from('%PDF-1.4\n', 'utf8');
const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const DOCX_MAGIC = Buffer.from([0x50, 0x4b, 0x03, 0x04]);

export function pdfSmall(): string {
  return makeFile('cc_small.pdf', 512 * 1024, PDF_MAGIC);
}

export function pdfUnder20MB(): string {
  return makeFile('cc_under_20mb.pdf', 5 * 1024 * 1024, PDF_MAGIC);
}

export function pdfExact20MB(): string {
  return makeFile('cc_20mb_exact.pdf', 20 * 1024 * 1024, PDF_MAGIC);
}

export function pdfOver20MB(): string {
  return makeFile('cc_21mb.pdf', 20 * 1024 * 1024 + 1024, PDF_MAGIC);
}

export function pngSmall(): string {
  return makeFile('cc_small.png', 256 * 1024, PNG_MAGIC);
}

export function docxSmall(): string {
  return makeFile('cc_small.docx', 128 * 1024, DOCX_MAGIC);
}

export function exeFile(): string {
  const mz = Buffer.from([0x4d, 0x5a]);
  return makeFile('malware.exe', 64 * 1024, mz);
}

export function zeroBytePdf(): string {
  const p = path.join(FIXTURE_DIR, 'empty.pdf');
  ensureDir();
  if (!fs.existsSync(p)) fs.writeFileSync(p, Buffer.alloc(0));
  return p;
}
