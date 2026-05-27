import { test, expect } from '../../../shared/fixtures/auth-fixture';

const UPDATE_BLOCKER = [
  'TC cần seed mức SLA ban đầu + seed deadline mới + chạy job 2 lần + query AUDIT_LOG.',
  'Không có UI admin nào expose được cả 3 thao tác này → ngoài tầm Playwright.',
].join(' ');

test.describe('FR-II-CROSS-01 — M5 Status Update', () => {
  test.fixme('M5_001 — Chuyển mức nặng hơn → UPDATE + AUDIT_LOG', async () => {
    // REQ-06. ' + UPDATE_BLOCKER
  });

  test.fixme('M5_002 — Chuyển mức ngược → KHÔNG UPDATE (giữ QUA_HAN dù % mới = 40%)', async () => {
    // REQ-06. ' + UPDATE_BLOCKER
  });

  test.fixme('M5_003 — Mức không đổi giữa 2 lần job → không gửi lặp email/in-app', async () => {
    // REQ-06. ' + UPDATE_BLOCKER
  });
});
