import { test, expect } from '../../../shared/fixtures/auth-fixture';

/**
 * Recon FR-IV-01 — thu locators của SCR-IV-01 (danh sách TVV), SCR-IV-02 (form), SCR-IV-03 (chi tiết).
 * Dùng internal SPA navigation (click menu/link).
 */

test.describe('Recon FR-IV-01', () => {
  test.setTimeout(240_000);

  test('Recon TVV list + form + detail', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    console.log('\n=== [0] URL sau login ===', page.url());

    await page.waitForLoadState('networkidle', { timeout: 20_000 }).catch(() => {});

    // ---- [1] Sidebar ----
    const sidebar = await page.evaluate(() => {
      const nodes = Array.from(
        document.querySelectorAll(
          'aside a, aside button, nav a, nav button, [class*="sidebar"] a, [class*="sidebar"] button, .ant-menu-item, .ant-menu-submenu, [class*="menu"] a'
        )
      ) as HTMLElement[];
      return nodes
        .map((n) => ({
          text: (n.innerText || '').trim().replace(/\s+/g, ' '),
          href: (n as HTMLAnchorElement).href || '',
          tag: n.tagName,
        }))
        .filter((x) => x.text.length > 0 && x.text.length < 160);
    });
    console.log('\n=== [1] Sidebar items ===');
    sidebar.slice(0, 80).forEach((it, i) =>
      console.log(`  ${i + 1}. [${it.tag}] "${it.text}" -> ${it.href.replace(/^https?:\/\/[^/]+/, '')}`)
    );

    // Try click TVV menu
    const tvvNav = page
      .locator('a, button, .ant-menu-item, .ant-menu-submenu-title')
      .filter({ hasText: /Tư vấn viên|Chuyên gia|TVV|Mạng lưới/i })
      .first();
    if (await tvvNav.count()) {
      await tvvNav.click();
      await page.waitForTimeout(1200);
      console.log('\n=== [1b] Sau click sidebar TVV — URL:', page.url());
    }

    // If still not on TVV page, try opening a sub-item
    const tvvSub = page
      .locator('a, .ant-menu-item')
      .filter({ hasText: /Quản lý.*(chuyên gia|tư vấn viên|TVV)|Danh sách.*(chuyên gia|tư vấn viên|TVV)|Quản lý tư vấn viên/i })
      .first();
    if (await tvvSub.count()) {
      await tvvSub.click();
      await page.waitForLoadState('networkidle', { timeout: 15_000 }).catch(() => {});
      await page.waitForTimeout(1500);
      console.log('=== [1c] Sau click submenu TVV — URL:', page.url());
    }

    // Direct URL attempts (fallback)
    if (!/tu-van-vien|tvv|chuyen-gia/i.test(page.url())) {
      for (const candidate of ['/tu-van-vien', '/mang-luoi/tu-van-vien', '/chuyen-gia', '/cong-tac-vien/tu-van-vien']) {
        await page.goto(candidate, { waitUntil: 'domcontentloaded', timeout: 20_000 }).catch(() => {});
        await page.waitForTimeout(1500);
        console.log(`=== [1d] Try goto ${candidate} → ${page.url()}`);
        if (/tu-van-vien|tvv|chuyen-gia/i.test(page.url())) break;
      }
    }

    await page.waitForTimeout(2000);
    console.log('\n=== [2] URL cuối cùng TVV list:', page.url());

    // Screenshot list page
    await page.screenshot({
      path: 'src/features/fr-iv-01-quan-ly-tvv/_recon/scr-iv-01-list.png',
      fullPage: true,
    });

    // Tabs
    const tabs = await page.evaluate(() => {
      const tabEls = Array.from(
        document.querySelectorAll('.ant-tabs-tab, div[role="tab"], button[role="tab"]')
      ) as HTMLElement[];
      return tabEls.map((t) => (t.innerText || '').trim().replace(/\s+/g, ' '));
    });
    console.log('\n=== [3] Tabs SCR-IV-01:', JSON.stringify(tabs));

    // Filter bar inputs + selects
    const filterInputs = await page.evaluate(() => {
      const els = Array.from(
        document.querySelectorAll(
          'input[placeholder], .ant-select, label, .ant-form-item-label, .ant-picker-input input'
        )
      ) as HTMLElement[];
      return els
        .map((e) => ({
          tag: e.tagName,
          cls: (e as HTMLElement).className.substring(0, 80),
          placeholder: (e as HTMLInputElement).placeholder || '',
          text: (e.innerText || '').trim().slice(0, 80),
          type: (e as HTMLInputElement).type || '',
        }))
        .filter((x) => x.placeholder || x.text)
        .slice(0, 50);
    });
    console.log('\n=== [4] Filter-bar inputs/labels ===');
    filterInputs.forEach((i) =>
      console.log(`  [${i.tag}.${i.cls}] type=${i.type} ph="${i.placeholder}" txt="${i.text}"`)
    );

    // Buttons on toolbar
    const toolbarButtons = await page.evaluate(() => {
      const btns = Array.from(document.querySelectorAll('button')) as HTMLElement[];
      return btns
        .map((b) => ({
          text: (b.innerText || '').trim(),
          cls: (b as HTMLElement).className.substring(0, 80),
        }))
        .filter((b) => b.text.length > 0 && b.text.length < 60);
    });
    console.log('\n=== [5] Toolbar buttons ===');
    toolbarButtons.slice(0, 40).forEach((b) => console.log(`  "${b.text}"  class=${b.cls}`));

    // Headers bảng
    const headers = await page.evaluate(() =>
      Array.from(document.querySelectorAll('.ant-table-thead th')).map(
        (th) => (th as HTMLElement).innerText.trim()
      )
    );
    console.log('\n=== [6] Table headers:', JSON.stringify(headers));

    // Số row, pagination info
    const rowsCount = await page.locator('.ant-table-tbody > tr:not(.ant-table-measure-row):not(.ant-table-placeholder)').count();
    console.log('Row count:', rowsCount);

    const paginationText = await page
      .locator('.ant-pagination, [class*="pagination"]')
      .first()
      .innerText()
      .catch(() => '(no pagination)');
    console.log('Pagination:', paginationText.slice(0, 200));

    // API calls
    const apiCalls: string[] = [];
    page.on('request', (r) => {
      const u = r.url();
      if (/\/api\/.*(tvv|tu-van|tu_van|chuyen-gia|chuyen_gia)/i.test(u)) {
        apiCalls.push(`${r.method()} ${u.replace(/^https?:\/\/[^/]+/, '').slice(0, 200)}`);
      }
    });

    // Click search
    const searchBtn = page.getByRole('button', { name: /Tìm kiếm/i }).first();
    if (await searchBtn.count()) {
      await searchBtn.click();
      await page.waitForTimeout(2500);
    }
    console.log('\n=== [7] API calls matching TVV ===');
    apiCalls.slice(0, 12).forEach((c) => console.log('  ', c));

    // Click + Thêm mới
    const addBtn = page
      .locator('button')
      .filter({ hasText: /Thêm mới|\+ Thêm|Thêm TVV|Thêm tư vấn viên|Thêm chuyên gia/i })
      .first();
    if (await addBtn.count()) {
      await addBtn.click();
      await page.waitForTimeout(2000);
      console.log('\n=== [8] Click Thêm mới — URL:', page.url());

      await page.screenshot({
        path: 'src/features/fr-iv-01-quan-ly-tvv/_recon/scr-iv-02-form.png',
        fullPage: true,
      });

      // Dump form inputs
      const formInputs = await page.evaluate(() => {
        const els = Array.from(
          document.querySelectorAll('input, textarea, .ant-select, .ant-form-item-label')
        ) as HTMLElement[];
        return els
          .map((e) => ({
            tag: e.tagName,
            placeholder: (e as HTMLInputElement).placeholder || '',
            text: (e.innerText || '').trim().slice(0, 80),
            name: (e as HTMLInputElement).name || '',
            type: (e as HTMLInputElement).type || '',
          }))
          .filter((x) => x.placeholder || x.text || x.name)
          .slice(0, 60);
      });
      console.log('Form inputs (SCR-IV-02):');
      formInputs.forEach((i) =>
        console.log(`  [${i.tag}] name=${i.name} type=${i.type} ph="${i.placeholder}" txt="${i.text}"`)
      );

      // Back to list
      await page.goBack().catch(() => {});
      await page.waitForTimeout(1500);
    } else {
      console.log('!! Không tìm thấy nút Thêm mới');
    }

    // Click vào row đầu để xem detail
    await page.waitForLoadState('networkidle', { timeout: 10_000 }).catch(() => {});
    const firstRowLink = page
      .locator('.ant-table-tbody > tr:not(.ant-table-placeholder) a')
      .first();
    if (await firstRowLink.count()) {
      await firstRowLink.click();
      await page.waitForTimeout(2500);
      console.log('\n=== [9] Detail URL:', page.url());

      await page.screenshot({
        path: 'src/features/fr-iv-01-quan-ly-tvv/_recon/scr-iv-03-detail.png',
        fullPage: true,
      });

      const detailTabs = await page.evaluate(() => {
        const tabEls = Array.from(
          document.querySelectorAll('.ant-tabs-tab, div[role="tab"], button[role="tab"]')
        ) as HTMLElement[];
        return tabEls.map((t) => (t.innerText || '').trim().replace(/\s+/g, ' '));
      });
      console.log('Detail tabs:', JSON.stringify(detailTabs));

      const detailButtons = await page.evaluate(() => {
        const btns = Array.from(document.querySelectorAll('button')) as HTMLElement[];
        return btns
          .map((b) => (b.innerText || '').trim())
          .filter((t) => t.length > 0 && t.length < 60);
      });
      console.log('Detail buttons:', JSON.stringify(detailButtons.slice(0, 30)));
    }

    // All internal anchor hrefs
    const allAnchors = await page.evaluate(() => {
      const as = Array.from(document.querySelectorAll('a[href]')) as HTMLAnchorElement[];
      const unique = new Set<string>();
      for (const a of as) {
        const h = a.getAttribute('href') || '';
        if (h && !h.startsWith('http') && !h.startsWith('#') && !h.startsWith('mailto:')) unique.add(h);
      }
      return Array.from(unique);
    });
    console.log('\n=== [10] Internal anchor hrefs ===');
    allAnchors.slice(0, 50).forEach((h) => console.log('  ', h));

    expect(true).toBe(true);
  });
});
