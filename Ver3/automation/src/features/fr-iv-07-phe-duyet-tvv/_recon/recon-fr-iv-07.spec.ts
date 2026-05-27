import { test, expect } from '../../../shared/fixtures/auth-fixture';

/**
 * DOM Recon — diagnostic mode for FR-IV-07.
 * Chỉ navigate, chụp URL + title + phần tử để debug selector.
 */

test.describe('FR-IV-07 Recon (diagnostic)', () => {
  for (const role of ['canbo_tinh', 'lanhdao_dp', 'canbo_tw', 'lanhdao_tw'] as const) {
    test(`RECON — navigate /chuyen-gia-tvv/danh-sach as ${role}`, async ({ loggedInAs }, testInfo) => {
      const { page } = await loggedInAs(role);
      // Click sidebar link để tránh AuthGuard redirect
      const sidebar = page.locator('.nav-item, aside button, aside a').filter({ hasText: /Quản lý chuyên gia \/ tư vấn viên/i }).first();
      if ((await sidebar.count()) > 0) {
        await sidebar.click();
        await page.waitForURL(/\/chuyen-gia-tvv\/danh-sach/, { timeout: 20_000 }).catch(() => {});
      } else {
        await page.goto('/chuyen-gia-tvv/danh-sach', { waitUntil: 'domcontentloaded', timeout: 30_000 });
      }
      await page.waitForLoadState('networkidle', { timeout: 15_000 }).catch(() => {});
      await page.waitForTimeout(2000);

      const url = page.url();
      const title = await page.title();
      const h1 = (await page.locator('h1, h2, .page-title, [class*="title"]').first().innerText().catch(() => '')).slice(0, 200);
      const tableCount = await page.locator('.ant-table, table').count();
      const emptyCount = await page.locator('.ant-empty').count();
      const tabTexts = await page.locator('[role="tab"], .ant-tabs-tab').allInnerTexts();

      // Kiểm tra có bị redirect login không
      const isLogin = /\/login|\/auth/.test(url);

      testInfo.annotations.push({ type: 'url', description: url });
      testInfo.annotations.push({ type: 'title', description: title });
      testInfo.annotations.push({ type: 'h1', description: h1 });
      testInfo.annotations.push({ type: 'tableCount', description: String(tableCount) });
      testInfo.annotations.push({ type: 'emptyCount', description: String(emptyCount) });
      testInfo.annotations.push({ type: 'tabs', description: JSON.stringify(tabTexts.slice(0, 20)) });

      await page.screenshot({ path: testInfo.outputPath(`${role}-list.png`), fullPage: true });

      // In ra console để đọc trong output log
      console.log(`[RECON ${role}] url=${url}`);
      console.log(`[RECON ${role}] title=${title}`);
      console.log(`[RECON ${role}] h1=${h1}`);
      console.log(`[RECON ${role}] tableCount=${tableCount} emptyCount=${emptyCount} isLogin=${isLogin}`);
      console.log(`[RECON ${role}] tabs=${JSON.stringify(tabTexts)}`);

      if (isLogin) return; // login failed, nothing more

      // Thử click tab "Chờ phê duyệt" nếu có
      const choPheDuyetTab = page.locator('[role="tab"], .ant-tabs-tab').filter({ hasText: /Chờ phê duyệt/i }).first();
      if ((await choPheDuyetTab.count()) > 0) {
        await choPheDuyetTab.click().catch(() => {});
        await page.waitForLoadState('networkidle').catch(() => {});
        await page.waitForTimeout(1500);
        const rowCount = await page.locator('.ant-table-tbody > tr:not(.ant-table-measure-row):not(.ant-table-placeholder)').count();
        console.log(`[RECON ${role}] choPheDuyet rowCount=${rowCount}`);
        testInfo.annotations.push({ type: 'choPheDuyet:rowCount', description: String(rowCount) });
        await page.screenshot({ path: testInfo.outputPath(`${role}-cho-phe-duyet.png`), fullPage: true });

        if (rowCount > 0) {
          const firstLink = page.locator('.ant-table-tbody > tr:not(.ant-table-measure-row) a').first();
          if ((await firstLink.count()) > 0) {
            await firstLink.click().catch(() => {});
            await page.waitForURL(/\/chuyen-gia-tvv\/[0-9a-f-]{8,}/, { timeout: 15_000 }).catch(() => {});
            await page.waitForLoadState('networkidle').catch(() => {});
            const detailUrl = page.url();
            const btnPheDuyet = await page.getByRole('button', { name: /^Phê duyệt$/i }).count();
            const btnTuChoi = await page.getByRole('button', { name: /^Từ chối$/i }).count();
            const btnCongKhai = await page.getByRole('button', { name: /Công khai/i }).count();
            const btnSua = await page.getByRole('button', { name: /Sửa hồ sơ/i }).count();
            const btnCapNhatTT = await page.getByRole('button', { name: /Cập nhật trạng thái/i }).count();
            console.log(`[RECON ${role}] detailURL=${detailUrl}`);
            console.log(`[RECON ${role}] btn Phe duyet=${btnPheDuyet} Tu choi=${btnTuChoi} Cong khai=${btnCongKhai} Sua=${btnSua} CapNhatTT=${btnCapNhatTT}`);
            testInfo.annotations.push({ type: 'detail:url', description: detailUrl });
            testInfo.annotations.push({
              type: 'detail:buttons',
              description: `PD=${btnPheDuyet} TC=${btnTuChoi} CK=${btnCongKhai} Sua=${btnSua} TT=${btnCapNhatTT}`,
            });
            await page.screenshot({ path: testInfo.outputPath(`${role}-detail.png`), fullPage: true });
          }
        }
      }

      expect(isLogin, `Role ${role} không bị redirect về login`).toBeFalsy();
    });
  }
});
