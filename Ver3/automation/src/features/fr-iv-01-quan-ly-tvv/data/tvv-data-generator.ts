import { ts } from '../../../shared/utils/data-generator';

/**
 * Test data generator cho FR-IV-01 — Tư vấn viên.
 * Dữ liệu unique + traceable theo format auto_<testName>_<timestamp>.
 */

export interface TvvNewRecord {
  hoTen: string;
  cccd: string;
  email: string;
  soDienThoai: string;
  diaChi: string;
  ngaySinh: string;
  kinhNghiem: string;
  chungChi: string;
  soThe: string;
  ghiChu: string;
}

function digits(n: number): string {
  let s = '';
  for (let i = 0; i < n; i++) s += Math.floor(Math.random() * 10).toString();
  return s;
}

/** Sinh CCCD 12 số, prefix 001 (Hà Nội) để tránh clash thực. */
export function uniqCccd12(): string {
  return '001' + digits(9);
}

/** Sinh CMND 9 số (boundary min). */
export function uniqCmnd9(): string {
  return digits(9);
}

/** Sinh số điện thoại 10 số prefix 09xx. */
export function uniqSdt10(): string {
  return '09' + digits(8);
}

/** Sinh email unique traceable. */
export function uniqTvvEmail(testName: string): string {
  return `auto_tvv_${testName.replace(/[^a-z0-9]/gi, '_').toLowerCase().slice(0, 30)}_${ts()}@test.com`;
}

export function buildValidTvv(testName: string, overrides: Partial<TvvNewRecord> = {}): TvvNewRecord {
  const t = ts();
  const base: TvvNewRecord = {
    hoTen: `Auto TVV ${testName.slice(0, 20)} ${t}`,
    cccd: uniqCccd12(),
    email: uniqTvvEmail(testName),
    soDienThoai: uniqSdt10(),
    diaChi: `Auto địa chỉ test ${t}, Hoàn Kiếm, Hà Nội`,
    ngaySinh: '15/05/1985',
    kinhNghiem: `Kinh nghiệm tư vấn pháp lý tự động sinh bởi automation suite ${t}`,
    chungChi: `Luật DN ${t % 10000}`,
    soThe: `LS-HN-${String(t).slice(-6)}`,
    ghiChu: `Ghi chú tự động ${t}`,
  };
  return { ...base, ...overrides };
}

/** Chuỗi dài n ký tự (lặp seed để không vượt memory). */
export function longString(n: number): string {
  const seed = 'a';
  return seed.repeat(n);
}
