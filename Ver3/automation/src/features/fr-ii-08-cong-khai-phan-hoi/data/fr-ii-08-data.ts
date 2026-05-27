/**
 * Test data + SRS constants cho FR-II-08 (Quản lý công khai phản hồi — UC17).
 * Nguồn: NotebookLM SRS 4dd0675e-a4fa-4ea6-80ae-48e76b3fa264 query 2026-04-19.
 */

import { ts, uniqText } from '../../../shared/utils/data-generator';

// ───────────── SRS Constants ─────────────

export const SRS = {
  // BR-EC-19 Batch size
  BATCH_MAX: 100,
  BATCH_MIN: 1,

  // BR-FLOW-04 Reason length
  REASON_MIN: 10,
  REASON_MAX: 1000, // assumption — SRS không cứng, dùng Q2 của TC doc

  // EC-01 Escalate
  ESCALATE_WORKING_DAYS: 3,

  // NFR-NOTIF-01
  NOTIF_DELIVERY_SECONDS: 300,

  // EC-04 Cổng PLQG timeout
  PLQG_TIMEOUT_SECONDS: 30,
} as const;

// ───────────── Error codes (exact messages từ SRS) ─────────────

export const ERR = {
  PD_01: {
    code: 'ERR-PD-01',
    message: 'Bạn không có quyền phê duyệt bản ghi thuộc đơn vị khác cấp',
  },
  PD_02: {
    code: 'ERR-PD-02',
    message: 'Vui lòng nhập lý do từ chối',
  },
  PD_03: {
    code: 'ERR-PD-03',
    message: 'Hỏi đáp không ở trạng thái chờ phê duyệt',
  },
  PD_04: {
    code: 'ERR-PD-04',
    message: 'Lỗi kết nối Cổng PLQG. Vui lòng thử công khai lại',
  },
  PD_05: {
    code: 'ERR-PD-05',
    message: 'Tối đa 100 bản ghi/batch',
  },
} as const;

export const WRN = {
  PD_01_FORMAT: (success: number, fail: number) => `${success} duyệt thành công, ${fail} lỗi`,
  PD_01_PUBLISH_FORMAT: (success: number, fail: number) => `${success} công khai thành công, ${fail} lỗi`,
} as const;

// ───────────── Audit hành động ─────────────

export const AUDIT = {
  APPROVE: 'APPROVE',
  REJECT: 'REJECT',
  PUBLISH: 'PUBLISH',
  UNPUBLISH: 'UNPUBLISH',
} as const;

// ───────────── State labels (SM-HOIDAP) ─────────────

export const STATUS = {
  MOI: 'Mới',
  TIEP_NHAN: 'Tiếp nhận',
  DANG_XU_LY: 'Đang xử lý',
  CHO_PHE_DUYET: 'Chờ phê duyệt',
  DA_DUYET: 'Đã duyệt',
  CONG_KHAI: 'Công khai',
  HOAN_THANH: 'Hoàn thành',
  HUY: 'Đã hủy',
} as const;

// ───────────── Test Data Generators (unique + traceable) ─────────────

export function rejectReasonValid(testName = 'TC'): string {
  // 60+ chars (spec ≥ 10)
  return `Lý do từ chối auto ${testName} ${ts()}: Nội dung trả lời chưa đủ căn cứ pháp lý, vui lòng bổ sung.`;
}

export function rejectReasonNChars(n: number, testName = 'TC'): string {
  const prefix = `auto_${testName}_`;
  if (prefix.length >= n) return 'a'.repeat(n);
  return prefix + 'a'.repeat(n - prefix.length);
}

export function rejectReasonBoundaryMin(): string {
  // exactly 10 chars — boundary hợp lệ min
  return 'abc123defg'; // 10 chars
}

export function rejectReasonBelowMin(): string {
  // 9 chars — ERR-PD-02
  return '123456789'; // 9 chars
}

export function rejectReasonBoundaryMax(): string {
  return 'a'.repeat(SRS.REASON_MAX); // 1000 chars
}

export function rejectReasonOverMax(): string {
  return 'a'.repeat(SRS.REASON_MAX + 1); // 1001 chars
}

export function uniqMaHdLabel(prefix = 'TC'): string {
  return uniqText(`auto_${prefix}`);
}

// ───────────── Seed skip reasons (for robust tests) ─────────────

export const SKIP_REASON = {
  NO_CHO_PHE_DUYET: 'Không có hồ sơ state CHO_PHE_DUYET trong tab — cần seed backend',
  NO_DA_DUYET: 'Không có hồ sơ state DA_DUYET trong tab — cần seed backend',
  NO_CONG_KHAI: 'Không có hồ sơ state CONG_KHAI trong tab — cần seed backend',
  BATCH_NEED_100: 'Cần seed ≥ 100 bản ghi CHO_PHE_DUYET / DA_DUYET để test batch boundary',
  BACKEND_DEPENDENT: 'Cần DB access hoặc backend admin endpoint — không automate UI được',
  CROSS_UNIT_DATA: 'Cần seed bản ghi khác đơn vị để test BR-AUTH-08 permission violation',
} as const;
