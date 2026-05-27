/**
 * FR-IV-12 — M8 Phân quyền (TC_031..TC_034)
 *
 * Kiểm tra visibility của nút "Cập nhật trạng thái" theo role.
 * Data nền: TVV 268fa2bc... thuộc đơn vị cấp DP/BN (theo recon cho thấy canbo_tinh + canbo_bn đều thấy button).
 */
import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { TvvListNav } from '../pages/TvvListNav';
import { TvvDetailPage } from '../pages/TvvDetailPage';

async function openDetailAs(
  loggedInAs: (k: 'canbo_tinh' | 'lanhdao_tw' | 'qtht_tw' | 'canbo_tw' | 'canbo_bn') => Promise<{ page: import('@playwright/test').Page }>,
  role: 'canbo_tinh' | 'lanhdao_tw' | 'qtht_tw' | 'canbo_tw' | 'canbo_bn',
) {
  const { page } = await loggedInAs(role);
  const nav = new TvvListNav(page);
  const detail = new TvvDetailPage(page);

  await nav.navigateToList();
  await nav.clickTab(/Đang hoạt động/);
  const rowCount = await nav.rowCount();
  if (rowCount === 0) return { page, detail, hasRow: false };
  await nav.openFirstRow();
  await detail.waitLoaded();
  return { page, detail, hasRow: true };
}

test.describe('FR-IV-12 M8 — Phân quyền', () => {
  test('TC_032 — Lãnh đạo TW KHÔNG thấy button "Cập nhật trạng thái"', async ({ loggedInAs }) => {
    const { detail, hasRow } = await openDetailAs(loggedInAs, 'lanhdao_tw');
    expect(hasRow).toBe(true);
    const visible = await detail.hasCapNhatButton();
    expect(visible).toBe(false);
  });

  test('TC_033 — Quản trị hệ thống TW KHÔNG thấy button', async ({ loggedInAs }) => {
    const { detail, hasRow } = await openDetailAs(loggedInAs, 'qtht_tw');
    expect(hasRow).toBe(true);
    const visible = await detail.hasCapNhatButton();
    expect(visible).toBe(false);
  });

  test('TC_031 — CB NV cùng đơn vị (canbo_tinh) THẤY button', async ({ loggedInAs }) => {
    const { detail, hasRow } = await openDetailAs(loggedInAs, 'canbo_tinh');
    expect(hasRow).toBe(true);
    const visible = await detail.hasCapNhatButton();
    expect(visible).toBe(true);
  });

  test('TC_034 — CB NV TW cũng THẤY button (BR-AUTH-08 không áp dụng FR-IV-12)', async ({ loggedInAs }) => {
    // SRS: BR-AUTH-08 (phân quyền dữ liệu theo đơn vị) CHỈ áp dụng FR-IV-01, FR-IV-02.
    // FR-IV-12 không thuộc scope BR-AUTH-08 → mọi CB NV (bất kể đơn vị) đều được thao tác.
    // Ambiguity Q6 trong manual TC: assumption "phải lock đơn vị" là sai.
    const { detail, hasRow } = await openDetailAs(loggedInAs, 'canbo_tw');
    expect(hasRow).toBe(true);
    const visible = await detail.hasCapNhatButton();
    expect(visible).toBe(true);
  });

  test('TC_034b — CB NV BN cũng THẤY button (chung quy tắc theo role, không theo đơn vị)', async ({ loggedInAs }) => {
    const { detail, hasRow } = await openDetailAs(loggedInAs, 'canbo_bn');
    expect(hasRow).toBe(true);
    const visible = await detail.hasCapNhatButton();
    expect(visible).toBe(true);
  });
});
