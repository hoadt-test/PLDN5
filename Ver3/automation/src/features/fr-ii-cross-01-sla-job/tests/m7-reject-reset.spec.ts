import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { HoiDapCrudPage } from '../pages/HoiDapCrudPage';
import { buildTraceId } from '../data/data-generator';

const RESET_BLOCKER = [
  'Bước "CB PD reject" UI-automatable, nhưng assertion "% tính lại + AUDIT_LOG reset"',
  'cần DB query + job trigger kế tiếp. Phần assertion ngoài tầm Playwright.',
].join(' ');

test.describe('FR-II-CROSS-01 — M7 Deadline Recalc on Reject', () => {
  test.fixme('M7_001 — CB PD từ chối → deadline tính lại từ mốc reject (full flow)', async () => {
    // REQ-16. Full E2E: tạo HD → CB NV tiếp nhận + soạn phản hồi + gửi → CB PD reject → chờ job kế tiếp.
    // Blocker: ' + RESET_BLOCKER
  });

  test.fixme('M7_002 — Sau reset, mức SLA giảm → không UPDATE, không gửi notification', async () => {
    // REQ-16. ' + RESET_BLOCKER
  });

  test.fixme('M7_003 — Sau reset, mức SLA không đổi hoặc tăng → update bình thường', async () => {
    // REQ-16. ' + RESET_BLOCKER
  });

  test('M7_UI_TIEP_NHAN_01 — Tạo HD mới + Tiếp nhận → trạng thái chuyển khỏi MOI', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const crud = new HoiDapCrudPage(page);

    const trace = buildTraceId('M7_UI_TIEP_NHAN_01');
    const tieuDe = `Auto ${trace}`;
    const noiDung = `Auto test M7_UI_TIEP_NHAN_01 ${trace} — nội dung câu hỏi cho luồng tiếp nhận.`;

    await crud.openListViaMenu();
    await crud.createHoiDap({ tieuDe, noiDung });

    const href = await crud.openRowByKeyword(trace);
    expect(href, 'Phải mở được chi tiết HD vừa tạo').not.toBeNull();

    await expect(crud.tiepNhanButton, 'Nút Tiếp nhận phải visible cho HD trạng thái MOI').toBeVisible({ timeout: 10_000 });
    await crud.clickTiepNhan();

    const status = await crud.getStatusText();
    expect(
      status.toLowerCase(),
      `Sau khi Tiếp nhận, trạng thái badge phải chuyển khỏi MOI (thực tế: "${status}")`,
    ).not.toContain('mới');
  });
});
