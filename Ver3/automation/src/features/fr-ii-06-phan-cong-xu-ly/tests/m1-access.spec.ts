/**
 * FR-II-06 M1 — Truy cập Modal & Phân quyền (BR-AUTH-01, BR-AUTH-08)
 * + M13 Exception trạng thái (ERR-PC-02)
 *
 * Mapping: TC-001 → TC-004 (M01), TC-042 → TC-045 (M13)
 */
import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { HoiDapDetailPage } from '../pages/HoiDapDetailPage';
import { HoiDapListHelper } from '../pages/HoiDapListHelper';
import { PhanCongModal } from '../pages/PhanCongModal';

test.describe('FR-II-06 M1 — Truy cập & Phân quyền / M13 Exception trạng thái', () => {
  test('TC-001 Nút Phân công hiện với CB NV có quyền trên hồ sơ DANG_XU_LY', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const helper = new HoiDapListHelper(page);
    await helper.gotoList();
    await helper.selectTab('Tất cả');
    const row = await helper.findAndOpenRowByStatus(/Đang xử lý|Tiếp nhận/);
    expect(row, 'Phải có ít nhất 1 hồ sơ TIEP_NHAN/DANG_XU_LY để test phân công').not.toBeNull();
    const detail = new HoiDapDetailPage(page);
    expect(await detail.isPhanCongButtonPresent(), 'Nút Phân công phải xuất hiện').toBe(true);
    expect(await detail.isPhanCongButtonDisabled(), 'Nút Phân công phải enabled').toBe(false);
  });

  test.fixme('TC-002 Nút Phân công ẩn/disabled với role DN', async () => {
    // Cần tài khoản DN có access vào detail hỏi đáp của chính họ.
    // Hiện test-accounts.csv không có DN có hỏi đáp — cần seed data.
  });

  test('TC-003 Cross-unit: CB NV ĐP không thấy hồ sơ đơn vị khác (UUID lạ → 403/404)', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const fakeUuid = '00000000-0000-0000-0000-000000000000';
    const resp = await page.request.get(`/api/hoi-dap/${fakeUuid}`, { failOnStatusCode: false });
    expect([403, 404]).toContain(resp.status());
  });

  test('TC-004 Mở modal từ SCR-II-02 (click nút Phân công)', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const helper = new HoiDapListHelper(page);
    await helper.gotoList();
    await helper.selectTab('Tất cả');
    const row = await helper.findAndOpenRowByStatus(/Đang xử lý|Tiếp nhận/);
    expect(row, 'Cần hồ sơ để test').not.toBeNull();
    const detail = new HoiDapDetailPage(page);
    const modal = await detail.openPhanCongModal();

    await expect(modal.dialog, 'Modal phải visible sau click').toBeVisible();
    await expect(modal.title, 'Title modal phải hiển thị').toBeVisible();
  });

  test.fixme('TC-042 Trạng thái DA_DUYET → ERR-PC-02 qua API', async () => {
    // Cần hồ sơ DA_DUYET và endpoint phân công public. Endpoint + seed chưa xác định.
  });

  test.fixme('TC-043 Race: hồ sơ bị đổi state giữa lúc modal mở', async () => {
    // Multi-user concurrent — cần 2 browser contexts + QTHT force-update state. Block: không có admin endpoint.
  });

  test.fixme('TC-044 Trạng thái HOAN_THANH → ERR-PC-02', async () => {
    // Như TC-042 — cần seed HOAN_THANH record.
  });

  test.fixme('TC-045 Trạng thái MOI (chưa TIEP_NHAN) → ERR-PC-02', async () => {
    // Actual behavior: với MOI, nút Phân công có thể không hiện ra (cần tiếp nhận trước).
    // Cần xác định endpoint + payload API phân công để test gọi trực tiếp.
  });
});
