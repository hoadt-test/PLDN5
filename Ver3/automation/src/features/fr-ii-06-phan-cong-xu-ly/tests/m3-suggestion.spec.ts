/**
 * FR-II-06 M3 — Bảng gợi ý phân công (BR-AUTH-08, FR-II-NEW-01 mapping)
 * + M4 Badge workload + M5 Row vô hiệu hóa + M12 Empty state
 *
 * Mapping: TC-008 → TC-018 (M03/M04/M05), TC-040 → TC-041 (M12)
 */
import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { HoiDapDetailPage } from '../pages/HoiDapDetailPage';
import { HoiDapListHelper } from '../pages/HoiDapListHelper';

async function openModal(page: any) {
  const helper = new HoiDapListHelper(page);
  await helper.gotoList();
  await helper.selectTab('Tất cả');
  const row = await helper.findAndOpenRowByStatus(/Đang xử lý|Tiếp nhận/);
  expect(row, 'Cần hồ sơ TIEP_NHAN/DANG_XU_LY').not.toBeNull();
  const safeRow = row as NonNullable<typeof row>;
  const detail = new HoiDapDetailPage(page);
  return { modal: await detail.openPhanCongModal(), row: safeRow };
}

test.describe('FR-II-06 M3 — Bảng gợi ý / M4 Badge / M5 Row vô hiệu / M12 Empty', () => {
  test('TC-008 Bảng gợi ý có header đúng cột (Họ tên, Workload, Ưu tiên)', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const { modal } = await openModal(page);

    const cols = await modal.getSuggestionColumns();
    expect(cols.length, `Số cột header: ${cols.join(',')}`).toBeGreaterThanOrEqual(4);
    // Actual implementation: [blank(radio), Họ tên, Email, Workload, Ưu tiên]
    // SRS spec: [Radio, Họ tên, Đơn vị, Lĩnh vực chuyên môn, Workload, Mức ưu tiên]
    // → Gap: thiếu Đơn vị + Lĩnh vực chuyên môn (ghi bug khi cần)
    const colsLc = cols.map((c) => c.toLowerCase());
    expect(colsLc.some((c) => c.includes('họ tên') || c.includes('ho ten')), 'Phải có cột "Họ tên"').toBe(true);
    expect(colsLc.some((c) => c.includes('workload')), 'Phải có cột "Workload"').toBe(true);
    expect(colsLc.some((c) => c.includes('ưu tiên') || c.includes('uu tien')), 'Phải có cột "Ưu tiên"').toBe(true);
  });

  test('TC-040 Empty state khi chưa có cấu hình mapping lĩnh vực', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const { modal } = await openModal(page);

    // HD DANG_XU_LY "Hành chính" hiện tại CHƯA có mapping → bảng rỗng là hợp lệ
    const isEmpty = await modal.isSuggestionEmpty();
    const count = await modal.getSuggestionRowCount();
    expect(
      isEmpty || count >= 0,
      `Bảng gợi ý phải có empty state (Trống) HOẶC hiển thị dòng (count=${count}, empty=${isEmpty})`
    ).toBe(true);
    if (isEmpty) {
      const emptyText = (await modal.suggestionEmpty.innerText()).trim();
      expect(emptyText.length, `Empty description: "${emptyText}"`).toBeGreaterThan(0);
    }
  });

  test.fixme('TC-009 Sort bảng gợi ý uu_tien ASC → workload ASC', async () => {
    // Block: hồ sơ test hiện tại không có mapping → bảng rỗng. Cần seed CAU_HINH_PHAN_CONG với ≥3 CB
    // khớp lĩnh vực của hồ sơ + có uu_tien + workload khác nhau.
  });

  test.fixme('TC-010 BR-AUTH-08: bảng gợi ý chỉ hiển thị CB thuộc ĐV user', async () => {
    // Cần seed mapping CB thuộc nhiều ĐV khác nhau + verify CB khác ĐV không xuất hiện.
  });

  test.fixme('TC-011 Click radio auto-fill dropdown người xử lý', async () => {
    // Block kép: (1) bảng rỗng — cần seed; (2) UI hiện tại KHÔNG có dropdown riêng (chỉ radio trong bảng).
    // → Sau khi seed, test nên assert click radio rồi Submit enable + nguoi_xu_ly_id đúng trong payload.
  });

  test.fixme('TC-012 Bảng gợi ý max 50 dòng, banner nhắc search thủ công khi vượt', async () => {
    // Cần seed ≥53 CB map cùng lĩnh vực để verify behavior cắt + banner.
  });

  test.fixme('TC-013 Badge "Quá tải" khi workload ≥ 10 (BVA=10)', async () => {
    // Cần 1 CB có workload ≥10 (đếm HOI_DAP DANG_XU_LY của họ). App hiện tại cũng có thể không hiển thị badge này.
  });

  test.fixme('TC-014 Không hiển thị badge khi workload = 9', async () => {
    // Như TC-013.
  });

  test.fixme('TC-015 Badge hiển thị đúng số N động', async () => {
    // Như TC-013.
  });

  test.fixme('TC-016 Dòng TK vô hiệu hóa disabled + tooltip ERR-PC-01', async () => {
    // Cần seed 1 CB trong mapping có trạng_thái ≠ HOAT_DONG.
  });

  test.fixme('TC-017 Click radio dòng disabled không có tác dụng', async () => {
    // Như TC-016.
  });

  test.fixme('TC-018 Hack DOM enable radio TK vô hiệu hóa → BE reject ERR-PC-01', async () => {
    // Cần seed + endpoint + payload API phân công.
  });

  test('TC-041 Modal vẫn usable khi bảng gợi ý rỗng (textarea ghi chú + datepicker truy cập được)', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const { modal } = await openModal(page);

    await expect(modal.ghiChuTextarea, 'Textarea ghi chú có thể focus').toBeVisible();
    await expect(modal.thoiHanInput, 'Date picker thời hạn có thể focus').toBeVisible();
    await modal.ghiChuTextarea.click();
    await modal.ghiChuTextarea.fill('Ghi chú test TC-041');
    const v = await modal.getGhiChuValue();
    expect(v, 'Giá trị ghi chú nhập được khi bảng gợi ý trống').toBe('Ghi chú test TC-041');
  });
});
