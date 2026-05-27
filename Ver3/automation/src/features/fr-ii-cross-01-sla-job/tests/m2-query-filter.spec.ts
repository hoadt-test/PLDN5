import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { SlaObservationPage } from '../pages/SlaObservationPage';
import { HoiDapCrudPage } from '../pages/HoiDapCrudPage';
import { buildTraceId } from '../data/data-generator';

const SEED_BLOCKER = [
  'TC cần seed DB với ngay_tiep_nhan chính xác đến phút + is_deleted flag + trigger job thủ công',
  '+ query cột muc_canh_bao_sla sau job. Playwright UI không expose admin DB/job-trigger.',
].join(' ');

test.describe('FR-II-CROSS-01 — M2 Data Query & Filter', () => {
  test.fixme('M2_001 — Loại hồ sơ trạng thái MOI', async () => {
    // REQ-02. ' + SEED_BLOCKER
  });

  test.fixme('M2_002 — Loại hồ sơ CHO_PHE_DUYET/DA_DUYET/HOAN_THANH/HUY', async () => {
    // REQ-02. ' + SEED_BLOCKER
  });

  test.fixme('M2_003 — Loại hồ sơ đã soft-deleted', async () => {
    // REQ-02. ' + SEED_BLOCKER
  });

  test.fixme('M2_004 — Xử lý cả 3 trạng thái hợp lệ', async () => {
    // REQ-02. ' + SEED_BLOCKER
  });

  test('M2_UI_CREATE_01 — Tạo HD mới qua UI + verify trạng thái MOI chưa có SLA badge', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const crud = new HoiDapCrudPage(page);
    const listPage = new SlaObservationPage(page);

    const trace = buildTraceId('M2_UI_CREATE_01');
    const tieuDe = `Auto ${trace}`;
    const noiDung = `Auto test tạo HD mới ${trace} — kiểm tra câu hỏi pháp lý doanh nghiệp về hợp đồng thương mại.`;

    await crud.openListViaMenu();
    await crud.createHoiDap({ tieuDe, noiDung });

    await listPage.gotoViaMenu();
    const rows = await listPage.getSlaRows();
    expect(rows.length, 'Sau khi tạo HD mới, danh sách phải có ít nhất 1 bản ghi').toBeGreaterThan(0);

    const created = rows.find((r) => r.tieuDe?.includes(trace));
    expect(created, `Phải tìm thấy HD vừa tạo với trace "${trace}" trong danh sách`).toBeTruthy();
    if (created) {
      expect(created.trangThai.toLowerCase(), `HD mới tạo phải ở trạng thái "Mới"`).toContain('mới');
      const warningLabels = ['sắp hết hạn', 'quá hạn', 'quá hạn nghiêm trọng'];
      for (const w of warningLabels) {
        expect(
          created.slaText.toLowerCase().includes(w),
          `HD mới tạo KHÔNG được có mức cảnh báo "${w}" (thực tế slaText="${created.slaText}")`,
        ).toBe(false);
      }
    }
  });
});
