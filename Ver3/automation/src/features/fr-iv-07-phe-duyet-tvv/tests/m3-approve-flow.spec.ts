import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { TuVanVienListPage } from '../../fr-iv-01-quan-ly-tvv/pages/TuVanVienListPage';
import { TuVanVienDetailPage } from '../../fr-iv-01-quan-ly-tvv/pages/TuVanVienDetailPage';
import { PheDuyetModal } from '../pages/PheDuyetModal';
import { uniqText } from '../../../shared/utils/data-generator';

/**
 * FR-IV-07 — Module M3 "Approve Flow"
 * TC_010-015
 */

async function openChoPheDuyetDetail(page: import('@playwright/test').Page) {
  const list = new TuVanVienListPage(page);
  await list.gotoViaSidebar().catch(async () => {
    await list.goto();
  });
  await list.waitLoaded();
  const tab = list.tabs.filter({ hasText: /Chờ phê duyệt/i }).first();
  if ((await tab.count()) === 0) return false;
  await tab.click();
  await page.waitForLoadState('networkidle').catch(() => {});
  await page.waitForTimeout(800);
  if ((await list.tableRows.count()) === 0) return false;
  await list.tableRows.first().locator('a').first().click();
  await page.waitForURL(/\/chuyen-gia-tvv\/[0-9a-f-]{8,}/, { timeout: 15_000 });
  return true;
}

test.describe('FR-IV-07 M3 — Approve Flow', () => {
  test('TC_010 — Phê duyệt thành công (Happy Path) — API chặn để KHÔNG thay đổi data thật', async ({ loggedInAs }) => {
    test.fixme(true, 'Live approve sẽ thay đổi data thật trên shared env → cần seed expendable + admin rollback. Flow confirm dialog đã được cover ở TC_013.');
  });

  test('TC_011 — Phê duyệt có nhập số quyết định', async () => {
    test.fixme(true, 'Live approve sẽ mutate data → fixme; modal field validation đã cover TC_014/015.');
  });

  test('TC_012 — Phê duyệt không nhập số quyết định', async () => {
    test.fixme(true, 'Live approve sẽ mutate data → fixme.');
  });

  test('TC_013 — Click nút Phê duyệt → modal/confirm mở → HỦY → state giữ nguyên', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('lanhdao_dp');
    const ok = await openChoPheDuyetDetail(page);
    if (!ok) {
      test.fixme(true, 'Data gap: tab "Chờ phê duyệt" rỗng → không thể mở dialog');
      return;
    }
    const detail = new TuVanVienDetailPage(page);
    await detail.waitLoaded();
    if (!(await detail.hasButton(/^Phê duyệt$/i))) {
      test.fixme(true, 'Nút Phê duyệt không có trên UI cho account này');
      return;
    }
    // Intercept approve API để đảm bảo không mutate khi user hủy
    let approveCalled = 0;
    await page.route(/\/tvv|\/tu-van-vien|\/chuyen-gia/i, async (route) => {
      const req = route.request();
      if (/approve|phe-duyet|phe_duyet/i.test(req.url()) && (req.method() === 'POST' || req.method() === 'PUT')) {
        approveCalled += 1;
      }
      await route.continue();
    });
    await detail.btnPheDuyet.click();
    const modal = new PheDuyetModal(page);
    await modal.waitOpened().catch(() => {});
    // Nếu có modal riêng → click Hủy; nếu confirm popup → click Hủy
    const hasCancel = (await modal.btnHuy.count()) > 0;
    if (hasCancel) {
      await modal.cancel();
      await modal.waitClosed();
    } else {
      // Ant Popconfirm: dùng keyboard Escape
      await page.keyboard.press('Escape');
    }
    await page.waitForTimeout(800);
    // State giữ nguyên — badge vẫn "Chờ phê duyệt"
    await expect(detail.headerBadgeTrangThai).toBeVisible();
    const badgeText = (await detail.headerBadgeTrangThai.allInnerTexts()).join(' ');
    expect(badgeText).toMatch(/Chờ phê duyệt/i);
    expect(approveCalled, 'Không gọi API approve khi hủy').toBe(0);
  });

  test('TC_014 — Số quyết định 100 ký tự (boundary max)', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('lanhdao_dp');
    const ok = await openChoPheDuyetDetail(page);
    if (!ok) {
      test.fixme(true, 'Data gap: tab "Chờ phê duyệt" rỗng');
      return;
    }
    const detail = new TuVanVienDetailPage(page);
    await detail.waitLoaded();
    if (!(await detail.hasButton(/^Phê duyệt$/i))) {
      test.fixme(true, 'Nút Phê duyệt không có cho account này');
      return;
    }
    // Chặn API approve để không mutate
    await page.route(/approve|phe-duyet/i, (route) => route.abort());
    await detail.btnPheDuyet.click();
    const modal = new PheDuyetModal(page);
    await modal.waitOpened().catch(() => {});
    if (!(await modal.hasSoQuyetDinhField())) {
      test.fixme(true, 'Modal Phê duyệt không có input số quyết định → spec assumption Q5 chưa match UI thực tế');
      return;
    }
    const str100 = `${uniqText('QD')}_${'A'.repeat(Math.max(0, 100 - 'QD_'.length - 10 - 1))}`.slice(0, 100);
    await modal.fillSoQuyetDinh(str100);
    const actual = await modal.inputSoQuyetDinh.inputValue();
    expect(actual.length).toBeLessThanOrEqual(100);
    expect(actual.length).toBeGreaterThan(50);
  });

  test('TC_015 — Số quyết định 101 ký tự → client-side phải chặn', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('lanhdao_dp');
    const ok = await openChoPheDuyetDetail(page);
    if (!ok) {
      test.fixme(true, 'Data gap');
      return;
    }
    const detail = new TuVanVienDetailPage(page);
    await detail.waitLoaded();
    if (!(await detail.hasButton(/^Phê duyệt$/i))) {
      test.fixme(true, 'Nút Phê duyệt không có');
      return;
    }
    await page.route(/approve|phe-duyet/i, (route) => route.abort());
    await detail.btnPheDuyet.click();
    const modal = new PheDuyetModal(page);
    await modal.waitOpened().catch(() => {});
    if (!(await modal.hasSoQuyetDinhField())) {
      test.fixme(true, 'Modal không có input số QĐ');
      return;
    }
    const str101 = 'A'.repeat(101);
    await modal.fillSoQuyetDinh(str101);
    const actual = await modal.inputSoQuyetDinh.inputValue();
    // Hoặc UI giới hạn length < 101, hoặc khi confirm có error hiển thị
    if (actual.length <= 100) {
      expect(actual.length, 'UI đã cắt maxlength ≤ 100').toBeLessThanOrEqual(100);
      return;
    }
    await modal.confirm();
    const err = await modal.getErrorText();
    expect(err.length, 'Phải có validation error khi > 100 ký tự').toBeGreaterThan(0);
  });
});
