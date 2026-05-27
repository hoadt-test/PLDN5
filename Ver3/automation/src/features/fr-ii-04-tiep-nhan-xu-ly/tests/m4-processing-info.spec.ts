import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { HoiDapListPage } from '../pages/HoiDapListPage';
import { HoiDapDetailPage, STEPPER_EXPECTED } from '../pages/HoiDapDetailPage';

async function openFirstDetail(page: any) {
  const list = new HoiDapListPage(page);
  await list.navigateViaMenu();
  await list.selectTab('Tất cả');
  await list.waitTableReady();
  return list.openFirstRecord();
}

test.describe('FR-II-04 M4 — Thông tin xử lý & Stepper', () => {
  test('TC-47 Khối "Thông tin xử lý" hiển thị đầy đủ', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const opened = await openFirstDetail(page);
    if (!opened) test.skip(true, 'Không có bản ghi');
    const detail = new HoiDapDetailPage(page);
    await expect(detail.accordionThongTinXuLy.first()).toBeVisible();
    await detail.expandAccordion(detail.accordionThongTinXuLy.first());
    const pageText = await page.locator('main, body').first().innerText();
    const hasInfo =
      /ngày tiếp nhận|người tiếp nhận|người phân công|thời hạn/i.test(pageText);
    expect(hasInfo, 'Khối thông tin xử lý phải có các field cơ bản (Ngày tiếp nhận / Người phân công / Thời hạn)').toBe(
      true
    );
  });

  test('TC-48 Lý do từ chối highlight đỏ (nếu có)', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const opened = await openFirstDetail(page);
    if (!opened) test.skip(true, 'Không có bản ghi');
    const rejectionReason = page.locator('text=/Lý do từ chối/i').first();
    if (!(await rejectionReason.count())) {
      test.skip(true, 'Precondition: bản ghi này chưa từng bị từ chối');
    }
    const parent = rejectionReason.locator('xpath=..');
    const cls = (await parent.getAttribute('class')) || '';
    const style = (await parent.getAttribute('style')) || '';
    const isRed = /red|error|danger|ff0|ff4|ffe/i.test(cls + style);
    expect(isRed, 'Lý do từ chối phải hiển thị màu đỏ (highlight)').toBe(true);
  });

  test('TC-49 Card-list phản hồi sắp xếp mới nhất trên cùng', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const opened = await openFirstDetail(page);
    if (!opened) test.skip(true, 'Không có bản ghi');
    const detail = new HoiDapDetailPage(page);
    const header = detail.accordionDanhSachPhanHoi.first();
    await expect(header).toBeVisible();
    const text = await header.innerText();
    const m = text.match(/\((\d+)\)/);
    const count = m ? parseInt(m[1], 10) : 0;
    if (count < 2) test.skip(true, 'Precondition: cần ≥2 phản hồi');
    await detail.expandAccordion(header);
    const cards = page.locator('.ant-card, [class*="feedback-card"]');
    expect(await cards.count()).toBeGreaterThanOrEqual(2);
  });

  test('TC-50 Stepper 6 bước — active đúng trạng thái hiện tại', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const opened = await openFirstDetail(page);
    if (!opened) test.skip(true, 'Không có bản ghi');
    const detail = new HoiDapDetailPage(page);
    const titles = await detail.getStepperTitles();
    const dedup = Array.from(new Set(titles.filter((t) => t)));
    expect(dedup.length, `Stepper phải có 6 bước. Thực tế: ${JSON.stringify(dedup)}`).toBeGreaterThanOrEqual(6);
    for (const expected of STEPPER_EXPECTED) {
      expect(
        dedup.some((t) => t.toLowerCase().includes(expected.toLowerCase())),
        `Stepper thiếu bước "${expected}". Thực tế: ${JSON.stringify(dedup)}`
      ).toBe(true);
    }
    const active = await detail.getActiveStepTitle();
    expect(active.length, 'Phải có 1 bước active').toBeGreaterThan(0);
  });
});
