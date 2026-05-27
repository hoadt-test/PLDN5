import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { HoiDapListPage } from '../pages/HoiDapListPage';
import { HoiDapFormDrawer } from '../pages/HoiDapFormDrawer';
import { ConfirmModal } from '../pages/ConfirmModal';
import { uniqText } from '../../../shared/utils/data-generator';

const VALID_LINH_VUC = 'Hành chính';
const VALID_KENH = 'Trực tiếp' as const;

async function createNewRecord(page: import('@playwright/test').Page, list: HoiDapListPage): Promise<string> {
  await list.navigateViaMenu();
  await list.selectTab('Tất cả');
  await list.clickAddNew();
  const drawer = new HoiDapFormDrawer(page);
  await drawer.waitForOpen();
  const noiDung = uniqText('M7_SEED');
  await drawer.fill({ noiDung, linhVuc: VALID_LINH_VUC, kenhTiepNhan: VALID_KENH });
  await drawer.clickSave();
  await drawer.waitForClosed();
  await list.typeKeyword(noiDung);
  await list.clickSearch();
  return noiDung;
}

test.describe('FR-II-01 M7 — Xóa mềm', () => {
  test('TC-047 Soft delete bản ghi MOI — confirm dialog → xóa thành công', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new HoiDapListPage(page);
    const seedNoiDung = await createNewRecord(page, list);

    const before = await list.getRowsData();
    expect(before.length, 'Phải có bản ghi vừa tạo để xóa').toBeGreaterThan(0);
    const target = before[0];

    await list.clickDeleteOnRow(target.maHd);
    const confirm = new ConfirmModal(page);
    await confirm.waitForOpen();
    const title = await confirm.getTitleText();
    const content = await confirm.getContentText();
    expect(title + ' ' + content, 'Modal confirm phải có nội dung liên quan xóa').toMatch(/x[óo]a|xoá|x[áa]c nh[ậạ]n/i);
    await confirm.confirm();
    await confirm.waitForClosed();

    // Verify bản ghi không còn xuất hiện sau xóa
    await list.navigateViaMenu();
    await list.selectTab('Tất cả');
    await list.typeKeyword(seedNoiDung);
    await list.clickSearch();
    const after = await list.getRowsData();
    expect(
      after.some((r) => r.maHd === target.maHd),
      `Bản ghi ${target.maHd} phải biến mất khỏi danh sách sau soft delete`
    ).toBe(false);
  });

  test('TC-048 Hủy confirm xóa — bản ghi không bị xóa', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new HoiDapListPage(page);
    const seedNoiDung = await createNewRecord(page, list);

    const before = await list.getRowsData();
    expect(before.length, 'Phải có bản ghi vừa tạo').toBeGreaterThan(0);
    const target = before[0];

    await list.clickDeleteOnRow(target.maHd);
    const confirm = new ConfirmModal(page);
    await confirm.waitForOpen();
    await confirm.cancel();
    await confirm.waitForClosed();

    await list.navigateViaMenu();
    await list.selectTab('Tất cả');
    await list.typeKeyword(seedNoiDung);
    await list.clickSearch();
    const after = await list.getRowsData();
    expect(
      after.some((r) => r.maHd === target.maHd),
      `Hủy xóa thì bản ghi ${target.maHd} phải còn trong danh sách`
    ).toBe(true);
  });

  test('TC-050 Bản ghi DA_DUYET không hiển thị nút Xóa', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new HoiDapListPage(page);
    await list.navigateViaMenu();
    await list.selectTab('Đã duyệt');
    await list.waitTableReady();
    if (await list.isEmpty()) {
      test.skip(true, 'Tab Đã duyệt rỗng');
    }
    const rows = await list.getRowsData();
    const target = rows[0];
    const actions = await list.getActionButtonsForRow(target.maHd);
    const hasDelete = actions.some((a) => /^\s*(X[óo]a|Xoá|Delete)\s*$/i.test(a));
    expect(hasDelete, `Bản ghi ${target.maHd} ở trạng thái DA_DUYET KHÔNG được có nút Xóa. Actions: ${JSON.stringify(actions)}`).toBe(false);
  });

  test('TC-051 Bản ghi CONG_KHAI không hiển thị nút Xóa', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new HoiDapListPage(page);
    await list.navigateViaMenu();
    await list.selectTab('Công khai');
    await list.waitTableReady();
    if (await list.isEmpty()) {
      test.skip(true, 'Tab Công khai rỗng');
    }
    const rows = await list.getRowsData();
    const target = rows[0];
    const actions = await list.getActionButtonsForRow(target.maHd);
    const hasDelete = actions.some((a) => /^\s*(X[óo]a|Xoá|Delete)\s*$/i.test(a));
    expect(hasDelete, `Bản ghi ${target.maHd} ở trạng thái CONG_KHAI KHÔNG được có nút Xóa. Actions: ${JSON.stringify(actions)}`).toBe(false);
  });

  test('TC-052 Bản ghi đã soft delete không xuất hiện trong tab Tất cả', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new HoiDapListPage(page);
    const seedNoiDung = await createNewRecord(page, list);

    const before = await list.getRowsData();
    expect(before.length, 'Phải có seed').toBeGreaterThan(0);
    const target = before[0];

    await list.clickDeleteOnRow(target.maHd);
    const confirm = new ConfirmModal(page);
    await confirm.waitForOpen();
    await confirm.confirm();
    await confirm.waitForClosed();

    // Re-load và search lại
    await list.navigateViaMenu();
    await list.selectTab('Tất cả');
    await list.typeKeyword(target.maHd);
    await list.clickSearch();
    const after = await list.getRowsData();
    expect(
      after.some((r) => r.maHd === target.maHd),
      `Bản ghi ${target.maHd} đã xóa mềm phải biến mất khỏi tab Tất cả (BR-DATA-01)`
    ).toBe(false);
  });
});
