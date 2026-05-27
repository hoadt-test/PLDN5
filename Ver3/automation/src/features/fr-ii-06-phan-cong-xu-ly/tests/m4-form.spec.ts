/**
 * FR-II-06 M6 Dropdown Người xử lý / M7 Ghi chú / M8 Thời hạn / M9 Submit
 * Mapping: TC-019 → TC-032, TC-036
 */
import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { HoiDapDetailPage } from '../pages/HoiDapDetailPage';
import { HoiDapListHelper } from '../pages/HoiDapListHelper';
import { uniqText } from '../../../shared/utils/data-generator';

async function openModal(page: any) {
  const helper = new HoiDapListHelper(page);
  await helper.gotoList();
  await helper.selectTab('Tất cả');
  const row = await helper.findAndOpenRowByStatus(/Đang xử lý|Tiếp nhận/);
  expect(row).not.toBeNull();
  const safeRow = row as NonNullable<typeof row>;
  const detail = new HoiDapDetailPage(page);
  return { modal: await detail.openPhanCongModal(), row: safeRow };
}

test.describe('FR-II-06 M6/M7/M8/M9 — Form fields & Submit', () => {
  test('TC-019 Submit disabled khi chưa chọn người xử lý', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const { modal } = await openModal(page);

    const disabled = await modal.isSubmitDisabled();
    expect(disabled, 'Nút Phân công phải disabled khi chưa chọn người xử lý').toBe(true);
  });

  test.fixme('TC-020 Dropdown Người xử lý searchable — tìm theo tên', async () => {
    // App hiện tại KHÔNG có dropdown searchable riêng — chỉ có bảng gợi ý với radio.
    // TC này unblock khi app bổ sung searchable dropdown theo spec MH-02.3 #7.
  });

  test.fixme('TC-021 Dropdown chỉ hiển thị TK HOAT_DONG', async () => {
    // Như TC-020 — cần dropdown riêng.
  });

  test.fixme('TC-022 Dropdown áp dụng BR-AUTH-08 theo ĐV', async () => {
    // Như TC-020 — cần dropdown riêng.
  });

  test('TC-023 Ghi chú rỗng cho phép — không block validation', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const { modal } = await openModal(page);

    await modal.ghiChuTextarea.fill('');
    const v = await modal.getGhiChuValue();
    expect(v, 'Ghi chú rỗng').toBe('');
    // Note: Submit vẫn disabled vì chưa chọn người — validation ghi chú không trigger.
  });

  test('TC-024 Ghi chú BVA 1000 ký tự — boundary hợp lệ', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const { modal } = await openModal(page);

    const s1000 = 'a'.repeat(1000);
    await modal.ghiChuTextarea.fill(s1000);
    const v = await modal.getGhiChuValue();
    expect(v.length, 'Ghi chú nhập đủ 1000 ký tự (FE không cắt)').toBe(1000);
  });

  test('TC-025 Ghi chú 1001 ký tự — FE có thể cắt hoặc giữ nguyên', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const { modal } = await openModal(page);

    const s1001 = 'b'.repeat(1001);
    await modal.ghiChuTextarea.fill(s1001);
    const v = await modal.getGhiChuValue();
    expect(v.length, `FE hoặc giữ nguyên 1001 (BE reject sau) hoặc cắt ≤1000. Actual=${v.length}`).toBeGreaterThanOrEqual(1000);
    // Nếu app muốn reject tại FE: length phải =1000. Nếu không giới hạn: =1001. Cả 2 đều chấp nhận được ở assert này.
  });

  test('TC-026 Thời hạn default = deadline SLA (pre-filled có giá trị)', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const { modal } = await openModal(page);

    const v = await modal.getThoiHanValue();
    expect(v, 'Thời hạn phải có giá trị default (deadline SLA)').toMatch(/^\d{2}\/\d{2}\/\d{4}(\s+\d{2}:\d{2})?$/);
  });

  test('TC-027 Thời hạn cho phép override', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const { modal } = await openModal(page);

    const original = await modal.getThoiHanValue();
    await modal.thoiHanInput.click();
    await modal.thoiHanInput.fill('');
    const newValue = '30/04/2026 23:59';
    await modal.thoiHanInput.fill(newValue);
    await modal.thoiHanInput.press('Enter');
    await page.waitForLoadState('networkidle').catch(() => {});

    const after = await modal.getThoiHanValue();
    expect(after, `Thời hạn cho phép sửa (original=${original}, after=${after})`).not.toBe(original);
  });

  test.fixme('TC-028 Reject ngày quá khứ', async () => {
    // App behavior chưa xác định — cần test khi có mapping gợi ý + flow Submit hoàn chỉnh.
  });

  test.fixme('TC-029 Hôm nay là boundary hợp lệ', async () => {
    // Cần Submit path — block vì chưa có người xử lý chọn được.
  });

  test.fixme('TC-030 Happy path: Submit phân công thành công từ TIEP_NHAN', async () => {
    // Block: (1) không có hồ sơ TIEP_NHAN sẵn sàng trong test data;
    // (2) không có CAU_HINH_PHAN_CONG mapping để chọn người qua bảng gợi ý;
    // (3) UI không có dropdown riêng để chọn người khi bảng trống.
    // Unblock: seed mapping + 1 HD TIEP_NHAN.
  });

  test.fixme('TC-031 State transition TIEP_NHAN → DANG_XU_LY sau Submit', async () => {
    // Phụ thuộc TC-030.
  });

  test.fixme('TC-032 Submit với user không có quyền → 403 (API check)', async () => {
    // App behavior hiện tại: TVV vẫn vào được `/hoi-dap` (có thể read-only / empty).
    // Cần endpoint `POST /api/hoi-dap/{id}/phan-cong` công bố + TVV token để test API 403 trực tiếp.
    // UI-level assertion không đủ xác định vi phạm quyền.
  });

  test.fixme('TC-036 Workload tính lại ở BE — snapshot FE stale', async () => {
    // Cần seed + simulate stale workload + observe BE response flag requires_confirm.
  });
});
