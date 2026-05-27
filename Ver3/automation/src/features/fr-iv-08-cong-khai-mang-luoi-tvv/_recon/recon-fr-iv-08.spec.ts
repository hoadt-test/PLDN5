import { test } from '../../../shared/fixtures/auth-fixture';

/**
 * Recon FR-IV-08 — Công khai mạng lưới TVV.
 * Thu thập locators cho:
 *  - SCR-IV-01 tab "Đang hoạt động" → nút "Công khai"/"Hủy công khai" batch + checkbox
 *  - SCR-IV-03 header → nút "Công khai lên Cổng PLQG"/"Hủy công khai"
 *  - Badge "da_cong_khai" hiển thị trên danh sách + header card
 *  - Modal confirm + toast
 */

test.describe('Recon FR-IV-08', () => {
  test.setTimeout(240_000);

  test('Recon Công khai trên SCR-IV-01 + SCR-IV-03', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    console.log('\n=== [0] URL sau login ===', page.url());

    await page.goto('/chuyen-gia-tvv/danh-sach', { waitUntil: 'domcontentloaded', timeout: 30_000 });
    await page.waitForLoadState('networkidle', { timeout: 15_000 }).catch(() => {});
    console.log('=== [1] URL SCR-IV-01:', page.url());

    // --- Tabs ---
    const tabs = await page.locator('.ant-tabs-tab').allInnerTexts();
    console.log('\n=== [2] Tabs:', tabs);

    // --- Action buttons toolbar ---
    const toolbarBtns = await page
      .locator('button, a[role="button"]')
      .evaluateAll((els) =>
        els
          .slice(0, 80)
          .map((e) => ((e as HTMLElement).innerText || '').trim().replace(/\s+/g, ' '))
          .filter((t: string) => t.length > 0 && t.length < 80)
      );
    console.log('=== [3] Page buttons (top 80):', toolbarBtns);

    // --- Checkbox selection  ---
    const chkCount = await page.locator('.ant-table input[type="checkbox"], table input[type="checkbox"]').count();
    console.log('=== [4] Checkbox count:', chkCount);

    // --- First row link ---
    const firstRowLink = await page
      .locator('.ant-table-tbody tr:first-child a')
      .first()
      .getAttribute('href')
      .catch(() => null);
    console.log('=== [5] First row href:', firstRowLink);

    // --- Badge/Status column presence ---
    const headers = await page.locator('.ant-table-thead th').allInnerTexts();
    console.log('=== [6] Table headers:', headers);

    // --- Try click 1st row to open detail ---
    const firstRow = page.locator('.ant-table-tbody tr:first-child a').first();
    if (await firstRow.count()) {
      await firstRow.click();
      await page.waitForLoadState('networkidle', { timeout: 15_000 }).catch(() => {});
      console.log('\n=== [7] URL sau click row:', page.url());

      // Header action buttons
      const detailBtns = await page
        .locator('button')
        .evaluateAll((els) => els.map((e) => ((e as HTMLElement).innerText || '').trim()).filter((t) => t.length > 0 && t.length < 60));
      console.log('=== [8] Detail page buttons:', detailBtns);

      // Header badges
      const badges = await page.locator('.ant-tag, [class*="badge"]').allInnerTexts();
      console.log('=== [9] Header badges:', badges);

      // Tabs on detail
      const detailTabs = await page.locator('.ant-tabs-tab').allInnerTexts();
      console.log('=== [10] Detail tabs:', detailTabs);

      // Look specifically for "Công khai" button
      const congKhaiVariants = await page
        .locator('button, a[role="button"]')
        .filter({ hasText: /Công khai|Huỷ công khai|Hủy công khai|Cổng PLQG|Cổng pháp luật/i })
        .evaluateAll((els) =>
          els.map((e) => ({
            text: ((e as HTMLElement).innerText || '').trim(),
            classes: e.getAttribute('class'),
            disabled: (e as HTMLButtonElement).disabled,
          }))
        );
      console.log('=== [11] Công khai buttons detected:', congKhaiVariants);
    }

    // --- Back to list, try select all + action bar ---
    await page.goto('/chuyen-gia-tvv/danh-sach', { waitUntil: 'domcontentloaded', timeout: 30_000 });
    await page.waitForLoadState('networkidle', { timeout: 15_000 }).catch(() => {});
    const selectAll = page.locator('.ant-table-thead input[type="checkbox"]').first();
    if (await selectAll.count()) {
      await selectAll.click().catch(() => {});
      await page.waitForTimeout(800);
      const actionBarBtns = await page
        .locator('button')
        .evaluateAll((els) =>
          els
            .map((e) => ((e as HTMLElement).innerText || '').trim())
            .filter((t) => /công khai|cổng|xuất|xoá|xóa/i.test(t) && t.length < 80)
        );
      console.log('\n=== [12] Action bar sau khi select all:', actionBarBtns);
    }
  });
});
