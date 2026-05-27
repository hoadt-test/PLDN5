/**
 * FR-II-08 — M04/M15 Phê duyệt đơn + ERR-PD-03 (TC_012 – TC_015, TC_054, TC_055, TC_057)
 * Risk: High — BR-AUTH-05 + SM-HOIDAP
 */
import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { freshLoginAndGotoList, findFirstRowInTab, openDetail } from '../pages/helpers';
import { ConfirmDialog } from '../pages/ConfirmDialogs';
import { ApiMonitor } from '../../../shared/utils/api-monitor';
import { STATUS, SKIP_REASON } from '../data/fr-ii-08-data';

test.describe('FR-II-08 M04 — Phê duyệt đơn', () => {
  test('TC-012 Happy: CB PD cùng cấp phê duyệt HĐ CHO_PHE_DUYET → DA_DUYET', async ({ loggedInAs }) => {
    const { page, account } = await loggedInAs('lanhdao_dp');
    const list = await freshLoginAndGotoList(page, account);
    const row = await findFirstRowInTab(list, 'Chờ phê duyệt', STATUS.CHO_PHE_DUYET);
    test.skip(!row, SKIP_REASON.NO_CHO_PHE_DUYET);

    const detail = await openDetail(list, row!.maHd);
    expect.soft(await detail.isActionVisible('approve'), 'Nút Phê duyệt visible').toBe(true);

    await detail.clickApprove();
    const c12 = new ConfirmDialog(page, /Phê duyệt|phê duyệt/);
    await c12.waitOpen();
    await c12.confirm();

    await expect(detail.approveButton).toHaveCount(0, { timeout: 15_000 });
    const newStatus = await detail.getCurrentStatus();
    expect.soft(newStatus, 'Trạng thái sau PD phải = Đã duyệt').toBe(STATUS.DA_DUYET);
    expect.soft(await detail.isActionVisible('publish'), 'Nút Công khai phải xuất hiện sau PD').toBe(true);
  });

  test('TC-013 C12 Cancel không đổi state', async ({ loggedInAs }) => {
    const { page, account } = await loggedInAs('lanhdao_dp');
    const list = await freshLoginAndGotoList(page, account);
    const row = await findFirstRowInTab(list, 'Chờ phê duyệt', STATUS.CHO_PHE_DUYET);
    test.skip(!row, SKIP_REASON.NO_CHO_PHE_DUYET);

    const detail = await openDetail(list, row!.maHd);
    const before = await detail.getCurrentStatus();

    await detail.clickApprove();
    const c12 = new ConfirmDialog(page, /Phê duyệt|phê duyệt/);
    await c12.waitOpen();
    await c12.cancel();

    const after = await detail.getCurrentStatus();
    expect(after, 'State không đổi sau Cancel').toBe(before);
    expect.soft(await detail.isActionVisible('approve')).toBe(true);
  });

  test('TC-014 Nút Phê duyệt ẩn khi state != CHO_PHE_DUYET', async ({ loggedInAs }) => {
    const { page, account } = await loggedInAs('lanhdao_dp');
    const list = await freshLoginAndGotoList(page, account);
    // Tìm HĐ Đang xử lý hoặc Đã duyệt
    let row = await findFirstRowInTab(list, 'Đang xử lý', STATUS.DANG_XU_LY);
    if (!row) row = await findFirstRowInTab(list, 'Đã duyệt', STATUS.DA_DUYET);
    test.skip(!row, 'Không có HĐ state != CHO_PHE_DUYET để test');

    const detail = await openDetail(list, row!.maHd);
    const approveVisible = await detail.isActionVisible('approve');
    const rejectVisible = await detail.isActionVisible('reject');
    expect.soft(approveVisible, `Nút Phê duyệt phải ẩn khi state=${row!.trangThai}`).toBe(false);
    expect.soft(rejectVisible, `Nút Từ chối phải ẩn khi state=${row!.trangThai}`).toBe(false);
  });

  test('TC-015 Stepper highlight đúng bước sau PD', async ({ loggedInAs }) => {
    const { page, account } = await loggedInAs('lanhdao_dp');
    const list = await freshLoginAndGotoList(page, account);
    // Sau PD → verify stepper active bước "Đã duyệt"
    const row = await findFirstRowInTab(list, 'Đã duyệt', STATUS.DA_DUYET);
    test.skip(!row, SKIP_REASON.NO_DA_DUYET);

    const detail = await openDetail(list, row!.maHd);
    const status = await detail.getCurrentStatus();
    expect(status, 'Badge state phải = Đã duyệt').toBe(STATUS.DA_DUYET);
    // Stepper must contain "Đã duyệt" visible
    const stepperLabel = page.getByText(/Đã duyệt/).first();
    await expect(stepperLabel).toBeVisible();
  });
});

test.describe('FR-II-08 M15 — ERR-PD-03 Trạng thái không hợp lệ', () => {
  test('TC-054 Duyệt HĐ DANG_XU_LY → nút ẩn (defensive) HOẶC ERR-PD-03 nếu bypass', async ({ loggedInAs }) => {
    const { page, account } = await loggedInAs('lanhdao_dp');
    const list = await freshLoginAndGotoList(page, account);
    const row = await findFirstRowInTab(list, 'Đang xử lý', STATUS.DANG_XU_LY);
    test.skip(!row, 'Không có HĐ DANG_XU_LY để test');

    const detail = await openDetail(list, row!.maHd);
    expect.soft(await detail.isActionVisible('approve'), 'Nút Phê duyệt phải ẩn ở DANG_XU_LY').toBe(false);
  });

  test('TC-055 Duyệt HĐ HOAN_THANH → nút ẩn', async ({ loggedInAs }) => {
    const { page, account } = await loggedInAs('lanhdao_dp');
    const list = await freshLoginAndGotoList(page, account);
    const row = await findFirstRowInTab(list, 'Hoàn thành', STATUS.HOAN_THANH);
    test.skip(!row, 'Không có HĐ HOAN_THANH');

    const detail = await openDetail(list, row!.maHd);
    expect.soft(await detail.isActionVisible('approve')).toBe(false);
    expect.soft(await detail.isActionVisible('reject')).toBe(false);
  });

  test('TC-057 Duyệt HĐ MOI → nút ẩn', async ({ loggedInAs }) => {
    const { page, account } = await loggedInAs('lanhdao_dp');
    const list = await freshLoginAndGotoList(page, account);
    const row = await findFirstRowInTab(list, 'Mới', STATUS.MOI);
    test.skip(!row, 'Không có HĐ MOI');

    const detail = await openDetail(list, row!.maHd);
    expect.soft(await detail.isActionVisible('approve')).toBe(false);
  });
});
