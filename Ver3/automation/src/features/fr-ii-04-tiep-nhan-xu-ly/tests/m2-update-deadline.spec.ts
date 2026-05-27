import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { HoiDapListPage } from '../pages/HoiDapListPage';
import { HoiDapDetailPage } from '../pages/HoiDapDetailPage';
import { todayDdMmYyyy } from '../../../shared/utils/data-generator';

async function openFirstRecordDetail(page: any, tabName: 'Tất cả' | 'Mới' | 'Đang xử lý' | 'Hoàn thành' = 'Tất cả') {
  const list = new HoiDapListPage(page);
  await list.navigateViaMenu();
  await list.selectTab(tabName);
  await list.waitTableReady();
  const opened = await list.openFirstRecord();
  return opened;
}

async function findRecordByStatus(page: any, statusWanted: string) {
  const list = new HoiDapListPage(page);
  await list.navigateViaMenu();
  await list.selectTab('Tất cả');
  await list.waitTableReady();
  const rows = await list.getRowsData();
  const hit = rows.find((r) => r.trangThai === statusWanted);
  if (!hit || !hit.detailHref) return null;
  await page.goto(hit.detailHref);
  await page.waitForLoadState('networkidle');
  return hit;
}

/**
 * Tìm một record DANG_XU_LY / TIEP_NHAN mà user đang login có thể thấy nút "Cập nhật thời hạn".
 * Iterate qua TẤT CẢ bản ghi trạng thái mong muốn, mở từng cái, check button.
 */
async function findRecordWithUpdatePermission(page: any, statusWanted: string): Promise<{ href: string; maHd: string } | null> {
  const list = new HoiDapListPage(page);
  await list.navigateViaMenu();
  await list.selectTab('Tất cả');
  await list.waitTableReady();
  const rows = await list.getRowsData();
  const candidates = rows.filter((r) => r.trangThai === statusWanted && r.detailHref);
  for (const c of candidates) {
    // Click link instead of page.goto — direct goto breaks sessionStorage-based auth and redirects to /login.
    const link = page.locator(`a[href="${c.detailHref}"]`).first();
    if (!(await link.count())) continue;
    await link.click();
    await page.waitForLoadState('networkidle');
    const detail = new HoiDapDetailPage(page);
    if (await detail.isUpdateDeadlineButtonVisible(1500)) {
      return { href: c.detailHref!, maHd: c.maHd };
    }
    await page.goBack();
    await page.waitForLoadState('networkidle');
    await list.waitTableReady();
  }
  return null;
}

test.describe('FR-II-04 M2 — Cập nhật thời hạn', () => {
  test('TC-25 Nút hiển thị khi TIEP_NHAN + CB NV cùng đơn vị', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const hit = await findRecordByStatus(page, 'Tiếp nhận');
    if (!hit) test.skip(true, 'Precondition: cần bản ghi trạng thái Tiếp nhận');
    const detail = new HoiDapDetailPage(page);
    const visible = await detail.isUpdateDeadlineButtonVisible(3000);
    expect(visible, 'Spec: nút "Cập nhật thời hạn" phải hiển thị khi TIEP_NHAN + CB NV cùng đơn vị').toBe(true);
  });

  test('TC-26 Nút hiển thị khi DANG_XU_LY + CB NV cùng đơn vị', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const hit = await findRecordWithUpdatePermission(page, 'Đang xử lý');
    expect(hit, 'Spec: CB NV cùng đơn vị phải có nút "Cập nhật thời hạn" trên ≥1 bản ghi DANG_XU_LY').not.toBeNull();
  });

  test('TC-27 Nút ẨN khi trạng thái không hợp lệ (HOAN_THANH)', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const hit = await findRecordByStatus(page, 'Hoàn thành');
    if (!hit) test.skip(true, 'Precondition: cần bản ghi trạng thái Hoàn thành');
    const detail = new HoiDapDetailPage(page);
    expect(await detail.isUpdateDeadlineButtonVisible(1500)).toBe(false);
  });

  test('TC-28 Nút ẨN khi user là Lãnh đạo (CB Phê duyệt)', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('lanhdao_tw');
    const hit = await findRecordByStatus(page, 'Tiếp nhận');
    if (!hit) test.skip(true, 'Precondition: cần bản ghi TIEP_NHAN');
    const detail = new HoiDapDetailPage(page);
    expect(await detail.isUpdateDeadlineButtonVisible(1500), 'Lãnh đạo TW không được có nút Cập nhật thời hạn').toBe(false);
  });

  test('TC-29 CB NV khác đơn vị không thấy bản ghi / không có quyền', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_bn');
    const list = new HoiDapListPage(page);
    await list.navigateViaMenu();
    await list.selectTab('Tất cả');
    await list.waitTableReady();
    const rows = await list.getRowsData();
    const tbttpRecords = rows.filter((r) => (r.nguoiGui || '').toLowerCase().includes('cục bttp'));
    expect(tbttpRecords.length, 'canbo_bn không được thấy bản ghi TW/Cục BTTP').toBe(0);
  });

  test('TC-30 Modal mở đúng với các UI components', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const hit = await findRecordWithUpdatePermission(page, 'Tiếp nhận')
      ?? await findRecordWithUpdatePermission(page, 'Đang xử lý');
    if (!hit) test.skip(true, 'Không tìm được bản ghi TIEP_NHAN/DANG_XU_LY có quyền Cập nhật thời hạn cho canbo_tinh');
    const detail = new HoiDapDetailPage(page);
    const modal = await detail.openUpdateDeadlineModal();
    expect(await modal.isOpen()).toBe(true);
    await expect(modal.dateInput).toBeVisible();
    await expect(modal.reasonTextarea).toBeVisible();
    await expect(modal.saveButton).toBeVisible();
    await expect(modal.cancelButton).toBeVisible();
    await expect(modal.closeIcon).toBeVisible();
  });

  test('TC-31 Hủy modal — không thay đổi dữ liệu', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const hit = await findRecordWithUpdatePermission(page, 'Tiếp nhận')
      ?? await findRecordWithUpdatePermission(page, 'Đang xử lý');
    if (!hit) test.skip(true, 'Không tìm được bản ghi phù hợp');
    const detail = new HoiDapDetailPage(page);
    const modal = await detail.openUpdateDeadlineModal();
    await modal.fillDate(todayDdMmYyyy(10));
    await modal.fillReason('Test cancel');
    await modal.cancel();
    await modal.waitForClose();
    expect(await modal.isOpen()).toBe(false);
  });

  test('TC-32 Cập nhật thành công — Happy Path', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const hit = await findRecordWithUpdatePermission(page, 'Đang xử lý')
      ?? await findRecordWithUpdatePermission(page, 'Tiếp nhận');
    if (!hit) test.skip(true, 'Không tìm được bản ghi DANG_XU_LY/TIEP_NHAN có quyền');
    const detail = new HoiDapDetailPage(page);
    const modal = await detail.openUpdateDeadlineModal();
    await modal.fillDate(todayDdMmYyyy(15));
    await modal.fillReason('Gia hạn do cần thêm thời gian tham vấn chuyên gia');
    await modal.save();
    await modal.waitForClose();
    const toasts = await detail.getToastTexts();
    expect(toasts.some((t) => /thành công|cập nhật/i.test(t)), 'Toast thành công phải hiển thị').toBe(true);
  });

  test('TC-33 Validation — Lý do rỗng → chặn', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const hit = await findRecordWithUpdatePermission(page, 'Đang xử lý')
      ?? await findRecordWithUpdatePermission(page, 'Tiếp nhận');
    if (!hit) test.skip(true, 'Không tìm được bản ghi phù hợp');
    const detail = new HoiDapDetailPage(page);
    const modal = await detail.openUpdateDeadlineModal();
    await modal.fillDate(todayDdMmYyyy(5));
    await modal.fillReason('');
    await modal.save();
    expect(await modal.isOpen(), 'Modal vẫn mở khi lý do rỗng').toBe(true);
    await expect(modal.validationErrors.first()).toBeVisible({ timeout: 5000 });
  });

  test('TC-34 Lý do chỉ 1 ký tự → cho phép', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const hit = await findRecordWithUpdatePermission(page, 'Đang xử lý')
      ?? await findRecordWithUpdatePermission(page, 'Tiếp nhận');
    if (!hit) test.skip(true, 'Không tìm được bản ghi phù hợp');
    const detail = new HoiDapDetailPage(page);
    const modal = await detail.openUpdateDeadlineModal();
    await modal.fillDate(todayDdMmYyyy(20));
    await modal.fillReason('x');
    await modal.save();
    await modal.waitForClose();
    expect(await modal.isOpen()).toBe(false);
  });

  test('TC-35 Thời hạn mới = ngày quá khứ → cho phép', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const hit = await findRecordWithUpdatePermission(page, 'Đang xử lý')
      ?? await findRecordWithUpdatePermission(page, 'Tiếp nhận');
    if (!hit) test.skip(true, 'Không tìm được bản ghi phù hợp');
    const detail = new HoiDapDetailPage(page);
    const modal = await detail.openUpdateDeadlineModal();
    await modal.fillDate('01/01/2026');
    await modal.fillReason('Điều chỉnh theo thực tế');
    await modal.save();
    await modal.waitForClose();
    expect(await modal.isOpen()).toBe(false);
  });

  test('TC-36 Cập nhật ghi đúng field thời hạn, không đổi SLA', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const hit = await findRecordWithUpdatePermission(page, 'Đang xử lý')
      ?? await findRecordWithUpdatePermission(page, 'Tiếp nhận');
    if (!hit) test.skip(true, 'Không tìm được bản ghi phù hợp');
    const detail = new HoiDapDetailPage(page);
    const slaBefore = await detail.getSlaBadgeText();
    const modal = await detail.openUpdateDeadlineModal();
    const newDate = todayDdMmYyyy(20);
    await modal.fillDate(newDate);
    await modal.fillReason('Gia hạn xử lý');
    await modal.save();
    await modal.waitForClose();
    await page.waitForTimeout(800);
    const slaAfter = await detail.getSlaBadgeText();
    expect(slaAfter, `SLA thay đổi (before="${slaBefore}", after="${slaAfter}") — chỉ thời hạn mới được thay`).toBe(slaBefore);
  });

  test('TC-37 SLA badge cập nhật realtime sau thay đổi thời hạn', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const hit = await findRecordWithUpdatePermission(page, 'Đang xử lý')
      ?? await findRecordWithUpdatePermission(page, 'Tiếp nhận');
    if (!hit) test.skip(true, 'Không tìm được bản ghi phù hợp');
    const detail = new HoiDapDetailPage(page);
    const badgeBefore = await detail.getSlaBadgeText();
    const modal = await detail.openUpdateDeadlineModal();
    await modal.fillDate(todayDdMmYyyy(10));
    await modal.fillReason('Gia hạn do phức tạp');
    await modal.save();
    await modal.waitForClose();
    await page.waitForTimeout(1500);
    const badgeAfter = await detail.getSlaBadgeText();
    expect(badgeAfter, 'Badge phải refresh sau update').not.toBe(badgeBefore);
  });

  test('TC-38 Audit log ghi đúng entry cập nhật thời hạn', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const hit = await findRecordWithUpdatePermission(page, 'Đang xử lý')
      ?? await findRecordWithUpdatePermission(page, 'Tiếp nhận');
    if (!hit) test.skip(true, 'Không tìm được bản ghi phù hợp');
    const detail = new HoiDapDetailPage(page);
    const modal = await detail.openUpdateDeadlineModal();
    await modal.fillDate(todayDdMmYyyy(15));
    await modal.fillReason('Gia hạn do phức tạp');
    await modal.save();
    await modal.waitForClose();
    await detail.expandAccordion(detail.accordionLichSu.first());
    const entries = await detail.getTimelineEntries();
    const joined = entries.map((e) => e.text).join(' ');
    expect(joined, 'Timeline phải có entry "Cập nhật thời hạn"').toMatch(/cập nhật thời hạn|thời hạn/i);
  });

  test('TC-39 Thông báo gửi cho người phân công', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const hit = await findRecordByStatus(page, 'Đang xử lý');
    if (!hit) test.skip(true, 'Precondition: cần bản ghi DANG_XU_LY có phân công');
    test.skip(true, 'Phụ thuộc nhiều bên: cần check cả TVV in-app notification + MailHog. Sẽ cover trong manual test');
  });

  test('TC-40 Không gửi thông báo khi chưa phân công', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const hit = await findRecordByStatus(page, 'Tiếp nhận');
    if (!hit) test.skip(true, 'Precondition: cần bản ghi TIEP_NHAN chưa phân công');
    test.skip(true, 'Phụ thuộc MailHog + logic phân công — test manual');
  });

  test('TC-41 Optimistic Locking — 2 CB cập nhật đồng thời', async ({ loggedInAs }) => {
    const sessionA = await loggedInAs('canbo_tw');
    const target = await findRecordWithUpdatePermission(sessionA.page, 'Đang xử lý')
      ?? await findRecordWithUpdatePermission(sessionA.page, 'Tiếp nhận');
    if (!target) test.skip(true, 'Precondition: cần bản ghi có quyền Cập nhật thời hạn');

    const sessionB = await loggedInAs('canbo_tw');
    await sessionB.page.goto(target!.href);
    await sessionB.page.waitForLoadState('networkidle');

    const detailA = new HoiDapDetailPage(sessionA.page);
    const detailB = new HoiDapDetailPage(sessionB.page);
    const btnVisibleB = await detailB.isUpdateDeadlineButtonVisible(3000);
    if (!btnVisibleB) test.skip(true, 'Session B không hiển thị nút');

    const modalA = await detailA.openUpdateDeadlineModal();
    const modalB = await detailB.openUpdateDeadlineModal();

    await modalA.fillDate(todayDdMmYyyy(10));
    await modalA.fillReason('TC-41 session A gia hạn');
    await modalA.save();
    await modalA.waitForClose();

    await modalB.fillDate(todayDdMmYyyy(20));
    await modalB.fillReason('TC-41 session B gia hạn');
    await modalB.save();

    await sessionB.page.waitForTimeout(2500);

    const modalStillOpen = await modalB.isOpen();
    const toastTexts = await detailB.getToastTexts().catch(() => [] as string[]);
    const toastJoined = toastTexts.join(' | ').toLowerCase();
    const hasConflictSignal =
      modalStillOpen ||
      /conflict|đồng thời|phiên bản|đã được cập nhật|outdated|stale|xung đột|409/i.test(toastJoined);

    expect(
      hasConflictSignal,
      `Session B phải nhận signal optimistic-lock conflict. Modal open=${modalStillOpen}, toasts="${toastJoined}"`
    ).toBe(true);
  });
});
