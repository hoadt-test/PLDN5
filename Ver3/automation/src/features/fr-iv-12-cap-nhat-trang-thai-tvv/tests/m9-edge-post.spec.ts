/**
 * FR-IV-12 — Edge / Post (TC_035..TC_040)
 *
 * Các TC cần submit thật hoặc seed data phức tạp → hầu hết fixme với reason rõ ràng.
 */
import { test } from '../../../shared/fixtures/auth-fixture';

test.describe('FR-IV-12 Edge & Post', () => {
  test.fixme('TC_035 — Hiển thị TT mới (badge + timestamp) sau khi submit thành công', async () => {
    // BLOCK: cần submit happy (TC_011). Xem m3-transition.spec.ts TC_011.
  });
  test.fixme('TC_036 — Concurrent update — 2 CB NV cùng submit (ERR-CONCUR-01)', async () => {
    // BLOCK: cần 2 session CB NV cùng đơn vị + submit đồng thời.
  });
  test.fixme('TC_039 — Mất kết nối giữa chừng → rollback', async () => {
    // BLOCK: cần page.route() abort + submit thật. An toàn nhưng cần data seed phụ.
  });
  test.fixme('TC_040 — TVV VO_HIEU_HOA không được phân công VV mới', async () => {
    // BLOCK: TC thuộc cross-FR (FR-II-06 Phân công VV). Cần TVV VO_HIEU_HOA đã seed + flow phân công.
  });
});
