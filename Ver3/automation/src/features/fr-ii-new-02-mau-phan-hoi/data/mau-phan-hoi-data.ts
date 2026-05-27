import { uniqText } from '../../../shared/utils/data-generator';
import type { MauPhanHoiPayload } from '../pages/MauPhanHoiModal';

/** Sinh payload mẫu phản hồi unique + traceable cho mỗi test case. */
export function makePayload(testName: string, overrides: Partial<MauPhanHoiPayload> = {}): MauPhanHoiPayload {
  const base: MauPhanHoiPayload = {
    tenMau: uniqText(`tc_${testName}`),
    linhVuc: 'Luật Doanh nghiệp',
    loai: 'MAU_PHAN_HOI',
    trangThai: 'KICH_HOAT',
    moTa: `Auto-generated mẫu cho TC ${testName}`,
    tuKhoa: `auto, ${testName}`,
    noiDungHtml: `Căn cứ Điều 4 Luật Doanh nghiệp 2020. Auto-TC: ${testName} @ ${new Date().toISOString()}`,
  };
  return { ...base, ...overrides };
}

/** String giới hạn 255 ký tự cho BVA tên mẫu. */
export function string255(): string {
  return 'a'.repeat(255);
}

export function string256(): string {
  return 'a'.repeat(256);
}

/** Chuỗi plain-text 5000 ký tự cho BVA noi_dung_mau. */
export function stringN(n: number, ch = 'x'): string {
  return ch.repeat(n);
}

/** Payloads XSS để kiểm tra sanitize — SEC-06. */
export const XSS_PAYLOADS = {
  scriptTag: `<script>window._xss_hit=true;alert('xss1')</script><p>Nội dung hợp lệ sau script</p>`,
  imgOnerror: `<img src="x" onerror="window._xss_hit=true;alert('xss2')">Plain text`,
  iframeEvil: `<iframe src="https://evil.example.com"></iframe><p>Plain content</p>`,
  javascriptHref: `<a href="javascript:window._xss_hit=true;alert('xss3')">Click me</a>`,
  sqlInjection: `'; DROP TABLE MAU_PHAN_HOI; --`,
} as const;

/** Unicode + emoji + ký tự Việt Nam đặc thù (dấu gạch em, nháy cong). */
export const UNICODE_SAMPLE = {
  tenMau: 'Mẫu — Trả lời Hỏi đáp 🚀 (§123)',
  noiDung: 'Cộng hoà XHCN Việt Nam – Độc lập 🇻🇳 — "Điều 4"',
};
