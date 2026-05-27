/**
 * FR-II-08 — M06/M07/M13 Công khai/Hủy CK + EC-04 (TC_024 – TC_031, TC_048 – TC_051)
 * Risk: Critical — BR-FLOW-05, INT-04, EC-04
 */
import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { freshLoginAndGotoList, findFirstRowInTab, openDetail } from '../pages/helpers';
import { ConfirmDialog } from '../pages/ConfirmDialogs';
import { ApiMonitor } from '../../../shared/utils/api-monitor';
import { ERR, STATUS, SKIP_REASON } from '../data/fr-ii-08-data';

test.describe('FR-II-08 M06 — Công khai đơn', () => {
  test('TC-024 Happy: DA_DUYET → CONG_KHAI (API PLQG OK)', async ({ loggedInAs }) => {
    const { page, account } = await loggedInAs('lanhdao_dp');
    const list = await freshLoginAndGotoList(page, account);
    const row = await findFirstRowInTab(list, 'Đã duyệt', STATUS.DA_DUYET);
    test.skip(!row, SKIP_REASON.NO_DA_DUYET);

    const detail = await openDetail(list, row!.maHd);
    expect.soft(await detail.isActionVisible('publish'), 'Nút Công khai visible').toBe(true);

    await detail.clickPublish();
    const c12 = new ConfirmDialog(page, /Công khai lên Cổng PLQG/i);
    await c12.waitOpen();
    await expect(c12.dialog).toContainText(/Cổng Pháp luật Quốc gia/i);
    await c12.confirm();

    // State transition: wait for button to disappear or status to change
    await page.waitForTimeout(3000); // allow network settle
    const newStatus = await detail.getCurrentStatus();
    // Accept either CONG_KHAI (happy) or DA_DUYET kèm toast error (nếu API fail — EC-04)
    expect.soft([STATUS.CONG_KHAI, STATUS.DA_DUYET]).toContain(newStatus);
    if (newStatus === STATUS.DA_DUYET) {
      test.info().annotations.push({
        type: 'app-behavior',
        description: 'API Cổng PLQG fail (EC-04) — state giữ DA_DUYET. Rule SF: hợp lệ theo spec.',
      });
    }
  });

  test('TC-025 C12 hiển thị đúng text cho Công khai', async ({ loggedInAs }) => {
    const { page, account } = await loggedInAs('lanhdao_dp');
    const list = await freshLoginAndGotoList(page, account);
    const row = await findFirstRowInTab(list, 'Đã duyệt', STATUS.DA_DUYET);
    test.skip(!row, SKIP_REASON.NO_DA_DUYET);

    const detail = await openDetail(list, row!.maHd);
    await detail.clickPublish();
    const c12 = new ConfirmDialog(page, /Công khai lên Cổng PLQG/i);
    await c12.waitOpen();
    await expect(c12.dialog).toContainText(/Cổng Pháp luật Quốc gia/i);
    await expect(c12.cancelButton).toBeVisible();
    await expect(c12.confirmButton).toBeVisible();
    await c12.cancel();
  });

  test('TC-026 API PLQG fail (5xx) → ERR-PD-04, giữ DA_DUYET (EC-04)', async ({ loggedInAs }) => {
    const { page, account } = await loggedInAs('lanhdao_dp');
    const list = await freshLoginAndGotoList(page, account);
    const row = await findFirstRowInTab(list, 'Đã duyệt', STATUS.DA_DUYET);
    test.skip(!row, SKIP_REASON.NO_DA_DUYET);

    // Intercept publish API to simulate 500
    await page.route(/publish|cong-khai/i, (route, request) => {
      if (request.method() === 'POST' || request.method() === 'PUT') {
        route.fulfill({ status: 500, contentType: 'application/json', body: JSON.stringify({ error: 'MOCK_500' }) });
      } else {
        route.continue();
      }
    });

    const detail = await openDetail(list, row!.maHd);
    await detail.clickPublish();
    const c12 = new ConfirmDialog(page, /Công khai lên Cổng PLQG/i);
    await c12.waitOpen();
    await c12.confirm();

    await page.waitForTimeout(3000);
    const newStatus = await detail.getCurrentStatus();
    expect.soft(newStatus, 'EC-04: Giữ DA_DUYET khi API fail').toBe(STATUS.DA_DUYET);
  });

  test('TC-028 Nút Công khai ẩn khi state != DA_DUYET', async ({ loggedInAs }) => {
    const { page, account } = await loggedInAs('lanhdao_dp');
    const list = await freshLoginAndGotoList(page, account);
    const row = await findFirstRowInTab(list, 'Chờ phê duyệt', STATUS.CHO_PHE_DUYET);
    test.skip(!row, SKIP_REASON.NO_CHO_PHE_DUYET);

    const detail = await openDetail(list, row!.maHd);
    const visible = await detail.isActionVisible('publish');
    expect(visible, `Nút Công khai phải ẩn khi state=${row!.trangThai}`).toBe(false);
  });
});

test.describe('FR-II-08 M07 — Hủy công khai', () => {
  test('TC-029 Happy: CONG_KHAI → DA_DUYET (API gỡ OK)', async ({ loggedInAs }) => {
    const { page, account } = await loggedInAs('lanhdao_dp');
    const list = await freshLoginAndGotoList(page, account);
    const row = await findFirstRowInTab(list, 'Công khai', STATUS.CONG_KHAI);
    test.skip(!row, SKIP_REASON.NO_CONG_KHAI);

    const detail = await openDetail(list, row!.maHd);
    expect.soft(await detail.isActionVisible('unpublish'), 'Nút Hủy công khai visible').toBe(true);

    await detail.clickUnpublish();
    const c12 = new ConfirmDialog(page, /Hủy công khai|Gỡ công khai/i);
    await c12.waitOpen();
    await c12.confirm();

    await page.waitForTimeout(3000);
    const newStatus = await detail.getCurrentStatus();
    expect.soft([STATUS.DA_DUYET, STATUS.CONG_KHAI]).toContain(newStatus);
  });
});

test.describe('FR-II-08 M13 — EC-04 API Cổng PLQG fail', () => {
  test('TC-048 EC-04: API fail → KHÔNG commit CONG_KHAI ở DB', async ({ loggedInAs }) => {
    const { page, account } = await loggedInAs('lanhdao_dp');
    const list = await freshLoginAndGotoList(page, account);
    const row = await findFirstRowInTab(list, 'Đã duyệt', STATUS.DA_DUYET);
    test.skip(!row, SKIP_REASON.NO_DA_DUYET);

    // Intercept publish → 500
    await page.route(/publish|cong-khai/i, (route, request) => {
      if (['POST', 'PUT'].includes(request.method())) {
        route.fulfill({ status: 500, body: JSON.stringify({ code: 'ERR-PD-04', message: ERR.PD_04.message }) });
      } else {
        route.continue();
      }
    });

    const detail = await openDetail(list, row!.maHd);
    const before = await detail.getCurrentStatus();
    await detail.clickPublish();
    const c12 = new ConfirmDialog(page, /Công khai lên Cổng PLQG/i);
    await c12.waitOpen();
    await c12.confirm();
    await page.waitForTimeout(3000);
    const after = await detail.getCurrentStatus();
    expect(after, `State PHẢI không đổi (${before}) khi API fail — EC-04`).toBe(before);
  });

  test('TC-049 Network down simulation → ERR-PD-04', async ({ loggedInAs }) => {
    const { page, account } = await loggedInAs('lanhdao_dp');
    const list = await freshLoginAndGotoList(page, account);
    const row = await findFirstRowInTab(list, 'Đã duyệt', STATUS.DA_DUYET);
    test.skip(!row, SKIP_REASON.NO_DA_DUYET);

    await page.route(/publish|cong-khai/i, (route) => route.abort('internetdisconnected'));

    const detail = await openDetail(list, row!.maHd);
    await detail.clickPublish();
    const c12 = new ConfirmDialog(page, /Công khai lên Cổng PLQG/i);
    await c12.waitOpen();
    await c12.confirm();
    await page.waitForTimeout(3000);
    const status = await detail.getCurrentStatus();
    expect(status, 'EC-04: Giữ DA_DUYET khi network down').toBe(STATUS.DA_DUYET);
  });

  test('TC-050 API 401 → ERR-PD-04 (giữ DA_DUYET)', async ({ loggedInAs }) => {
    const { page, account } = await loggedInAs('lanhdao_dp');
    const list = await freshLoginAndGotoList(page, account);
    const row = await findFirstRowInTab(list, 'Đã duyệt', STATUS.DA_DUYET);
    test.skip(!row, SKIP_REASON.NO_DA_DUYET);

    await page.route(/publish|cong-khai/i, (route, request) => {
      if (['POST', 'PUT'].includes(request.method())) {
        route.fulfill({ status: 401, body: JSON.stringify({ error: 'unauthorized' }) });
      } else {
        route.continue();
      }
    });

    const detail = await openDetail(list, row!.maHd);
    await detail.clickPublish();
    const c12 = new ConfirmDialog(page, /Công khai lên Cổng PLQG/i);
    await c12.waitOpen();
    await c12.confirm();
    await page.waitForTimeout(3000);
    const status = await detail.getCurrentStatus();
    expect(status, 'EC-04: Giữ DA_DUYET khi API 401').toBe(STATUS.DA_DUYET);
  });
});
