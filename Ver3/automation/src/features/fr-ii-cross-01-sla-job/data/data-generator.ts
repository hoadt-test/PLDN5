export interface SlaSeedRecord {
  maHd: string;
  trangThai: 'MOI' | 'TIEP_NHAN' | 'DA_PHAN_CONG' | 'DANG_XU_LY' | 'CHO_PHE_DUYET' | 'DA_DUYET' | 'HOAN_THANH' | 'HUY';
  ngayTiepNhan: string;
  thoiHanNgay: number;
  isDeleted: 0 | 1;
  mucCanhBaoSlaTruocJob: 'BINH_THUONG' | 'SAP_HET_HAN' | 'QUA_HAN' | 'QUA_HAN_NGHIEM_TRONG' | null;
  cbNvUsername: string;
  cbPdUsername: string;
  tieuDe: string;
  traceId: string;
}

export function buildTraceId(testName: string): string {
  return `auto_${testName}_${Date.now()}`;
}

export function makeSlaSeed(
  testName: string,
  overrides: Partial<SlaSeedRecord> = {},
): SlaSeedRecord {
  const trace = buildTraceId(testName);
  return {
    maHd: `HD-AUTO-${trace}`,
    trangThai: 'DANG_XU_LY',
    ngayTiepNhan: '2026-04-10T15:00:00+07:00',
    thoiHanNgay: 5,
    isDeleted: 0,
    mucCanhBaoSlaTruocJob: null,
    cbNvUsername: 'user_cbnv_01',
    cbPdUsername: 'user_cbpd_01',
    tieuDe: `Auto test ${testName} — ${trace}`,
    traceId: trace,
    ...overrides,
  };
}

export const SLA_LEVELS = {
  BINH_THUONG: { label: 'Bình thường', slug: 'BINH_THUONG', tagColor: /green|default/i },
  SAP_HET_HAN: { label: 'Sắp hết hạn', slug: 'SAP_HET_HAN', tagColor: /gold|yellow|warning/i },
  QUA_HAN: { label: 'Quá hạn', slug: 'QUA_HAN', tagColor: /red|error/i },
  QUA_HAN_NGHIEM_TRONG: { label: 'Quá hạn nghiêm trọng', slug: 'QUA_HAN_NGHIEM_TRONG', tagColor: /black|magenta|volcano/i },
} as const;

export type SlaLevelKey = keyof typeof SLA_LEVELS;
