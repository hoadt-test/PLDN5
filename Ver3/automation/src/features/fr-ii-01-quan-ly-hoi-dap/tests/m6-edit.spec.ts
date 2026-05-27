import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { HoiDapListPage } from '../pages/HoiDapListPage';
import { HoiDapFormDrawer } from '../pages/HoiDapFormDrawer';
import { uniqText } from '../../../shared/utils/data-generator';

const VALID_LINH_VUC = 'Hành chính';
const VALID_KENH = 'Trực tiếp' as const;

async function createNewRecord(page: import('@playwright/test').Page, list: HoiDapListPage): Promise<string> {
  await list.navigateViaMenu();
  await list.selectTab('Tất cả');
  await list.clickAddNew();
  const drawer = new HoiDapFormDrawer(page);
  await drawer.waitForOpen();
  const noiDung = uniqText('M6_SEED');
  await drawer.fill({ noiDung, linhVuc: VALID_LINH_VUC, kenhTiepNhan: VALID_KENH });
  await drawer.clickSave();
  await drawer.waitForClosed();
  await list.typeKeyword(noiDung);
  await list.clickSearch();
  return noiDung;
}

test.describe('FR-II-01 M6 — Chỉnh sửa', () => {
  test('TC-041 Sửa thành công bản ghi MOI (vừa tạo)', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new HoiDapListPage(page);
    const seedNoiDung = await createNewRecord(page, list);

    const rows = await list.getRowsData();
    expect(rows.length, 'Phải có bản ghi vừa tạo để sửa').toBeGreaterThan(0);
    const target = rows[0];

    await list.clickEditOnRow(target.maHd);
    const drawer = new HoiDapFormDrawer(page);
    await drawer.waitForOpen();
    await expect(drawer.drawerTitle, 'Drawer title phải là "Chỉnh sửa" hoặc "Cập nhật"').toContainText(/Chỉnh sửa|Cập nhật|Sửa/i);

    const updatedNoiDung = seedNoiDung + '_UPDATED';
    await drawer.noiDungTextarea.fill(updatedNoiDung);
    await drawer.clickSave();
    await drawer.waitForClosed();

    await list.typeKeyword(updatedNoiDung);
    await list.clickSearch();
    const after = await list.getRowsData();
    expect(
      after.some((r) => r.noiDung.includes(updatedNoiDung) || r.maHd === target.maHd),
      `Phải tìm thấy bản ghi ${target.maHd} với nội dung mới "${updatedNoiDung}"`
    ).toBe(true);
  });

  test('TC-042 Bản ghi DA_DUYET không hiển thị nút "Sửa" trong cột Hành động', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new HoiDapListPage(page);
    await list.navigateViaMenu();
    await list.selectTab('Đã duyệt');
    await list.waitTableReady();

    if (await list.isEmpty()) {
      test.skip(true, 'Tab "Đã duyệt" rỗng — không verify được BR-FLOW-03');
    }
    const rows = await list.getRowsData();
    expect(rows.length, 'Tab Đã duyệt phải có ≥1 bản ghi').toBeGreaterThan(0);

    const sample = rows[0];
    const actions = await list.getActionButtonsForRow(sample.maHd);
    const hasEdit = actions.some((a) => /^\s*(Sửa|Chỉnh sửa|Edit)\s*$/i.test(a));
    const hasDelete = actions.some((a) => /^\s*(X[óo]a|Xoá|Delete)\s*$/i.test(a));
    expect(hasEdit, `Bản ghi ${sample.maHd} (DA_DUYET) KHÔNG được có nút Sửa. Actions: ${JSON.stringify(actions)}`).toBe(false);
    expect(hasDelete, `Bản ghi ${sample.maHd} (DA_DUYET) KHÔNG được có nút Xóa. Actions: ${JSON.stringify(actions)}`).toBe(false);
  });
});
