/**
 * FR-IV-12 — M4 Guard Vô hiệu hóa (TC_020..TC_024)
 *
 * Cần seed VU_VIEC + HOI_DAP ở trạng thái "Đang xử lý" gán cho TVV. Hiện env không cung cấp.
 * Tất cả test gắn test.fixme() với lý do unblock cụ thể.
 */
import { test } from '../../../shared/fixtures/auth-fixture';

test.describe('FR-IV-12 M4 — Guard VV/HĐ khi vô hiệu hóa', () => {
  test.fixme('TC_020 — VO_HIEU_HOA khi TVV có 1 VU_VIEC "Đang xử lý" → ERR-TT-02', async () => {
    // BLOCK: cần API seed 1 VU_VIEC status=DANG_XU_LY gán cho TVV target. Không có endpoint admin.
  });
  test.fixme('TC_021 — VO_HIEU_HOA khi có 5 VV đang xử lý → message đúng N=5', async () => {
    // BLOCK: seed 5 VV. Chờ DB access.
  });
  test.fixme('TC_022 — VO_HIEU_HOA pass khi tất cả VV đã Hoàn thành', async () => {
    // BLOCK: cần TVV với full history VV = HOAN_THANH.
  });
  test.fixme('TC_023 — Guard HOI_DAP chưa trả lời (ERR-TVV-VH-01)', async () => {
    // BLOCK: cần seed HOI_DAP liên kết TVV + trạng thái CHO_TRA_LOI.
  });
  test.fixme('TC_024 — Guard có cả VV và HĐ → message tổng hợp', async () => {
    // BLOCK: seed tổng hợp.
  });
});
