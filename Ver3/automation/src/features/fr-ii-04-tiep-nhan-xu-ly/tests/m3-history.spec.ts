import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { HoiDapListPage } from '../pages/HoiDapListPage';
import { HoiDapDetailPage } from '../pages/HoiDapDetailPage';

async function openFirstDetail(page: any) {
  const list = new HoiDapListPage(page);
  await list.navigateViaMenu();
  await list.selectTab('Tất cả');
  await list.waitTableReady();
  return list.openFirstRecord();
}

test.describe('FR-II-04 M3 — Lịch sử xử lý', () => {
  test('TC-42 Timeline hiển thị đầy đủ thông tin', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const opened = await openFirstDetail(page);
    if (!opened) test.skip(true, 'Không có bản ghi nào để mở chi tiết');
    const detail = new HoiDapDetailPage(page);
    await expect(detail.accordionLichSu.first()).toBeVisible();
    await detail.expandAccordion(detail.accordionLichSu.first());
    const entries = await detail.getTimelineEntries();
    expect(entries.length, 'Timeline phải có ít nhất 1 entry (ít nhất là entry "Tạo mới")').toBeGreaterThanOrEqual(1);
    for (const e of entries) {
      expect(e.text.trim().length, 'Timeline entry không được rỗng').toBeGreaterThan(0);
    }
  });

  test('TC-43 Timeline sắp xếp mới nhất trên cùng', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const opened = await openFirstDetail(page);
    if (!opened) test.skip(true, 'Không có bản ghi');
    const detail = new HoiDapDetailPage(page);
    await detail.expandAccordion(detail.accordionLichSu.first());
    const entries = await detail.getTimelineEntries();
    if (entries.length < 2) test.skip(true, 'Cần ≥2 entry để verify thứ tự');
    const parse = (txt: string): number => {
      const m = txt.match(/(\d{2})\/(\d{2})\/(\d{4})(?:\s+(\d{2}):(\d{2}))?/);
      if (!m) return 0;
      return new Date(+m[3], +m[2] - 1, +m[1], m[4] ? +m[4] : 0, m[5] ? +m[5] : 0).getTime();
    };
    const times = entries.map((e) => parse(e.text)).filter((t) => t > 0);
    if (times.length < 2) test.skip(true, 'Không parse được timestamp');
    for (let i = 1; i < times.length; i++) {
      expect(times[i - 1], `Entry[${i - 1}] không mới hơn Entry[${i}]`).toBeGreaterThanOrEqual(times[i]);
    }
  });

  test('TC-44 Timeline ghi nhận cập nhật thời hạn', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new HoiDapListPage(page);
    await list.navigateViaMenu();
    await list.selectTab('Tất cả');
    await list.waitTableReady();
    const rows = await list.getRowsData();
    const candidates = rows.filter(
      (r) => (r.trangThai === 'Đang xử lý' || r.trangThai === 'Tiếp nhận') && r.detailHref
    );

    let opened: { href: string; maHd: string } | null = null;
    const detail = new HoiDapDetailPage(page);
    for (const c of candidates) {
      const link = page.locator(`a[href="${c.detailHref}"]`).first();
      if (!(await link.count())) continue;
      await link.click();
      await page.waitForLoadState('networkidle');
      if (await detail.isUpdateDeadlineButtonVisible(1500)) {
        opened = { href: c.detailHref!, maHd: c.maHd };
        break;
      }
      await page.goBack();
      await page.waitForLoadState('networkidle');
      await list.waitTableReady();
    }
    if (!opened) test.skip(true, 'Không tìm được bản ghi có quyền Cập nhật thời hạn cho canbo_tw (BUG-003 active?)');

    const modal = await detail.openUpdateDeadlineModal();
    await modal.fillReason('Gia hạn test TC-44');
    await modal.save();
    await modal.waitForClose();
    await detail.expandAccordion(detail.accordionLichSu.first());
    const entries = await detail.getTimelineEntries();
    const texts = entries.map((e) => e.text).join(' ');
    expect(texts, 'Timeline phải có entry liên quan tới "Cập nhật thời hạn"').toMatch(/thời hạn|cập nhật/i);
  });

  test('TC-45 Accordion mặc định thu gọn', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const opened = await openFirstDetail(page);
    if (!opened) test.skip(true, 'Không có bản ghi');
    const detail = new HoiDapDetailPage(page);
    const header = detail.accordionLichSu.first();
    await expect(header).toBeVisible();
    const expandedAttr = await header.getAttribute('aria-expanded');
    const parent = header.locator('xpath=ancestor::div[contains(@class, "ant-collapse-item")][1]');
    const itemClass = (await parent.getAttribute('class')) || '';
    const collapsed = expandedAttr !== 'true' && !itemClass.includes('ant-collapse-item-active');
    expect(collapsed, 'Accordion "Lịch sử xử lý" phải thu gọn theo mặc định').toBe(true);
  });

  test('TC-46 Bản ghi mới — timeline ít entry nhưng không crash', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const opened = await openFirstDetail(page);
    if (!opened) test.skip(true, 'Không có bản ghi');
    const detail = new HoiDapDetailPage(page);
    const jsErrors: string[] = [];
    page.on('pageerror', (err) => jsErrors.push(err.message));
    await detail.expandAccordion(detail.accordionLichSu.first());
    const entries = await detail.getTimelineEntries();
    expect(jsErrors).toEqual([]);
    expect(entries.length, 'Timeline render ≥1 entry').toBeGreaterThanOrEqual(1);
  });
});
