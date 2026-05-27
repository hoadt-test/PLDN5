import { test } from '../../../shared/fixtures/auth-fixture';

/**
 * Recon phụ — tìm TVV có ≥ 1 VV trong lịch sử + ghi response API.
 */
test.describe('Recon FR-IV-10 — Data hunt', () => {
  test.setTimeout(300_000);

  test('Tìm TVV có history + capture API', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const apiLogs: Array<{ url: string; status: number; bodyBytes: number; body?: any }> = [];
    page.on('response', async (resp) => {
      const url = resp.url();
      if (/lich-su|history|vu-viec|phan-cong/i.test(url) && resp.request().method() === 'GET') {
        try {
          const text = await resp.text();
          let body: any = null;
          try { body = JSON.parse(text); } catch {}
          apiLogs.push({ url, status: resp.status(), bodyBytes: text.length, body });
        } catch {}
      }
    });

    // Navigate qua sidebar
    const sidebar = page.locator('.nav-item, aside a, .ant-menu-item').filter({ hasText: /Quản lý chuyên gia \/ tư vấn viên/i }).first();
    await sidebar.click();
    await page.waitForURL(/chuyen-gia-tvv/i, { timeout: 20_000 });
    await page.waitForLoadState('networkidle', { timeout: 15_000 }).catch(() => {});
    await page.waitForTimeout(1500);

    const rows = page.locator('.ant-table-tbody > tr:not(.ant-table-measure-row):not(.ant-table-placeholder)');
    const n = await rows.count();
    console.log(`\n=== Danh sách TVV: ${n} rows (account canbo_tw)`);

    const maxScan = Math.min(n, 10);
    let firstWithHistoryIdx = -1;
    let firstHistoryUuid = '';
    for (let i = 0; i < maxScan; i++) {
      const name = await rows.nth(i).locator('td').nth(3).innerText().catch(() => '');
      const maTvv = await rows.nth(i).locator('td').nth(2).innerText().catch(() => '');
      console.log(`  [${i}] ${maTvv} — ${name}`);
      // click
      const link = rows.nth(i).locator('a').first();
      await link.click();
      await page.waitForURL(/\/chuyen-gia-tvv\/[0-9a-f-]{8,}/, { timeout: 15_000 });
      const uuid = page.url().match(/chuyen-gia-tvv\/([0-9a-f-]{8,})/)?.[1] || '';
      await page.waitForLoadState('networkidle', { timeout: 10_000 }).catch(() => {});
      await page.waitForTimeout(800);

      // Click tab lịch sử
      const tab = page.locator('.ant-tabs-tab').filter({ hasText: /Lịch sử/i }).first();
      await tab.click();
      await page.waitForTimeout(1500);

      // Đọc KPI tổng vụ việc
      const tongVV = await page.evaluate(() => {
        const cards = Array.from(document.querySelectorAll('.ant-card-body')) as HTMLElement[];
        for (const c of cards) {
          if (/Tổng vụ việc/i.test(c.innerText)) {
            const m = c.innerText.match(/(\d+)/);
            return m ? parseInt(m[1], 10) : 0;
          }
        }
        return 0;
      });
      console.log(`     → ${uuid} — Tổng vụ việc = ${tongVV}`);
      if (tongVV > 0 && firstWithHistoryIdx < 0) {
        firstWithHistoryIdx = i;
        firstHistoryUuid = uuid;
        // Screenshot this one
        await page.screenshot({
          path: 'src/features/fr-iv-10-xem-lich-su-ho-tro/_recon/04-tvv-with-history.png',
          fullPage: true,
        });

        // Capture bảng dữ liệu
        const tblData = await page.evaluate(() => {
          const scope = document.querySelector('.ant-tabs-tabpane-active') || document.body;
          const tbl = scope.querySelector('.ant-table') as HTMLElement | null;
          if (!tbl) return null;
          const headers = Array.from(tbl.querySelectorAll('thead th')).map((h) => (h as HTMLElement).innerText.trim());
          const rowsEls = Array.from(tbl.querySelectorAll('tbody tr:not(.ant-table-measure-row):not(.ant-table-placeholder)'));
          const rowsData = rowsEls.slice(0, 5).map((r) => Array.from(r.querySelectorAll('td')).map((c) => (c as HTMLElement).innerText.trim()));
          return { headers, rowCount: rowsEls.length, first5: rowsData };
        });
        console.log('\n=== Bảng có data:', JSON.stringify(tblData, null, 2));

        // Capture pagination
        const pag = await page.evaluate(() => {
          const scope = document.querySelector('.ant-tabs-tabpane-active') || document.body;
          const p = scope.querySelector('.ant-pagination') as HTMLElement | null;
          return p ? p.innerText.trim().replace(/\s+/g, ' ') : null;
        });
        console.log('\n=== Pagination có data:', pag);
      }

      // Quay lại danh sách để scan tiếp
      if (firstWithHistoryIdx >= 0) break;
      await page.goBack();
      await page.waitForLoadState('networkidle', { timeout: 10_000 }).catch(() => {});
      await page.waitForTimeout(800);
    }

    console.log('\n=== API calls liên quan ===');
    apiLogs.slice(0, 30).forEach((l) =>
      console.log(`  [${l.status}] ${l.url} (${l.bodyBytes}B) — first100=${JSON.stringify(l.body).slice(0, 200)}`)
    );

    console.log(`\n=== FOUND history at idx=${firstWithHistoryIdx} uuid=${firstHistoryUuid}`);
  });
});
