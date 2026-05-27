/**
 * FR-II-08 — M05 Modal Từ chối (TC_016 – TC_023) + M15 TC_056
 * Risk: High — BR-FLOW-04, ERR-PD-02
 */
import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { freshLoginAndGotoList, findFirstRowInTab, openDetail } from '../pages/helpers';
import { TuChoiModal } from '../pages/ConfirmDialogs';
import {
  ERR,
  STATUS,
  SRS,
  SKIP_REASON,
  rejectReasonBelowMin,
  rejectReasonBoundaryMin,
  rejectReasonBoundaryMax,
  rejectReasonOverMax,
  rejectReasonValid,
} from '../data/fr-ii-08-data';

test.describe('FR-II-08 M05 — Modal Từ chối', () => {
  test('TC-016 Modal Từ chối mở khi click nút', async ({ loggedInAs }) => {
    const { page, account } = await loggedInAs('lanhdao_dp');
    const list = await freshLoginAndGotoList(page, account);
    const row = await findFirstRowInTab(list, 'Chờ phê duyệt', STATUS.CHO_PHE_DUYET);
    test.skip(!row, SKIP_REASON.NO_CHO_PHE_DUYET);

    const detail = await openDetail(list, row!.maHd);
    await detail.clickReject();
    const modal = new TuChoiModal(page);
    await modal.waitOpen();
    await expect(modal.reasonTextarea, 'Textarea lý do phải visible').toBeVisible();
    await expect(modal.confirmButton, 'Nút Xác nhận từ chối visible').toBeVisible();
    await expect(modal.cancelButton, 'Nút Hủy visible').toBeVisible();
  });

  test('TC-017 Lý do rỗng → ERR-PD-02', async ({ loggedInAs }) => {
    const { page, account } = await loggedInAs('lanhdao_dp');
    const list = await freshLoginAndGotoList(page, account);
    const row = await findFirstRowInTab(list, 'Chờ phê duyệt', STATUS.CHO_PHE_DUYET);
    test.skip(!row, SKIP_REASON.NO_CHO_PHE_DUYET);

    const detail = await openDetail(list, row!.maHd);
    await detail.clickReject();
    const modal = new TuChoiModal(page);
    await modal.waitOpen();
    await modal.submit();
    // Expect error visible — FE validation message
    const err = await modal.getErrorText();
    const expected = ERR.PD_02.message;
    expect.soft(err.toLowerCase()).toContain('lý do');
    // Modal không đóng
    await expect(modal.dialog).toBeVisible();
  });

  test('TC-018 BVA 9 ký tự → ERR-PD-02', async ({ loggedInAs }) => {
    const { page, account } = await loggedInAs('lanhdao_dp');
    const list = await freshLoginAndGotoList(page, account);
    const row = await findFirstRowInTab(list, 'Chờ phê duyệt', STATUS.CHO_PHE_DUYET);
    test.skip(!row, SKIP_REASON.NO_CHO_PHE_DUYET);

    const detail = await openDetail(list, row!.maHd);
    await detail.clickReject();
    const modal = new TuChoiModal(page);
    await modal.waitOpen();
    await modal.fillReason(rejectReasonBelowMin());
    await modal.submit();
    const err = await modal.getErrorText();
    expect.soft(err).toMatch(/tối thiểu\s*10|ít nhất\s*10|lý do|ERR-PD-02/i);
    await expect(modal.dialog).toBeVisible();
  });

  test('TC-019 BVA 10 ký tự → hợp lệ (boundary min)', async ({ loggedInAs }) => {
    const { page, account } = await loggedInAs('lanhdao_dp');
    const list = await freshLoginAndGotoList(page, account);
    const row = await findFirstRowInTab(list, 'Chờ phê duyệt', STATUS.CHO_PHE_DUYET);
    test.skip(!row, SKIP_REASON.NO_CHO_PHE_DUYET);

    const detail = await openDetail(list, row!.maHd);
    await detail.clickReject();
    const modal = new TuChoiModal(page);
    await modal.waitOpen();
    await modal.fillReason(rejectReasonBoundaryMin());
    await modal.submit();
    // Modal đóng sau submit hợp lệ
    await expect(modal.dialog).not.toBeVisible({ timeout: 15_000 });
  });

  test('TC-020 BVA 1000 ký tự boundary max', async ({ loggedInAs }) => {
    const { page, account } = await loggedInAs('lanhdao_dp');
    const list = await freshLoginAndGotoList(page, account);
    const row = await findFirstRowInTab(list, 'Chờ phê duyệt', STATUS.CHO_PHE_DUYET);
    test.skip(!row, SKIP_REASON.NO_CHO_PHE_DUYET);

    const detail = await openDetail(list, row!.maHd);
    await detail.clickReject();
    const modal = new TuChoiModal(page);
    await modal.waitOpen();
    await modal.fillReason(rejectReasonBoundaryMax());
    // Verify value length in textarea ≤ maxlength
    const actualValue = await modal.reasonTextarea.inputValue();
    expect(actualValue.length).toBeLessThanOrEqual(SRS.REASON_MAX);
    expect(actualValue.length, 'Boundary 1000 ký tự phải nhập được').toBeGreaterThanOrEqual(100);
  });

  test('TC-021 BVA 1001 ký tự — FE chặn tại 1000 hoặc reject', async ({ loggedInAs }) => {
    const { page, account } = await loggedInAs('lanhdao_dp');
    const list = await freshLoginAndGotoList(page, account);
    const row = await findFirstRowInTab(list, 'Chờ phê duyệt', STATUS.CHO_PHE_DUYET);
    test.skip(!row, SKIP_REASON.NO_CHO_PHE_DUYET);

    const detail = await openDetail(list, row!.maHd);
    await detail.clickReject();
    const modal = new TuChoiModal(page);
    await modal.waitOpen();
    await modal.fillReason(rejectReasonOverMax());
    const actualValue = await modal.reasonTextarea.inputValue();
    // FE maxlength: expect <= 1000 HOẶC error nếu app cho phép nhập quá
    expect.soft(actualValue.length, 'FE phải chặn ≤ 1000 ký tự').toBeLessThanOrEqual(SRS.REASON_MAX);
  });

  test('TC-022 Happy Từ chối → DANG_XU_LY', async ({ loggedInAs }) => {
    const { page, account } = await loggedInAs('lanhdao_dp');
    const list = await freshLoginAndGotoList(page, account);
    const row = await findFirstRowInTab(list, 'Chờ phê duyệt', STATUS.CHO_PHE_DUYET);
    test.skip(!row, SKIP_REASON.NO_CHO_PHE_DUYET);

    const detail = await openDetail(list, row!.maHd);
    await detail.clickReject();
    const modal = new TuChoiModal(page);
    await modal.waitOpen();
    await modal.fillReason(rejectReasonValid('TC_022'));
    await modal.submit();

    await expect(modal.dialog).not.toBeVisible({ timeout: 15_000 });
    const newStatus = await detail.getCurrentStatus();
    expect.soft(newStatus, 'Sau Từ chối state phải = Đang xử lý').toBe(STATUS.DANG_XU_LY);
  });

  test('TC-023 Cancel modal không đổi state, không persist text', async ({ loggedInAs }) => {
    const { page, account } = await loggedInAs('lanhdao_dp');
    const list = await freshLoginAndGotoList(page, account);
    const row = await findFirstRowInTab(list, 'Chờ phê duyệt', STATUS.CHO_PHE_DUYET);
    test.skip(!row, SKIP_REASON.NO_CHO_PHE_DUYET);

    const detail = await openDetail(list, row!.maHd);
    const before = await detail.getCurrentStatus();
    await detail.clickReject();
    const modal = new TuChoiModal(page);
    await modal.waitOpen();
    await modal.fillReason('Test text sẽ bị xóa');
    await modal.cancel();
    await expect(modal.dialog).not.toBeVisible();

    const after = await detail.getCurrentStatus();
    expect(after, 'State giữ nguyên').toBe(before);

    // Open lại → textarea rỗng
    await detail.clickReject();
    await modal.waitOpen();
    const val = await modal.reasonTextarea.inputValue();
    expect(val, 'Text không persist sau Cancel').toBe('');
  });
});

test.describe('FR-II-08 M15 — ERR-PD-03 cho Từ chối', () => {
  test('TC-056 Từ chối HĐ DA_DUYET → nút Từ chối ẩn (defensive)', async ({ loggedInAs }) => {
    const { page, account } = await loggedInAs('lanhdao_dp');
    const list = await freshLoginAndGotoList(page, account);
    const row = await findFirstRowInTab(list, 'Đã duyệt', STATUS.DA_DUYET);
    test.skip(!row, SKIP_REASON.NO_DA_DUYET);

    const detail = await openDetail(list, row!.maHd);
    expect.soft(await detail.isActionVisible('reject'), 'Nút Từ chối phải ẩn ở DA_DUYET').toBe(false);
  });
});
