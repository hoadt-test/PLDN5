export function ts(): number {
  return Date.now();
}

export function uniqEmail(testName: string): string {
  return `auto_${slugify(testName)}_${ts()}@test.com`;
}

export function uniqUsername(testName: string): string {
  return `auto_${slugify(testName)}_${ts()}`;
}

export function uniqKeyword(testName: string): string {
  return `kw_${slugify(testName)}_${ts()}`;
}

export function uniqText(prefix: string): string {
  return `${prefix}_${ts()}`;
}

function slugify(s: string): string {
  return s.replace(/[^a-zA-Z0-9]+/g, '_').replace(/^_|_$/g, '').toLowerCase().slice(0, 40);
}

export function todayDdMmYyyy(offsetDays = 0): string {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return formatDdMmYyyy(d);
}

export function formatDdMmYyyy(d: Date): string {
  const dd = String(d.getDate()).padStart(2, '0');
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const yyyy = d.getFullYear();
  return `${dd}/${mm}/${yyyy}`;
}
