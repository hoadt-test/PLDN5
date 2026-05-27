import { test, expect } from '../../../shared/fixtures/auth-fixture';

const SKIP_REASON = [
  'FR-II-CROSS-01 là background job backend.',
  'M1 yêu cầu quan sát log job theo chu kỳ 30 phút trên server trong 12+ giờ',
  '(bao gồm cuối tuần và ngày lễ).',
  'Không có log observability qua UI — cần truy cập trực tiếp server hoặc',
  'log aggregator (Grafana/Loki/CloudWatch) mà Playwright không expose.',
].join(' ');

test.describe('FR-II-CROSS-01 — M1 Job Scheduler', () => {
  test.fixme('M1_001 — Job trigger đúng tần suất 30\' trong giờ LV', async () => {
    // REQ-01. Cần: log access trên server, theo dõi từ 09:00–11:00 T3.
    // Expected: có entries tại 09:00, 09:30, 10:00, 10:30, 11:00.
    // Blocker: ' + SKIP_REASON
  });

  test.fixme('M1_002 — Job KHÔNG chạy ngoài giờ LV', async () => {
    // REQ-01. Cần: log access, theo dõi T6 18:30 → T2 07:30 + ngày lễ 30/04.
    // Expected: không entry nào ngoài giờ LV + không chạy ngày lễ.
    // Blocker: ' + SKIP_REASON
  });
});
