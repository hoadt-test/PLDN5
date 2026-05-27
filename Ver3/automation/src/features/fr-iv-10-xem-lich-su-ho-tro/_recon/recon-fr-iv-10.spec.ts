import { test } from '../../../shared/fixtures/auth-fixture';

/**
 * Recon FR-IV-10 — Tab "Lịch sử hỗ trợ" trên SCR-IV-03.
 * Mục đích: thu locators KPI + bảng + filter + pagination cho tab lịch sử.
 */

test.describe('Recon FR-IV-10', () => {
  test.setTimeout(300_000);

  test('Recon Tab Lịch sử hỗ trợ', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    console.log('\n=== [0] URL sau login ===', page.url());

    // Navigate tới danh sách TVV qua sidebar (direct goto redirect về /login do AuthGuard)
    const sidebar = page
      .locator('.nav-item, aside button, aside a, .ant-menu-item')
      .filter({ hasText: /Quản lý chuyên gia \/ tư vấn viên|Quản lý tư vấn viên|Chuyên gia.*Tư vấn/i })
      .first();
    const sidebarCount = await sidebar.count();
    console.log(`=== [1a] Sidebar link TVV count: ${sidebarCount}`);
    if (sidebarCount > 0) {
      await sidebar.click();
    } else {
      // Expand parent menu first
      const parent = page.locator('.ant-menu-submenu, aside button').filter({ hasText: /Chuyên gia|Tư vấn|Mạng lưới/i }).first();
      if (await parent.count()) {
        await parent.click();
        await page.waitForTimeout(600);
        const sub = page.locator('a, .ant-menu-item').filter({ hasText: /Quản lý|Danh sách/i }).first();
        if (await sub.count()) await sub.click();
      }
    }
    await page.waitForURL(/chuyen-gia-tvv|tu-van-vien/i, { timeout: 20_000 }).catch(() => {});
    await page.waitForLoadState('networkidle', { timeout: 15_000 }).catch(() => {});
    await page.waitForTimeout(1500);
    console.log('=== [1] URL sau navigate sidebar:', page.url());

    // Đếm rows
    const rows = page.locator('.ant-table-tbody > tr:not(.ant-table-measure-row):not(.ant-table-placeholder)');
    const rowCount = await rows.count();
    console.log(`=== [2] Số dòng TVV trong danh sách: ${rowCount}`);

    if (rowCount === 0) {
      console.log('!! Không có TVV nào — thử tab "Đang hoạt động"');
      const tab = page.locator('.ant-tabs-tab').filter({ hasText: /Đang hoạt động/i }).first();
      if (await tab.count()) {
        await tab.click();
        await page.waitForTimeout(1500);
      }
    }

    const finalRowCount = await rows.count();
    console.log(`=== [3] Số dòng sau tab: ${finalRowCount}`);
    if (finalRowCount === 0) {
      console.log('!! Vẫn không có data — abort recon');
      await page.screenshot({ path: 'src/features/fr-iv-10-xem-lich-su-ho-tro/_recon/00-empty.png', fullPage: true });
      return;
    }

    // Click dòng đầu — lấy cả link/anchor trong dòng
    const firstRowLink = rows.nth(0).locator('a').first();
    const linkCount = await firstRowLink.count();
    console.log(`=== [4] Link trong dòng đầu: ${linkCount}`);
    if (linkCount > 0) {
      await firstRowLink.click();
    } else {
      // fallback click row
      await rows.nth(0).click();
    }
    await page.waitForURL(/\/chuyen-gia-tvv\/[0-9a-f-]{8,}/, { timeout: 15_000 }).catch(() => {});
    await page.waitForLoadState('networkidle', { timeout: 15_000 }).catch(() => {});
    await page.waitForTimeout(1500);
    console.log('=== [5] URL chi tiết TVV:', page.url());

    // Screenshot detail tab Hồ sơ (default)
    await page.screenshot({
      path: 'src/features/fr-iv-10-xem-lich-su-ho-tro/_recon/01-detail-default.png',
      fullPage: true,
    });

    // Liệt kê các tab
    const tabs = await page.evaluate(() => {
      const els = Array.from(document.querySelectorAll('.ant-tabs-tab, div[role="tab"]')) as HTMLElement[];
      return els.map((t) => (t.innerText || '').trim().replace(/\s+/g, ' '));
    });
    console.log('\n=== [6] Tabs SCR-IV-03:', JSON.stringify(tabs));

    // Click tab "Lịch sử"
    const lichSuTab = page.locator('.ant-tabs-tab').filter({ hasText: /Lịch sử/i }).first();
    const lichSuExists = await lichSuTab.count();
    console.log(`=== [7] Tab "Lịch sử" tồn tại: ${lichSuExists > 0}`);
    if (!lichSuExists) {
      await page.screenshot({
        path: 'src/features/fr-iv-10-xem-lich-su-ho-tro/_recon/02-no-tab-lichsu.png',
        fullPage: true,
      });
      return;
    }
    await lichSuTab.click();
    await page.waitForLoadState('networkidle', { timeout: 15_000 }).catch(() => {});
    await page.waitForTimeout(2000);

    await page.screenshot({
      path: 'src/features/fr-iv-10-xem-lich-su-ho-tro/_recon/03-tab-lichsu.png',
      fullPage: true,
    });

    // KPI cards
    const kpis = await page.evaluate(() => {
      const scope = document.querySelector('.ant-tabs-tabpane-active, .tab-content') || document.body;
      const cards = Array.from(scope.querySelectorAll('.ant-card, [class*="kpi"], [class*="card"]')) as HTMLElement[];
      return cards
        .map((c) => ({
          cls: c.className.substring(0, 120),
          text: (c.innerText || '').trim().replace(/\s+/g, ' ').slice(0, 180),
        }))
        .filter((x) => x.text.length > 0 && x.text.length < 200)
        .slice(0, 30);
    });
    console.log('\n=== [8] Cards/KPI trong tab Lịch sử ===');
    kpis.forEach((k, i) => console.log(`  ${i + 1}. [${k.cls}] "${k.text}"`));

    // Bảng trong tab lịch sử
    const tableInfo = await page.evaluate(() => {
      const scope = document.querySelector('.ant-tabs-tabpane-active') || document.body;
      const tables = Array.from(scope.querySelectorAll('.ant-table, table')) as HTMLElement[];
      return tables.map((t, idx) => {
        const headers = Array.from(t.querySelectorAll('thead th')).map((h) => (h as HTMLElement).innerText.trim());
        const rowCount = t.querySelectorAll('tbody tr:not(.ant-table-measure-row):not(.ant-table-placeholder)').length;
        const firstRowCells = Array.from(
          t.querySelectorAll('tbody tr:not(.ant-table-measure-row):not(.ant-table-placeholder)')[0]?.querySelectorAll('td') || []
        ).map((c) => (c as HTMLElement).innerText.trim());
        return { idx, headers, rowCount, firstRowCells };
      });
    });
    console.log('\n=== [9] Bảng trong tab Lịch sử ===');
    console.log(JSON.stringify(tableInfo, null, 2));

    // Filter bar (datepicker + select)
    const filters = await page.evaluate(() => {
      const scope = document.querySelector('.ant-tabs-tabpane-active') || document.body;
      const inputs = Array.from(scope.querySelectorAll('input, .ant-select, .ant-picker, label, .ant-form-item-label')) as HTMLElement[];
      return inputs
        .map((e) => ({
          tag: e.tagName,
          cls: e.className.substring(0, 80),
          placeholder: (e as HTMLInputElement).placeholder || '',
          text: (e.innerText || '').trim().slice(0, 80),
        }))
        .filter((x) => x.text.length > 0 || x.placeholder.length > 0)
        .slice(0, 40);
    });
    console.log('\n=== [10] Filter/input trong tab Lịch sử ===');
    filters.forEach((f, i) => console.log(`  ${i + 1}. [${f.tag}] ph="${f.placeholder}" cls="${f.cls}" text="${f.text}"`));

    // Pagination
    const pagination = await page.evaluate(() => {
      const scope = document.querySelector('.ant-tabs-tabpane-active') || document.body;
      const pg = scope.querySelector('.ant-pagination') as HTMLElement | null;
      if (!pg) return null;
      return {
        text: pg.innerText.trim().replace(/\s+/g, ' ').slice(0, 300),
      };
    });
    console.log('\n=== [11] Pagination trong tab Lịch sử ===', JSON.stringify(pagination));

    // Timeline
    const timeline = await page.evaluate(() => {
      const scope = document.querySelector('.ant-tabs-tabpane-active') || document.body;
      const tl = Array.from(scope.querySelectorAll('.ant-timeline, [class*="timeline"]')) as HTMLElement[];
      return tl.map((t) => ({
        cls: t.className.substring(0, 80),
        text: (t.innerText || '').trim().replace(/\s+/g, ' ').slice(0, 200),
      }));
    });
    console.log('\n=== [12] Timeline ===', JSON.stringify(timeline));

    // Button actions trong tab lịch sử (nếu có — test readonly)
    const buttons = await page.evaluate(() => {
      const scope = document.querySelector('.ant-tabs-tabpane-active') || document.body;
      const btns = Array.from(scope.querySelectorAll('button, a.ant-btn')) as HTMLElement[];
      return btns.map((b) => ({
        text: (b.innerText || '').trim().slice(0, 60),
        type: b.getAttribute('type') || '',
      })).filter((b) => b.text.length > 0);
    });
    console.log('\n=== [13] Button trong tab Lịch sử ===', JSON.stringify(buttons));

    // API calls — observe network
    const allRequests: Array<{ url: string; method: string; status?: number }> = [];
    page.on('response', (resp) => {
      try {
        allRequests.push({ url: resp.url(), method: resp.request().method(), status: resp.status() });
      } catch {}
    });

    // Refresh tab to capture API calls
    const lichSuTab2 = page.locator('.ant-tabs-tab').filter({ hasText: /Lịch sử/i }).first();
    await lichSuTab2.click();
    await page.waitForTimeout(2000);

    const relevantApis = allRequests.filter((r) => /lich-su|history|vu-viec|phan-cong/i.test(r.url));
    console.log('\n=== [14] API calls liên quan lịch sử ===');
    relevantApis.slice(0, 20).forEach((r) => console.log(`  [${r.status}] ${r.method} ${r.url}`));

    console.log('\n=== DONE RECON ===');
  });
});
