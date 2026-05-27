/**
 * FR-IV-12 — M5 Cổng PLQG + M6 Thông báo + M7 Audit log (TC_025..TC_030)
 *
 * Tất cả cần submit thật + side-effect (API Cổng PLQG, MailHog, DB audit).
 * Hiện env không cung cấp admin endpoint hoặc clean rollback.
 */
import { test } from '../../../shared/fixtures/auth-fixture';

test.describe('FR-IV-12 M5 — Auto gỡ Cổng PLQG', () => {
  test.fixme('TC_025 — VO_HIEU_HOA + cong_khai=true → tự động gỡ Cổng PLQG', async () => {
    // BLOCK: cần TVV DHD có cong_khai=true + network intercept API Cổng PLQG.
  });
  test.fixme('TC_026 — VO_HIEU_HOA + cong_khai=false → KHÔNG gọi API gỡ', async () => {
    // BLOCK: như TC_025.
  });
  test.fixme('TC_027 — API Cổng PLQG lỗi 500 → retry 3 lần + cảnh báo', async () => {
    // BLOCK: network intercept + submit thật.
  });
});

test.describe('FR-IV-12 M6 — Thông báo NHT', () => {
  test.fixme('TC_028 — Sau cập nhật, NHT nhận TB in-app + email với TT mới + lý do', async () => {
    // BLOCK: cần submit + MailHog + user NHT đã có session.
  });
});

test.describe('FR-IV-12 M7 — Audit log', () => {
  test.fixme('TC_029 — Audit log ghi đủ fields (old, new, reason, user, time, IP)', async () => {
    // BLOCK: cần admin DB query hoặc API `/admin/audit-logs` để verify.
  });
  test.fixme('TC_030 — Audit log immutable (chặn UPDATE/DELETE)', async () => {
    // BLOCK: như TC_029 — cần DB access để thử UPDATE/DELETE.
  });
});
