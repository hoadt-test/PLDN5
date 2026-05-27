import { test, expect } from '../../../shared/fixtures/auth-fixture';

test.describe('FR-II-09 Recon — Tab Hoàn thành + SCR-II-02', () => {
  test('Recon tab Hoàn thành list', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    console.log('POST_LOGIN_URL:', page.url());
    const navBtn = page.locator('button.nav-item:has-text("Quản lý hỏi đáp"), a:has-text("Quản lý hỏi đáp")').first();
    if (await navBtn.isVisible({ timeout: 5000 }).catch(() => false)) {
      await navBtn.click();
      await page.waitForURL(/\/hoi-dap/, { timeout: 15_000 });
    } else {
      await page.goto('/hoi-dap');
    }
    await page.waitForLoadState('networkidle');
    // wait for loading spinner to clear
    await page.waitForFunction(() => !document.querySelector('.ant-spin-spinning'), { timeout: 20_000 }).catch(() => {});
    await page.waitForTimeout(500);
    console.log('LIST_URL:', page.url());

    const tabs = await page.locator('.ant-tabs-tab').allInnerTexts();
    console.log('TABS_ant:', JSON.stringify(tabs));
    const tabsRole = await page.locator('div[role="tab"]').allInnerTexts();
    console.log('TABS_role:', JSON.stringify(tabsRole));
    const tabsCss = await page.locator('[class*="tab"]').allInnerTexts();
    console.log('TABS_any:', JSON.stringify(tabsCss.slice(0, 20)));
    const tabsButton = await page.locator('button').filter({ hasText: /Hoàn thành|Tất cả|Mới|Đang xử lý/i }).allInnerTexts();
    console.log('TABS_button_filtered:', JSON.stringify(tabsButton.slice(0, 20)));

    const hoanThanhTab = page.locator('.ant-tabs-tab, div[role="tab"]').filter({ hasText: /^Hoàn thành/i }).first();
    if (await hoanThanhTab.count()) {
      await hoanThanhTab.click();
      await page.waitForLoadState('networkidle');
      console.log('URL after tab click:', page.url());
    } else {
      console.log('HOAN_THANH_TAB_NOT_FOUND');
    }

    const headers = await page.locator('.ant-table-thead th').allInnerTexts();
    console.log('HEADERS_ant:', JSON.stringify(headers));
    const headersTh = await page.locator('th').allInnerTexts();
    console.log('HEADERS_th:', JSON.stringify(headersTh));
    const headersRole = await page.locator('[role="columnheader"]').allInnerTexts();
    console.log('HEADERS_role:', JSON.stringify(headersRole));

    const rowsCount = await page.locator('.ant-table-tbody > tr:not(.ant-table-measure-row):not(.ant-table-placeholder)').count();
    console.log('ROW_COUNT_ant:', rowsCount);
    const rowsTr = await page.locator('tbody tr').count();
    console.log('ROW_COUNT_tbody_tr:', rowsTr);
    const rowsRole = await page.locator('[role="row"]').count();
    console.log('ROW_COUNT_role:', rowsRole);

    const htmlStruct = await page.evaluate(() => {
      const main = document.querySelector('main') || document.querySelector('[role="main"]') || document.body;
      const firstColorfulBlock = Array.from(main.querySelectorAll('div')).slice(0, 150);
      const samples: Array<{ tag: string; cls: string; kids: number; text: string }> = [];
      for (const el of firstColorfulBlock) {
        const cls = el.className || '';
        if (typeof cls === 'string' && cls.includes('table') || cls.includes('grid') || cls.includes('list')) {
          samples.push({
            tag: el.tagName,
            cls: String(cls).slice(0, 120),
            kids: el.children.length,
            text: (el.textContent || '').slice(0, 80).replace(/\s+/g, ' '),
          });
        }
      }
      return {
        bodyHtml: main.innerHTML.slice(0, 2000),
        sampleTableElems: samples.slice(0, 20),
      };
    });
    console.log('BODY_HTML_PREVIEW:', htmlStruct.bodyHtml);
    console.log('SAMPLE_TABLE_ELEMS:', JSON.stringify(htmlStruct.sampleTableElems, null, 2));

    const firstRowActions = rowsCount > 0
      ? await page.locator('.ant-table-tbody > tr:not(.ant-table-placeholder):first-child td:last-child').innerText().catch(() => '')
      : '';
    console.log('FIRST_ROW_ACTIONS:', firstRowActions);

    const firstLink = rowsCount > 0
      ? await page.locator('.ant-table-tbody a[href*="/hoi-dap/"]').first().getAttribute('href').catch(() => null)
      : null;
    console.log('FIRST_DETAIL_HREF:', firstLink);

    const pagerText = await page.locator('.ant-pagination').innerText().catch(() => '');
    console.log('PAGER_TEXT:', pagerText.slice(0, 300));

    const exportBtn = await page.getByRole('button', { name: /Xuất Excel/i }).count();
    const addBtn = await page.getByRole('button', { name: /Thêm mới/i }).count();
    console.log('EXPORT_BTN:', exportBtn, 'ADD_BTN:', addBtn);

    if (firstLink) {
      await page.locator('.ant-table-tbody a[href*="/hoi-dap/"]').first().click();
      await page.waitForURL(/\/hoi-dap\//, { timeout: 15_000 });
      await page.waitForLoadState('networkidle');
      await page.waitForFunction(() => !document.querySelector('.ant-spin-spinning'), { timeout: 20_000 }).catch(() => {});
      await page.waitForTimeout(2000);
      // Look for any heading indicating detail loaded
      const heading = await page.locator('h1, h2, h3, h4, h5, .ant-typography').first().innerText().catch(() => '');
      console.log('DETAIL_HEADING:', heading.slice(0, 150));
      const detailHtml = await page.evaluate(() => {
        const main = document.querySelector('main') || document.body;
        return main.innerHTML.slice(0, 3000);
      });
      console.log('DETAIL_HTML_PREVIEW:', detailHtml);
      console.log('DETAIL_URL:', page.url());

      const accordionHeaders = await page.locator('.ant-collapse-header').allInnerTexts();
      console.log('ACCORDION_HEADERS:', JSON.stringify(accordionHeaders));

      const lichSuHeader = page.locator('.ant-collapse-header', { hasText: /Lịch sử xử lý/i }).first();
      if (await lichSuHeader.count()) {
        // Expand if not already expanded
        const beforeExpand = await page.evaluate(() => {
          const hdrs = Array.from(document.querySelectorAll('.ant-collapse-header')) as HTMLElement[];
          const h = hdrs.find(x => /Lịch sử xử lý/i.test(x.innerText));
          const item = h?.closest('.ant-collapse-item');
          return item?.className || '';
        });
        if (!beforeExpand.includes('ant-collapse-item-active')) {
          await lichSuHeader.click();
          await page.waitForTimeout(2000);
        }
        const contentInfo = await page.evaluate(() => {
          const hdrs = Array.from(document.querySelectorAll('.ant-collapse-header')) as HTMLElement[];
          const lichSuHeader = hdrs.find(h => /Lịch sử xử lý/i.test(h.innerText));
          if (!lichSuHeader) return { err: 'no header found' };
          const item = lichSuHeader.closest('.ant-collapse-item') as HTMLElement | null;
          if (!item) return { err: 'no item' };
          // Debug: dump all children of item
          const children = Array.from(item.children).map((c: Element) => ({
            tag: c.tagName,
            cls: (c.className || '').slice(0, 100),
            inner: (c.textContent || '').slice(0, 100).replace(/\s+/g, ' '),
          }));
          return {
            itemClass: item.className,
            children,
            fullHtml: item.outerHTML.slice(0, 4000),
          };
        });
        console.log('TIMELINE_CONTENT_INFO:', JSON.stringify(contentInfo, null, 2));
        const timelineItems = await page.locator('.ant-timeline-item').count();
        console.log('TIMELINE_ITEM_COUNT:', timelineItems);
      }

      const stepper = await page.locator('.ant-steps-item-title').allInnerTexts();
      console.log('STEPPER_TITLES:', JSON.stringify(stepper));

      const actionButtons = await page.locator('main button, [role="main"] button').allInnerTexts();
      console.log('DETAIL_ACTION_BUTTONS:', JSON.stringify(actionButtons.filter(t => t.trim()).slice(0, 20)));
    }

    expect(true).toBe(true);
  });
});
