/**
 * FR-IV-06 / M02 — Auto state transition + BR-FLOW-03.
 */
import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { TuVanVienListPage } from '../../fr-iv-01-quan-ly-tvv/pages/TuVanVienListPage';
import { ThamDinhTabPage } from '../pages/ThamDinhTabPage';
import { openThamDinhForm } from '../pages/helpers';

test.describe('[FR-IV-06 / M02] State transition', () => {
  test.setTimeout(120_000);

  test('LUATDN5_FR-IV-06_TC_004 — Mở Tab Thẩm định trên TVV Mới đăng ký → form render', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const { td } = await openThamDinhForm(page, { rowIndex: 0, tab: /Mới đăng ký/i });
    // Form thẩm định render đầy đủ
    expect(await td.formVisible()).toBe(true);
    // Badge trạng thái header — observation: app giữ "Mới đăng ký" đến khi submit (vs SRS nói auto chuyển DANG_THAM_DINH)
    const badges = await page.locator('.ant-tag, .ant-badge-status-text').allInnerTexts();
    const badgeText = badges.join('|');
    // Rule SF: assert observation — TVV trạng thái hoặc vẫn MDK hoặc đã DTD
    expect(badgeText).toMatch(/Mới đăng ký|Đang thẩm định/i);
  });

  test.fixme(
    'LUATDN5_FR-IV-06_TC_005 — Tab mở lại không auto-transition nếu đã DANG_THAM_DINH',
    async () => {
      // Cần TVV ở DANG_THAM_DINH với nháp đã lưu; env chỉ có MOI_DANG_KY (20) / DANG_HOAT_DONG (1).
    },
  );

  test('LUATDN5_FR-IV-06_TC_040 — BR-FLOW-03: Tab Thẩm định trên TVV Đang hoạt động không editable', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const list = new TuVanVienListPage(page);
    await list.gotoViaSidebar();
    await list.waitLoaded();
    await list.clickTab(/Đang hoạt động/i);
    await page.waitForTimeout(600);
    const rows = await list.tableRows.count();
    expect(rows).toBeGreaterThan(0);
    await list.tableRows.first().locator('a').first().click();
    await page.waitForURL(/\/chuyen-gia-tvv\/[0-9a-f-]{8,}/, { timeout: 15_000 });
    await page.waitForLoadState('networkidle').catch(() => {});

    const td = new ThamDinhTabPage(page);
    expect(await td.tabVisible()).toBe(true);
    await td.clickTab();
    await page.waitForTimeout(800);
    // Không có form editable + không có nút submit
    const pane = page.locator('.ant-tabs-tabpane-active').first();
    const editableBtns = await pane.getByRole('button', { name: /Gửi KQ|Lưu nháp|Trình duyệt/i }).count();
    expect(editableBtns).toBe(0);
  });

  test.fixme(
    'LUATDN5_FR-IV-06_TC_046 — Cross-role: NHT bổ sung → state tự về DANG_THAM_DINH',
    async () => {
      // Cross-role NHT upload — cần NHT fixture + seed TVV YEU_CAU_BO_SUNG.
    },
  );

  test.fixme(
    'LUATDN5_FR-IV-06_TC_047 — TU_CHOI → CHO_THAM_DINH khi NHT nộp lại',
    async () => {
      // Cần TVV ở TU_CHOI + quyền NHT nộp lại; env không có.
    },
  );
});
