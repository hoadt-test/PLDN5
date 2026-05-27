import { test, expect } from '../../../shared/fixtures/auth-fixture';

/**
 * Recon FR-IV-02 — Tìm kiếm Tư vấn viên.
 * Mục tiêu:
 *   1. Tìm URL thực tế của trang danh sách TVV (SCR-IV-01)
 *   2. Dump sidebar menu "Chuyên gia / Tư vấn viên"
 *   3. Dump tabs + filter-bar + table headers + pagination
 *   4. Capture API endpoint search
 *   5. Check detail page route (SCR-IV-03)
 */
test.describe('Recon FR-IV-02', () => {
  test.setTimeout(180_000);

  test('Recon via internal navigation', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    console.log('\n=== [0] URL sau login (canbo_tw) ===', page.url());
    await page.waitForLoadState('networkidle', { timeout: 20_000 }).catch(() => {});

    // ---- [1] Dump sidebar full ----
    const sidebar = await page.evaluate(() => {
      const nodes = Array.from(
        document.querySelectorAll(
          'aside a, aside button, nav a, nav button, [class*="sidebar"] a, [class*="sidebar"] button, .ant-menu-item, .ant-menu-submenu, .nav-item, [class*="menu"] a'
        )
      ) as HTMLElement[];
      return nodes
        .map((n) => ({
          text: (n.innerText || '').trim().replace(/\s+/g, ' '),
          href: (n as HTMLAnchorElement).href || '',
          tag: n.tagName,
        }))
        .filter((x) => x.text.length > 0 && x.text.length < 120);
    });
    console.log('\n=== [1] Sidebar items ===');
    sidebar.slice(0, 80).forEach((it, i) =>
      console.log(`  ${i + 1}. [${it.tag}] "${it.text}" -> ${it.href.replace(/^https?:\/\/[^/]+/, '')}`)
    );

    // ---- [2] Tìm nav "Chuyên gia / Tư vấn viên" / "Quản lý tư vấn viên" ----
    const tvvNav = page
      .locator('a, button, .ant-menu-item, .ant-menu-submenu-title')
      .filter({ hasText: /Chuyên gia|Tư vấn viên|TVV|Mạng lưới|Quản lý tư vấn/i })
      .first();

    if (await tvvNav.count()) {
      console.log('\n=== [2] Tìm thấy nav TVV — click thử ===');
      await tvvNav.click();
      await page.waitForTimeout(1200);
      // Có thể là submenu, expand thêm
      const subNav = page
        .locator('a, .ant-menu-item')
        .filter({ hasText: /Quản lý tư vấn|Danh sách tư vấn|Tư vấn viên/i })
        .first();
      if (await subNav.count()) {
        await subNav.click();
        await page.waitForTimeout(1200);
      }
      await page.waitForLoadState('networkidle', { timeout: 10_000 }).catch(() => {});
      console.log('URL sau click nav:', page.url());
    } else {
      console.log('!! Không tìm thấy nav "Chuyên gia/Tư vấn viên" — thử goto đường dẫn đoán');
      for (const candidate of [
        '/tu-van-vien',
        '/tu-van-vien/danh-sach',
        '/chuyen-gia',
        '/mang-luoi',
        '/mang-luoi/tu-van-vien',
      ]) {
        await page.goto(candidate, { waitUntil: 'domcontentloaded' }).catch(() => {});
        await page.waitForLoadState('networkidle', { timeout: 5_000 }).catch(() => {});
        const url = page.url();
        const hasTable = await page.locator('.ant-table, .ant-tabs').count();
        console.log(`  Candidate ${candidate} → ${url}  hasTable=${hasTable}`);
        if (!/\/login/.test(url) && hasTable > 0) break;
      }
    }

    // ---- [3] Screenshot & table dump ----
    await page.screenshot({
      path: 'src/features/fr-iv-02-tim-kiem-tvv/_recon/tvv-page.png',
      fullPage: true,
    }).catch(() => {});
    console.log('Screenshot saved: tvv-page.png');

    // ---- [4] Tabs ----
    const tabs = await page.evaluate(() => {
      const tabEls = Array.from(
        document.querySelectorAll('.ant-tabs-tab, div[role="tab"], button[role="tab"]')
      ) as HTMLElement[];
      return tabEls.map((t) => (t.innerText || '').trim().replace(/\s+/g, ' '));
    });
    console.log('\n=== [4] Tabs ===', JSON.stringify(tabs));

    // ---- [5] Filter bar ----
    const filterInputs = await page.evaluate(() => {
      const els = Array.from(
        document.querySelectorAll('input[placeholder], .ant-select, .ant-form-item-label label')
      ) as HTMLElement[];
      return els
        .map((e) => ({
          tag: e.tagName,
          placeholder: (e as HTMLInputElement).placeholder || '',
          text: (e.innerText || '').trim().slice(0, 80),
          type: (e as HTMLInputElement).type || '',
          id: (e as HTMLElement).id || '',
        }))
        .filter((x) => x.placeholder || x.text)
        .slice(0, 60);
    });
    console.log('\n=== [5] Filter inputs/labels ===');
    filterInputs.forEach((i) =>
      console.log(`  [${i.tag}] id=${i.id} type=${i.type} ph="${i.placeholder}" txt="${i.text}"`)
    );

    // ---- [6] Buttons trên page ----
    const buttons = await page.evaluate(() => {
      const bs = Array.from(document.querySelectorAll('button')) as HTMLElement[];
      return bs
        .map((b) => (b.innerText || '').trim().replace(/\s+/g, ' '))
        .filter((t) => t.length > 0 && t.length < 50)
        .slice(0, 30);
    });
    console.log('\n=== [6] Buttons ===', JSON.stringify(buttons));

    // ---- [7] Table headers ----
    const headers = await page.evaluate(() =>
      Array.from(document.querySelectorAll('.ant-table-thead th')).map((th) => (th as HTMLElement).innerText.trim())
    );
    console.log('\n=== [7] Table headers ===', JSON.stringify(headers));

    // ---- [8] Table rows sample ----
    const firstRow = await page.evaluate(() => {
      const r = document.querySelector('.ant-table-tbody > tr:not(.ant-table-measure-row):not(.ant-table-placeholder)');
      return (r as HTMLElement | null)?.innerText.slice(0, 500) || '';
    });
    console.log('\n=== [8] First row text ===', firstRow);

    // ---- [9] Pagination ----
    const paginationInfo = await page.evaluate(() => {
      const totalEl = document.querySelector('.ant-pagination-total-text');
      const pages = Array.from(document.querySelectorAll('.ant-pagination-item, .ant-pagination-item-active')).map(
        (x) => (x as HTMLElement).innerText.trim()
      );
      return {
        total: (totalEl as HTMLElement | null)?.innerText || '',
        pages,
      };
    });
    console.log('\n=== [9] Pagination ===', JSON.stringify(paginationInfo));

    // ---- [10] Anchors ----
    const anchors = await page.evaluate(() => {
      const as = Array.from(document.querySelectorAll('a[href]')) as HTMLAnchorElement[];
      const set = new Set<string>();
      for (const a of as) {
        const h = a.getAttribute('href') || '';
        if (h && !h.startsWith('http') && !h.startsWith('#') && !h.startsWith('mailto:')) set.add(h);
      }
      return Array.from(set).slice(0, 40);
    });
    console.log('\n=== [10] Internal anchors on page ===', JSON.stringify(anchors));

    // ---- [11] Monitor API calls ----
    const apiCalls: string[] = [];
    page.on('request', (r) => {
      const u = r.url();
      if (/\/api\//.test(u)) apiCalls.push(`${r.method()} ${u.replace(/^https?:\/\/[^/]+/, '')}`);
    });

    const searchBtn = page.getByRole('button', { name: /Tìm kiếm|Search/i }).first();
    if (await searchBtn.count()) {
      await searchBtn.click();
      await page.waitForTimeout(2500);
    } else {
      const refresh = page.getByRole('button', { name: /Làm mới|Refresh/i }).first();
      if (await refresh.count()) {
        await refresh.click();
        await page.waitForTimeout(2500);
      }
    }
    console.log('\n=== [11] API calls khi Search/Refresh ===');
    apiCalls.slice(0, 15).forEach((c) => console.log('  ', c));

    // ---- [12] URL hiện tại ----
    console.log('\n=== [12] Final URL ===', page.url());

    expect(true).toBe(true);
  });
});
