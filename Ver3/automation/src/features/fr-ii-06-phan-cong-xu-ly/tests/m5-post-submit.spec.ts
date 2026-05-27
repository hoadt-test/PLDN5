/**
 * FR-II-06 M10 C12 Confirm Workload / M11 Reassign / M14 Notification /
 *          M15 Audit Log / M17 Concurrent & Race
 *
 * Mapping: TC-033 → TC-039 (M10/M11), TC-046 → TC-051 (M14/M15), TC-056 → TC-058 (M17)
 */
import { test, expect } from '../../../shared/fixtures/auth-fixture';

test.describe('FR-II-06 M10 C12 Workload', () => {
  test.fixme('TC-033 C12 bật khi workload ≥ ngưỡng, bấm Xác nhận', async () => {
    // Cần 1 CB workload ≥ 10 trong gợi ý.
  });

  test.fixme('TC-034 C12 — Hủy → không phân công', async () => {
    // Như TC-033.
  });

  test.fixme('TC-035 C12 — Xác nhận → phân công thành công', async () => {
    // Như TC-033.
  });
});

test.describe('FR-II-06 M11 Reassign', () => {
  test.fixme('TC-037 Reassign từ DANG_XU_LY giữ nguyên trạng thái', async () => {
    // Cần mapping + Submit flow hoạt động. Hiện bảng gợi ý trống → không chọn được.
  });

  test.fixme('TC-038 Reassign về chính người cũ', async () => {
    // Như TC-037.
  });

  test.fixme('TC-039 Reassign gửi notification cho người mới', async () => {
    // Phụ thuộc MailHog có route nhận email tài khoản nội bộ (*.htpldn.gov.vn).
  });
});

test.describe('FR-II-06 M14 Notification', () => {
  test.fixme('TC-046 In-app notification tức thì cho người được phân công', async () => {
    // Cần Submit thành công + check inbox của người nhận.
  });

  test.fixme('TC-047 Email gửi ≤ 5 phút (NFR-NOTIF-01)', async () => {
    // Cần MailHog seed với email người nhận trước + measure delta event→email_sent.
  });

  test.fixme('TC-048 SMTP fail → UPDATE vẫn thành công + alert QTHT', async () => {
    // Cần khả năng tắt SMTP / simulate fail. Block.
  });
});

test.describe('FR-II-06 M15 Audit Log', () => {
  test.fixme('TC-049 Audit log ghi PHAN_CONG với JSON old→new', async () => {
    // Cần query AUDIT_LOG qua API admin hoặc DB direct. Không có endpoint admin public.
  });

  test.fixme('TC-050 Audit log immutable — UPDATE/DELETE bị chặn', async () => {
    // Cần DB direct access. Block cho UI automation.
  });

  test.fixme('TC-051 Audit log khi phân công lần đầu (không reassign)', async () => {
    // Phụ thuộc TC-030 (first assignment path).
  });
});

test.describe('FR-II-06 M17 Concurrent / Race', () => {
  test.fixme('TC-056 Optimistic lock: 2 CB cùng Submit 1 hồ sơ', async () => {
    // Cần 2 browser contexts + mapping để 2 user cùng chọn + Submit.
  });

  test.fixme('TC-057 Double-click Submit → idempotent (không tạo 2 audit log)', async () => {
    // Phụ thuộc Submit path hoạt động + AUDIT_LOG query.
  });

  test.fixme('TC-058 Mất kết nối trong lúc Submit → retry an toàn', async () => {
    // Phụ thuộc Submit path hoạt động. Cần mô phỏng offline qua browser context.
  });
});
