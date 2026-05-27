import { test, expect } from '../../../shared/fixtures/auth-fixture';

/**
 * Recon FR-II-05 — dùng internal SPA navigation (click menu/link), tránh page.goto()
 * vì token in-memory mất sau hard nav → AuthGuard kick về /login.
 */

test.describe('Recon FR-II-05', () => {
  test.setTimeout(180_000);

  test('Recon via internal navigation', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    console.log('\n=== [0] URL sau login (canbo_tinh) ===', page.url());

    // Chờ dashboard render xong
    await page.waitForLoadState('networkidle', { timeout: 20_000 }).catch(() => {});

    // ---- Sidebar dump ----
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
          cls: (n as HTMLElement).className.substring(0, 60),
        }))
        .filter((x) => x.text.length > 0 && x.text.length < 120);
    });
    console.log('\n=== [1] Sidebar items (first 60) ===');
    sidebar.slice(0, 60).forEach((it, i) =>
      console.log(
        `  ${i + 1}. [${it.tag}.${it.cls}] "${it.text}" -> ${it.href.replace(/^https?:\/\/[^/]+/, '')}`
      )
    );

    // Tìm button / link chứa "Quản lý hỏi đáp" — click
    const hoiDapNav = page
      .locator('button, a')
      .filter({ hasText: /Quản lý hỏi đáp|Hỏi đáp pháp lý|Quản lý thông tin hỏi đáp/i })
      .first();

    if (await hoiDapNav.count()) {
      await hoiDapNav.click();
      await page.waitForURL(/\/hoi-dap/, { timeout: 20_000 }).catch(() => {});
      await page.waitForLoadState('networkidle', { timeout: 20_000 }).catch(() => {});
      // Wait cho main content render
      await page
        .waitForSelector('.ant-table, .ant-tabs, .ant-empty, main h1, main h2', { timeout: 15_000 })
        .catch(() => {});
      await page.waitForTimeout(2000);
      console.log('\n=== [2] URL sau click "Quản lý hỏi đáp" ===', page.url());

      // Screenshot
      await page.screenshot({ path: 'src/features/fr-ii-05-tim-kiem-tiep-nhan/_recon/hoi-dap-page.png', fullPage: true });
      console.log('Screenshot saved: _recon/hoi-dap-page.png');

      // Dump full HTML body
      const bodyHtml = await page.locator('main').innerHTML().catch(async () => await page.content());
      const stripped = bodyHtml.replace(/<svg[\s\S]*?<\/svg>/g, '<svg/>').slice(0, 3000);
      console.log('\n=== MAIN HTML (first 3000 chars) ===');
      console.log(stripped);
    } else {
      console.log('!! Không tìm thấy nav Quản lý hỏi đáp');
    }

    // ---- Tabs dump ----
    const tabs = await page.evaluate(() => {
      const tabEls = Array.from(
        document.querySelectorAll('.ant-tabs-tab, div[role="tab"], button[role="tab"]')
      ) as HTMLElement[];
      return tabEls.map((t) => (t.innerText || '').trim().replace(/\s+/g, ' '));
    });
    console.log('\n=== [3] Tabs tại /hoi-dap ===', JSON.stringify(tabs));

    // Dump filter bar labels + placeholders
    const filterInputs = await page.evaluate(() => {
      const els = Array.from(
        document.querySelectorAll('input[placeholder], .ant-select, label, .ant-form-item-label')
      ) as HTMLElement[];
      return els
        .map((e) => ({
          tag: e.tagName,
          placeholder: (e as HTMLInputElement).placeholder || '',
          text: (e.innerText || '').trim().slice(0, 80),
          type: (e as HTMLInputElement).type || '',
        }))
        .filter((x) => (x.placeholder || x.text))
        .slice(0, 40);
    });
    console.log('\n=== [4] Filter-bar inputs/labels ===');
    filterInputs.forEach((i) =>
      console.log(`  [${i.tag}] type=${i.type} ph="${i.placeholder}" txt="${i.text}"`)
    );

    // Headers mặc định
    const headersDefault = await page.evaluate(() =>
      Array.from(document.querySelectorAll('.ant-table-thead th')).map(
        (th) => (th as HTMLElement).innerText.trim()
      )
    );
    console.log('\n=== [5] Table headers (mặc định) ===', JSON.stringify(headersDefault));

    // Click tab "Đang xử lý"
    const dangXuLyTab = page
      .locator('.ant-tabs-tab, div[role="tab"], button[role="tab"]')
      .filter({ hasText: /Đang xử lý/i })
      .first();
    if (await dangXuLyTab.count()) {
      const urlBefore = page.url();
      await dangXuLyTab.click();
      await page.waitForLoadState('networkidle', { timeout: 10_000 }).catch(() => {});
      const urlAfter = page.url();
      console.log('\n=== [6] Click tab "Đang xử lý" ===');
      console.log('URL before:', urlBefore);
      console.log('URL after: ', urlAfter);

      const headers2 = await page.evaluate(() =>
        Array.from(document.querySelectorAll('.ant-table-thead th')).map(
          (th) => (th as HTMLElement).innerText.trim()
        )
      );
      console.log('Headers (Đang xử lý):', JSON.stringify(headers2));

      const trangThais = await page.evaluate(() => {
        const hc = Array.from(document.querySelectorAll('.ant-table-thead th')) as HTMLElement[];
        const tsIdx = hc.findIndex((h) => /trạng\s*thái/i.test(h.innerText));
        if (tsIdx < 0) return [];
        const rows = Array.from(
          document.querySelectorAll(
            '.ant-table-tbody > tr:not(.ant-table-measure-row):not(.ant-table-placeholder)'
          )
        );
        return rows.slice(0, 15).map((r) => {
          const tds = Array.from(r.querySelectorAll('td')) as HTMLElement[];
          const off = tds.length - hc.length;
          return (tds[tsIdx + off]?.innerText || '').trim();
        });
      });
      console.log('Trạng thái 15 rows đầu:', JSON.stringify(trangThais));

      // API call dump
      await page.waitForTimeout(1000);
    } else {
      console.log('!! Không tìm thấy tab Đang xử lý');
    }

    // Monitor 1 lần search API để biết endpoint thực tế
    const apiCalls: string[] = [];
    page.on('request', (r) => {
      const u = r.url();
      if (/\/api\/hoi-dap|\/api\/search|\/api\/v1\/hoi-dap/i.test(u)) {
        apiCalls.push(`${r.method()} ${u.replace(/^https?:\/\/[^/]+/, '')}`);
      }
    });

    const refresh = page.getByRole('button', { name: /Làm mới|Refresh/i }).first();
    if (await refresh.count()) {
      await refresh.click();
      await page.waitForTimeout(2500);
    } else {
      const searchBtn = page.getByRole('button', { name: /Tìm kiếm/i }).first();
      if (await searchBtn.count()) {
        await searchBtn.click();
        await page.waitForTimeout(2500);
      }
    }
    console.log('\n=== [7] API calls khi Search/Refresh ===');
    apiCalls.slice(0, 10).forEach((c) => console.log('  ', c));

    // Dump full sidebar hoi-dap subsection nếu có
    const hoiDapSubItems = await page.evaluate(() => {
      const navs = Array.from(
        document.querySelectorAll(
          'aside a, aside button, nav a, nav button, [class*="sidebar"] a, [class*="menu"] a, .ant-menu-item'
        )
      ) as HTMLElement[];
      return navs
        .filter((n) => /hỏi đáp|hoi-dap|tiếp nhận|đã tiếp nhận|xử lý/i.test(n.innerText || ''))
        .map((n) => ({
          text: (n.innerText || '').trim(),
          href: (n as HTMLAnchorElement).href || '',
        }));
    });
    console.log('\n=== [8] Sidebar items liên quan Hỏi đáp/Tiếp nhận ===');
    hoiDapSubItems.forEach((it, i) => console.log(`  ${i + 1}. "${it.text}" -> ${it.href.replace(/^https?:\/\/[^/]+/, '')}`));

    // Dump all existing <a> anchor hrefs on page để xem có route riêng không
    const allAnchors = await page.evaluate(() => {
      const as = Array.from(document.querySelectorAll('a[href]')) as HTMLAnchorElement[];
      const unique = new Set<string>();
      for (const a of as) {
        const h = a.getAttribute('href') || '';
        if (h && !h.startsWith('http') && !h.startsWith('#') && !h.startsWith('mailto:')) {
          unique.add(h);
        }
      }
      return Array.from(unique);
    });
    console.log('\n=== [9] All internal anchor hrefs ===');
    allAnchors.slice(0, 40).forEach((h) => console.log('  ', h));

    expect(true).toBe(true);
  });
});
