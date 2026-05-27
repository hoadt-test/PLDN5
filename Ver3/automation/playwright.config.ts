import { defineConfig, devices } from '@playwright/test';

/**
 * Playwright config — Multi-FR structure.
 *
 * Mỗi FR là 1 `project`. Thêm FR mới = thêm entry vào mảng `projects` bên dưới.
 *   - `name`: mã FR lowercase (VD: "fr-ii-04")
 *   - `testDir`: src/features/<fr-slug>/tests
 *
 * Chạy:
 *   npx playwright test                          # tất cả FR
 *   npx playwright test --project=fr-ii-04       # 1 FR
 *   npx playwright test --project=fr-ii-04 -g "TC-03"   # 1 TC trong 1 FR
 */
export default defineConfig({
  timeout: 90_000,
  expect: { timeout: 15_000 },
  fullyParallel: false,
  retries: 0,
  workers: 1,
  reporter: [
    ['html', { open: 'never' }],
    ['list'],
    ['json', { outputFile: 'test-results.json' }],
  ],
  use: {
    ...devices['Desktop Chrome'],
    baseURL: process.env.APP_URL || 'http://103.172.236.130:3000',
    viewport: { width: 1920, height: 1080 },
    actionTimeout: 15_000,
    navigationTimeout: 30_000,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    locale: 'vi-VN',
    ignoreHTTPSErrors: true,
  },
  projects: [
    {
      name: 'fr-ii-01',
      testDir: './src/features/fr-ii-01-quan-ly-hoi-dap/tests',
      metadata: {
        frId: 'FR-II-01',
        title: 'Quản lý thông tin hỏi đáp, vướng mắc pháp lý (UC10)',
        module: 'hoi-dap',
        totalTestCases: 42,
      },
    },
    {
      name: 'fr-ii-04',
      testDir: './src/features/fr-ii-04-tiep-nhan-xu-ly/tests',
      metadata: {
        frId: 'FR-II-04',
        title: 'Quản lý thông tin tiếp nhận xử lý (UC13)',
        module: 'hoi-dap',
        totalTestCases: 58,
      },
    },
    {
      name: 'fr-ii-cross-01',
      testDir: './src/features/fr-ii-cross-01-sla-job/tests',
      metadata: {
        frId: 'FR-II-CROSS-01',
        title: 'Cấu hình & Kiểm soát SLA Hỏi đáp (Background Job)',
        module: 'hoi-dap',
        totalTestCases: 38,
      },
    },
    {
      name: 'fr-ii-new-02',
      testDir: './src/features/fr-ii-new-02-mau-phan-hoi/tests',
      metadata: {
        frId: 'FR-II-NEW-02',
        title: 'Quản lý mẫu câu hỏi/phản hồi',
        module: 'hoi-dap / quan-tri',
        totalTestCases: 58,
      },
    },
    {
      name: 'fr-ii-new-01',
      testDir: './src/features/fr-ii-new-01-cau-hinh-phan-cong/tests',
      metadata: {
        frId: 'FR-II-NEW-01',
        title: 'Cấu hình lĩnh vực ↔ phân công xử lý',
        module: 'quan-tri-he-thong',
        totalTestCases: 18,
      },
    },
    {
      name: 'fr-ii-new-02-recon',
      testDir: './src/features/fr-ii-new-02-mau-phan-hoi/_recon',
      metadata: { frId: 'FR-II-NEW-02', title: 'Recon', totalTestCases: 3 },
    },
    {
      name: 'fr-ii-02',
      testDir: './src/features/fr-ii-02-tim-kiem-hoi-dap/tests',
      metadata: {
        frId: 'FR-II-02',
        title: 'Tìm kiếm hỏi đáp tổng hợp (UC11)',
        module: 'hoi-dap',
        totalTestCases: 52,
      },
    },
    {
      name: 'fr-ii-02-verify',
      testDir: './src/features/fr-ii-02-tim-kiem-hoi-dap/_verify',
      metadata: { frId: 'FR-II-02', title: 'Bug verification', totalTestCases: 10 },
    },
    {
      name: 'fr-ii-03',
      testDir: './src/features/fr-ii-03-tiep-nhan/tests',
      metadata: {
        frId: 'FR-II-03',
        title: 'Tiếp nhận xử lý hỏi đáp (UC12)',
        module: 'hoi-dap',
        totalTestCases: 38,
      },
    },
    {
      name: 'fr-ii-03-verify',
      testDir: './src/features/fr-ii-03-tiep-nhan/_verify',
      metadata: { frId: 'FR-II-03', title: 'Bug verification', totalTestCases: 5 },
    },
    {
      name: 'fr-ii-05-recon',
      testDir: './src/features/fr-ii-05-tim-kiem-tiep-nhan/_recon',
      metadata: { frId: 'FR-II-05', title: 'Recon', totalTestCases: 1 },
    },
    {
      name: 'fr-ii-05',
      testDir: './src/features/fr-ii-05-tim-kiem-tiep-nhan/tests',
      metadata: {
        frId: 'FR-II-05',
        title: 'Tìm kiếm hỏi đáp đã tiếp nhận (UC14)',
        module: 'hoi-dap',
        totalTestCases: 56,
      },
    },
    {
      name: 'fr-ii-06-verify',
      testDir: './src/features/fr-ii-06-phan-cong-xu-ly/_verify',
      metadata: { frId: 'FR-II-06', title: 'Verify bugs', totalTestCases: 4 },
    },
    {
      name: 'fr-ii-06',
      testDir: './src/features/fr-ii-06-phan-cong-xu-ly/tests',
      metadata: {
        frId: 'FR-II-06',
        title: 'Phân công xử lý câu hỏi (UC15)',
        module: 'hoi-dap',
        totalTestCases: 58,
      },
    },
    {
      name: 'fr-ii-07',
      testDir: './src/features/fr-ii-07-phan-hoi-cau-hoi/tests',
      metadata: {
        frId: 'FR-II-07',
        title: 'Phản hồi câu hỏi (UC16)',
        module: 'hoi-dap',
        totalTestCases: 62,
      },
    },
    {
      name: 'fr-ii-09-recon',
      testDir: './src/features/fr-ii-09-cau-hoi-da-xu-ly/_recon',
      metadata: { frId: 'FR-II-09', title: 'Recon', totalTestCases: 1 },
    },
    {
      name: 'fr-ii-09',
      testDir: './src/features/fr-ii-09-cau-hoi-da-xu-ly/tests',
      metadata: {
        frId: 'FR-II-09',
        title: 'Quản lý câu hỏi đã xử lý (UC18)',
        module: 'hoi-dap',
        totalTestCases: 62,
      },
    },
    {
      name: 'fr-ii-08',
      testDir: './src/features/fr-ii-08-cong-khai-phan-hoi/tests',
      metadata: {
        frId: 'FR-II-08',
        title: 'Quản lý công khai phản hồi (UC17)',
        module: 'hoi-dap',
        totalTestCases: 68,
      },
    },
    {
      name: 'fr-ii-10',
      testDir: './src/features/fr-ii-10-bao-cao-hoi-dap/tests',
      metadata: {
        frId: 'FR-II-10',
        title: 'Báo cáo thống kê hỏi đáp pháp lý (UC120 / FR-IX-01)',
        module: 'bao-cao',
        totalTestCases: 14,
      },
    },
    {
      name: 'fr-iv-01-recon',
      testDir: './src/features/fr-iv-01-quan-ly-tvv/_recon',
      metadata: { frId: 'FR-IV-01', title: 'Recon TVV', totalTestCases: 1 },
    },
    {
      name: 'fr-iv-01',
      testDir: './src/features/fr-iv-01-quan-ly-tvv/tests',
      metadata: {
        frId: 'FR-IV-01',
        title: 'Quản lý Tư vấn viên / Chuyên gia (UC39)',
        module: 'tu-van-vien',
        totalTestCases: 78,
      },
    },
    {
      name: 'fr-iv-05-recon',
      testDir: './src/features/fr-iv-05-xem-chi-tiet-tvv/_recon',
      metadata: { frId: 'FR-IV-05', title: 'Recon', totalTestCases: 1 },
    },
    {
      name: 'fr-iv-05',
      testDir: './src/features/fr-iv-05-xem-chi-tiet-tvv/tests',
      metadata: {
        frId: 'FR-IV-05',
        title: 'Xem chi tiết Tư vấn viên (UC43) — SCR-IV-03',
        module: 'tu-van-vien',
        totalTestCases: 65,
      },
    },
    {
      name: 'fr-iv-11-recon',
      testDir: './src/features/fr-iv-11-nht-cap-nhat-ho-so/_recon',
      metadata: { frId: 'FR-IV-11', title: 'Recon NHT profile', totalTestCases: 1 },
    },
    {
      name: 'fr-iv-11',
      testDir: './src/features/fr-iv-11-nht-cap-nhat-ho-so/tests',
      metadata: {
        frId: 'FR-IV-11',
        title: 'NHT cập nhật hồ sơ (UC49) — SCR-IV-02',
        module: 'tu-van-vien',
        totalTestCases: 40,
      },
    },
    {
      name: 'fr-iv-02-recon',
      testDir: './src/features/fr-iv-02-tim-kiem-tvv/_recon',
      metadata: { frId: 'FR-IV-02', title: 'Recon Tìm kiếm TVV', totalTestCases: 1 },
    },
    {
      name: 'fr-iv-02',
      testDir: './src/features/fr-iv-02-tim-kiem-tvv/tests',
      metadata: {
        frId: 'FR-IV-02',
        title: 'Tìm kiếm Tư vấn viên (UC40) — SCR-IV-01',
        module: 'tu-van-vien',
        totalTestCases: 70,
      },
    },
    {
      name: 'fr-iv-02-verify',
      testDir: './src/features/fr-iv-02-tim-kiem-tvv/_verify',
      metadata: { frId: 'FR-IV-02', title: 'Bug verification', totalTestCases: 4 },
    },
    {
      name: 'fr-iv-03',
      testDir: './src/features/fr-iv-03-dang-ky-tham-gia-mang-luoi/tests',
      metadata: {
        frId: 'FR-IV-03',
        title: 'Đăng ký tham gia mạng lưới tư vấn viên (UC41)',
        module: 'chuyen-gia-tvv',
        totalTestCases: 44,
      },
    },
    {
      name: 'fr-iv-03-verify',
      testDir: './src/features/fr-iv-03-dang-ky-tham-gia-mang-luoi/_verify',
      metadata: { frId: 'FR-IV-03', title: 'Bug verification (Rule BR)', totalTestCases: 5 },
    },
    {
      name: 'fr-iv-03-unblock',
      testDir: './src/features/fr-iv-03-dang-ky-tham-gia-mang-luoi/_unblock',
      metadata: { frId: 'FR-IV-03', title: 'Unblock skipped TCs (discovery)', totalTestCases: 11 },
    },
    {
      name: 'fr-iv-07-recon',
      testDir: './src/features/fr-iv-07-phe-duyet-tvv/_recon',
      metadata: { frId: 'FR-IV-07', title: 'Recon Phê duyệt TVV', totalTestCases: 4 },
    },
    {
      name: 'fr-iv-07',
      testDir: './src/features/fr-iv-07-phe-duyet-tvv/tests',
      metadata: {
        frId: 'FR-IV-07',
        title: 'Phê duyệt Tư vấn viên (UC45) — SCR-IV-03 action buttons',
        module: 'tu-van-vien',
        totalTestCases: 40,
      },
    },
    {
      name: 'fr-iv-06-recon',
      testDir: './src/features/fr-iv-06-tham-dinh-tvv/_recon',
      metadata: { frId: 'FR-IV-06', title: 'Recon Thẩm định TVV', totalTestCases: 1 },
    },
    {
      name: 'fr-iv-06',
      testDir: './src/features/fr-iv-06-tham-dinh-tvv/tests',
      metadata: {
        frId: 'FR-IV-06',
        title: 'Thẩm định hồ sơ TVV (UC44) — SCR-IV-03 tab Thẩm định',
        module: 'tu-van-vien',
        totalTestCases: 50,
      },
    },
    {
      name: 'fr-iv-12-recon',
      testDir: './src/features/fr-iv-12-cap-nhat-trang-thai-tvv/_recon',
      metadata: { frId: 'FR-IV-12', title: 'Recon modal Cập nhật TT', totalTestCases: 1 },
    },
    {
      name: 'fr-iv-12',
      testDir: './src/features/fr-iv-12-cap-nhat-trang-thai-tvv/tests',
      metadata: {
        frId: 'FR-IV-12',
        title: 'Cập nhật trạng thái TVV (UC50) — SCR-IV-03 modal',
        module: 'tu-van-vien',
        totalTestCases: 40,
      },
    },
    {
      name: 'fr-iv-09-recon',
      testDir: './src/features/fr-iv-09-danh-gia-tvv/_recon',
      metadata: { frId: 'FR-IV-09', title: 'Recon Đánh giá TVV', totalTestCases: 1 },
    },
    {
      name: 'fr-iv-09',
      testDir: './src/features/fr-iv-09-danh-gia-tvv/tests',
      metadata: {
        frId: 'FR-IV-09',
        title: 'Đánh giá Tư vấn viên (UC47) — SCR-IV-03 tab Đánh giá',
        module: 'tu-van-vien',
        totalTestCases: 38,
      },
    },
    {
      name: 'fr-iv-10-recon',
      testDir: './src/features/fr-iv-10-xem-lich-su-ho-tro/_recon',
      metadata: { frId: 'FR-IV-10', title: 'Recon Lịch sử hỗ trợ', totalTestCases: 1 },
    },
    {
      name: 'fr-iv-10',
      testDir: './src/features/fr-iv-10-xem-lich-su-ho-tro/tests',
      metadata: {
        frId: 'FR-IV-10',
        title: 'Xem lịch sử hỗ trợ TVV (UC48) — SCR-IV-03 Tab Lịch sử',
        module: 'tu-van-vien',
        totalTestCases: 52,
      },
    },
    {
      name: 'fr-iv-08-recon',
      testDir: './src/features/fr-iv-08-cong-khai-mang-luoi-tvv/_recon',
      metadata: { frId: 'FR-IV-08', title: 'Recon Công khai MLTV', totalTestCases: 1 },
    },
    {
      name: 'fr-iv-08',
      testDir: './src/features/fr-iv-08-cong-khai-mang-luoi-tvv/tests',
      metadata: {
        frId: 'FR-IV-08',
        title: 'Công khai mạng lưới TVV (UC46) — Cổng PLQG outbound',
        module: 'tu-van-vien',
        totalTestCases: 72,
      },
    },
    {
      name: 'fr-iv-04',
      testDir: './src/features/fr-iv-04-cap-nhat-nang-luc/tests',
      metadata: {
        frId: 'FR-IV-04',
        title: 'Cập nhật năng lực TVV (UC42) — SCR-IV-03 Tab Năng lực',
        module: 'tu-van-vien',
        totalTestCases: 58,
      },
    },
    {
      name: 'fr-iv-cross-01',
      testDir: './src/features/fr-iv-cross-01-aggregate-tvv-rating/tests',
      metadata: {
        frId: 'FR-IV-CROSS-01',
        title: 'Tổng hợp điểm đánh giá TVV (cross-cutting background)',
        module: 'tu-van-vien',
        totalTestCases: 45,
      },
    },
    // Thêm FR mới ở đây — xem scripts/scaffold-fr.sh
  ],
});
