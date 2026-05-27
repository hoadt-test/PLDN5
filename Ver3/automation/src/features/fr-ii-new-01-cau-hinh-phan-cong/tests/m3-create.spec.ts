/**
 * M3 — Thêm mapping (Create)
 * Coverage: M3_001 happy path, M3_002 chọn TVV, M3_004 hủy thao tác
 * Skip: M3_003 loai_yeu_cau=HOI_DAP (không có field trong UI — toàn màn đã filter HOI_DAP mặc định)
 */
import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { CauHinhPhanCongPage } from '../pages/CauHinhPhanCongPage';
import { TC_DATA } from '../data/test-data';

test.describe('FR-II-NEW-01 / M3 — Create mapping', () => {
  test('TC-M3-001: Thêm mapping hợp lệ — happy path', async ({ loggedInAs }) => {
    const { page, account } = await loggedInAs('qtht_tw');
    const cfg = new CauHinhPhanCongPage(page);
    await cfg.goto(account);
    await cfg.deleteMappingIfExists(TC_DATA.M3_001.linhVuc, TC_DATA.M3_001.nguoiXuLy);

    const beforeTotal = await cfg.getPaginationTotal();
    await cfg.addMapping(TC_DATA.M3_001.linhVuc, TC_DATA.M3_001.nguoiXuLy, TC_DATA.M3_001.uuTien);

    await cfg.waitForDrawerClosed();
    await cfg.waitForToast(/thành công|đã thêm|đã tạo/i).catch(() => {}); // toast có thể không có

    const newRow = cfg.rowByLinhVucAndNguoiXuLy(TC_DATA.M3_001.linhVuc, TC_DATA.M3_001.nguoiXuLy);
    await expect(newRow).toBeVisible({ timeout: 5000 });
    const data = await cfg.getRowData(newRow);
    expect(data.linhVuc).toBe(TC_DATA.M3_001.linhVuc);
    expect(data.nguoiXuLy).toBe(TC_DATA.M3_001.nguoiXuLy);
    expect(data.uuTien).toBe(TC_DATA.M3_001.uuTien);
    expect(data.trangThai).toMatch(/kích hoạt/i);

    const afterTotal = await cfg.getPaginationTotal();
    expect(afterTotal).toBe(beforeTotal + 1);

    // Cleanup
    await cfg.deleteMappingIfExists(TC_DATA.M3_001.linhVuc, TC_DATA.M3_001.nguoiXuLy);
  });

  test('TC-M3-002: Thêm mapping với Người xử lý là Tư vấn viên', async ({ loggedInAs }) => {
    const { page, account } = await loggedInAs('qtht_tw');
    const cfg = new CauHinhPhanCongPage(page);
    await cfg.goto(account);
    await cfg.deleteMappingIfExists(TC_DATA.M3_002.linhVuc, TC_DATA.M3_002.nguoiXuLy);

    await cfg.addMapping(TC_DATA.M3_002.linhVuc, TC_DATA.M3_002.nguoiXuLy, TC_DATA.M3_002.uuTien);
    await cfg.waitForDrawerClosed();

    const newRow = cfg.rowByLinhVucAndNguoiXuLy(TC_DATA.M3_002.linhVuc, TC_DATA.M3_002.nguoiXuLy);
    await expect(newRow).toBeVisible({ timeout: 5000 });
    const data = await cfg.getRowData(newRow);
    expect(data.nguoiXuLy).toBe('Trần Văn TVV');
    expect(data.uuTien).toBe('2');

    await cfg.deleteMappingIfExists(TC_DATA.M3_002.linhVuc, TC_DATA.M3_002.nguoiXuLy);
  });

  test('TC-M3-004: Hủy thao tác thêm — không lưu data', async ({ loggedInAs }) => {
    const { page, account } = await loggedInAs('qtht_tw');
    const cfg = new CauHinhPhanCongPage(page);
    await cfg.goto(account);
    await cfg.deleteMappingIfExists(TC_DATA.M3_004.linhVuc, TC_DATA.M3_004.nguoiXuLy);

    const beforeTotal = await cfg.getPaginationTotal();

    await cfg.openAddDrawer();
    await cfg.selectLinhVuc(TC_DATA.M3_004.linhVuc);
    await cfg.selectNguoiXuLy(TC_DATA.M3_004.nguoiXuLy);
    await cfg.setUuTien(TC_DATA.M3_004.uuTien);
    await cfg.cancelDrawer();
    await cfg.waitForDrawerClosed();

    const afterTotal = await cfg.getPaginationTotal();
    expect(afterTotal).toBe(beforeTotal);

    const row = cfg.rowByLinhVucAndNguoiXuLy(TC_DATA.M3_004.linhVuc, TC_DATA.M3_004.nguoiXuLy);
    expect(await row.count()).toBe(0);
  });

  test.fixme('TC-M3-003: loai_yeu_cau = HOI_DAP/VU_VIEC/TU_VAN_CS — UI prototype không có field này trên form', async () => {});
});
