/**
 * Test data generator FR-IV-12 — unique + traceable format
 * `auto_<testName>_<timestamp>`
 */
const ts = () => Date.now();

function slug(s: string): string {
  return s.replace(/[^a-zA-Z0-9]+/g, '_').replace(/^_|_$/g, '').toLowerCase().slice(0, 30);
}

export function lyDoUnique(testName: string, extra = ''): string {
  const base = `Auto ${slug(testName)} ${ts()}${extra ? ' ' + extra : ''}`;
  // đảm bảo >= 10 ký tự
  return base.length >= 10 ? base : base + ' '.repeat(10 - base.length);
}

export function lyDoWithLength(testName: string, length: number): string {
  const prefix = `auto_${slug(testName)}_${ts()}_`;
  if (length <= prefix.length) return prefix.slice(0, length);
  return prefix + 'x'.repeat(length - prefix.length);
}

// TVV đã recon trong môi trường — duy nhất TVV DANG_HOAT_DONG có sẵn
export const TVV_DANG_HOAT_DONG_ID = '268fa2bc-a8b2-4e91-9d41-01002c3924c6';
