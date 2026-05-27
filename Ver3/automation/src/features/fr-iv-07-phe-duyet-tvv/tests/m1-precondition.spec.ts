import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { TuVanVienListPage } from '../../fr-iv-01-quan-ly-tvv/pages/TuVanVienListPage';
import { TuVanVienDetailPage } from '../../fr-iv-01-quan-ly-tvv/pages/TuVanVienDetailPage';

/**
 * FR-IV-07 — Module M1 "Precondition & Header Display"
 * TC_001: Header card TVV ở CHO_PHE_DUYET hiển thị đầy đủ
 * TC_002: Tab "Thẩm định" hiển thị kết quả 4 nhóm tiêu chí (read-only)
 *
 * Nguyên tắc: CB PD (lanhdao_*) cùng cấp truy cập tab "Chờ phê duyệt", lấy TVV đầu tiên.
 * Nếu tab rỗng → fixme (data gap) theo Rule SF.
 */

async function gotoFirstChoPheDuyet(
  page: import('@playwright/test').Page,
): Promise<{ hasRecord: boolean; uuid?: string }> {
  const list = new TuVanVienListPage(page);
  await list.gotoViaSidebar().catch(async () => {
    await list.goto();
  });
  await list.waitLoaded();
  const tab = list.tabs.filter({ hasText: /Chờ phê duyệt/i }).first();
  if ((await tab.count()) === 0) return { hasRecord: false };
  await tab.click();
  await page.waitForLoadState('networkidle').catch(() => {});
  await page.waitForTimeout(800);
  const rowCount = await list.tableRows.count();
  if (rowCount === 0) return { hasRecord: false };
  await list.tableRows.first().locator('a').first().click();
  await page.waitForURL(/\/chuyen-gia-tvv\/[0-9a-f-]{8,}/, { timeout: 15_000 });
  await page.waitForLoadState('networkidle').catch(() => {});
  const m = page.url().match(/\/chuyen-gia-tvv\/([0-9a-f-]{8,})/);
  return { hasRecord: true, uuid: m?.[1] };
}

test.describe('FR-IV-07 M1 — Precondition & Header Display', () => {
  test('TC_001 — Header TVV ở CHO_PHE_DUYET hiển thị đầy đủ (mã, họ tên, badge trạng thái)', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('lanhdao_dp');
    const seed = await gotoFirstChoPheDuyet(page);
    if (!seed.hasRecord) {
      test.fixme(true, 'Data gap: tab "Chờ phê duyệt" cấp ĐP rỗng → cần seed TVV state CHO_PHE_DUYET');
      return;
    }
    const detail = new TuVanVienDetailPage(page);
    await detail.waitLoaded();
    // Rule SF: precondition là assertion + count + content
    await expect(detail.headerCard).toBeVisible();
    const headerText = (await detail.headerCard.innerText()).trim();
    expect(headerText.length).toBeGreaterThan(0);
    expect(headerText).toMatch(/TVV-[A-Z]{2,4}-\d+|TVV-\d+|[0-9a-f]{4,}/i);
    const badgeText = (await detail.headerBadgeTrangThai.allInnerTexts()).join(' ');
    expect(badgeText).toMatch(/Chờ phê duyệt|CHO_PHE_DUYET/i);
  });

  test('TC_002 — Tab "Thẩm định" hiển thị kết quả 4 nhóm tiêu chí (read-only) cho CB PD', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('lanhdao_dp');
    const seed = await gotoFirstChoPheDuyet(page);
    if (!seed.hasRecord) {
      test.fixme(true, 'Data gap: tab "Chờ phê duyệt" cấp ĐP rỗng → cần seed TVV state CHO_PHE_DUYET');
      return;
    }
    const detail = new TuVanVienDetailPage(page);
    await detail.waitLoaded();
    const tabNames = await detail.getTabNames();
    // Rule SF: phải có tab Thẩm định
    expect(tabNames.some((t) => /Thẩm định/i.test(t))).toBeTruthy();
    await detail.clickTab(/Thẩm định/i);
    const body = await page.locator('main, .ant-tabs-tabpane-active').last().innerText();
    // 4 nhóm: Pháp lý / Năng lực / Hiệu quả / Mạng lưới — phải có đủ từ khoá
    const hasPhapLy = /Pháp lý/i.test(body);
    const hasNangLuc = /Năng lực/i.test(body);
    const hasHieuQua = /Hiệu quả|Uy tín/i.test(body);
    const hasMangLuoi = /Mạng lưới/i.test(body);
    expect(hasPhapLy, 'Nhóm 1 Pháp lý hiển thị').toBeTruthy();
    expect(hasNangLuc, 'Nhóm 2 Năng lực hiển thị').toBeTruthy();
    expect(hasHieuQua, 'Nhóm 3 Hiệu quả hiển thị').toBeTruthy();
    expect(hasMangLuoi, 'Nhóm 4 Mạng lưới hiển thị').toBeTruthy();
  });
});
