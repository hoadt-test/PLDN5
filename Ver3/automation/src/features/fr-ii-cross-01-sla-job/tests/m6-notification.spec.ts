import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { CauHinhSlaPage } from '../pages/CauHinhSlaPage';
import { countMessagesTo } from '../../../shared/utils/mailhog';

const NOTIF_BLOCKER = [
  'TC cần seed mức SLA trước (CAU_HINH_SLA email flag on/off, mức trước job)',
  '+ trigger job + đếm email MailHog + đếm in-app. Phần seed + trigger ngoài tầm Playwright.',
].join(' ');

test.describe('FR-II-CROSS-01 — M6 Notification Dispatcher', () => {
  test.fixme('M6_001 — email=ON + app=ON → gửi cả 2 (XANH→VÀNG)', async () => {
    // REQ-07 + REQ-08. ' + NOTIF_BLOCKER
  });

  test.fixme('M6_002 — email=OFF → chỉ in-app', async () => {
    // REQ-07 + REQ-08. ' + NOTIF_BLOCKER
  });

  test.fixme('M6_003 — app=OFF → chỉ email', async () => {
    // REQ-07 + REQ-08. ' + NOTIF_BLOCKER
  });

  test.fixme('M6_004 — cả 2 cờ OFF → không gửi, vẫn UPDATE mức SLA', async () => {
    // REQ-07 + REQ-08. ' + NOTIF_BLOCKER
  });

  test.fixme('M6_005 — Mức VÀNG → chỉ CB NV nhận notification', async () => {
    // REQ-09. ' + NOTIF_BLOCKER
  });

  test.fixme('M6_006 — Mức ĐỎ → CB NV + CB PD cùng nhận', async () => {
    // REQ-09. ' + NOTIF_BLOCKER
  });

  test.fixme('M6_007 — Mức ĐEN → CB NV + CB PD, KHÔNG có người thứ 3', async () => {
    // REQ-13. ' + NOTIF_BLOCKER
  });

  test.fixme('M6_008 — 20 HD cùng CB NV chuyển VÀNG → 20 email riêng, không gom batch', async () => {
    // REQ-10. ' + NOTIF_BLOCKER
  });

  test.fixme('M6_009 — Email/in-app có đủ thông tin tối thiểu (mã HD, deadline, mức, link SCR-II-02)', async () => {
    // REQ-15. ' + NOTIF_BLOCKER
  });

  test.fixme('M6_010 — SMTP fail → vẫn UPDATE mức, skip email, KHÔNG retry', async () => {
    // REQ-11. ' + NOTIF_BLOCKER
  });

  test.fixme('M6_011 — Chuyển mức ngược → không gửi notification, không hạ mức', async () => {
    // REQ-06 + REQ-07 + REQ-08. ' + NOTIF_BLOCKER
  });

  test.fixme('M6_UI_CONFIG_01 — Màn cấu hình SLA SCR-VIII-06 render đúng 4 mức cảnh báo + snapshot warning', async () => {
    // Blocker: BUG-CROSS01-02 (OTP=666666 bypass thiếu claim username, qtht_tw cũng bị AuthGuard redirect)
    // + cần confirm URL route chính xác cho SCR-VIII-06 (hiện thử /cau-hinh-he-thong không khả dụng).
    // Khi bug fix + route confirm → chuyển fixme → test() với flow:
    // await cauHinh.goto(); await cauHinh.selectSlaTab(); expect(cauHinh.infoBox).toBeVisible();
  });

  test('M6_UI_MAILHOG_ACCESSIBLE — MailHog inbox truy cập được cho assertion email SLA', async () => {
    const count = await countMessagesTo('canbo_tw@htpldn.gov.vn');
    expect(count, 'countMessagesTo phải trả về số >= 0').toBeGreaterThanOrEqual(0);
  });
});
