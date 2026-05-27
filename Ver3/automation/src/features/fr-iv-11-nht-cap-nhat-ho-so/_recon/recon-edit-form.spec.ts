import { test } from '../../../shared/fixtures/auth-fixture';

/**
 * Recon form "Sửa hồ sơ" trên SCR-IV-03 — xác định URL + field placeholders.
 * Dùng canbo_bn vì FR-IV-04 đã chứng minh account này có 1 TVV cùng đơn vị (TVV-BKH-0001).
 */
test('RECON edit form — canbo_bn open TVV detail + Sửa hồ sơ', async ({ loggedInAs }) => {
  const { page } = await loggedInAs('canbo_bn');

  // Navigate via sidebar (direct goto drops session)
  const sidebarBtn = page.getByRole('button', { name: /Quản lý chuyên gia \/ tư vấn viên/i });
  await sidebarBtn.click();
  await page.waitForLoadState('networkidle').catch(() => undefined);
  console.log('=== After sidebar URL ===', page.url());

  // Wait for list page heading
  await page.getByRole('heading', { name: /Quản lý Tư vấn viên/i }).waitFor({ state: 'visible', timeout: 20_000 });
  await page.waitForTimeout(2000);
  console.log('=== List URL ===', page.url());

  const rowsCount = await page.locator('table tbody tr').count();
  console.log('=== Rows ===', rowsCount);

  const firstNameLink = page.locator('table tbody tr a[href*="/chuyen-gia-tvv/"]').first();
  await firstNameLink.waitFor({ state: 'visible', timeout: 15_000 });
  const tvvName = (await firstNameLink.innerText()).trim();
  console.log('=== TVV name clicked ===', tvvName);
  await firstNameLink.click();
  await page.waitForLoadState('networkidle').catch(() => undefined);

  console.log('=== Detail URL ===', page.url());
  const detailUuid = page.url().split('/').pop();
  console.log('=== Detail UUID ===', detailUuid);

  const editBtn = page.getByRole('button', { name: /^Sửa hồ sơ$/ });
  await editBtn.waitFor({ state: 'visible', timeout: 10_000 });
  await editBtn.click();
  await page.waitForLoadState('networkidle').catch(() => undefined);
  await page.waitForTimeout(3000);

  console.log('=== After Sửa hồ sơ URL ===', page.url());

  // Dump h1/h2/h3 heading to confirm we're on edit page
  const headings = await page.locator('h1, h2, h3, h4').evaluateAll((els) =>
    els.map((el) => (el.textContent || '').trim()).filter((t) => t.length > 0),
  );
  console.log('=== Headings ===');
  for (const h of headings) console.log(`- ${h}`);

  // Take a screenshot for manual review
  await page.screenshot({ path: 'test-results/fr-iv-11-edit-form-recon.png', fullPage: true });
  console.log('=== Screenshot saved ===');

  // Check if form appears as drawer / modal
  const drawerVisible = await page.locator('.ant-drawer, .ant-modal').count();
  console.log('=== Drawer/modal count ===', drawerVisible);

  // Dump all inputs + labels
  const inputs = await page.locator('input:not([type=hidden]), textarea').evaluateAll((els) =>
    els.map((el, i) => {
      const e = el as HTMLInputElement;
      return {
        i,
        tag: e.tagName,
        type: e.type || '',
        placeholder: e.placeholder || '',
        name: e.name || '',
        id: e.id || '',
        value: (e.value || '').slice(0, 60),
        ariaLabel: e.getAttribute('aria-label') || '',
      };
    }),
  );
  console.log('=== Inputs ===');
  for (const i of inputs) console.log(JSON.stringify(i));

  // Dump labels
  const labels = await page.locator('label').evaluateAll((els) =>
    els.map((el) => (el.textContent || '').trim()).filter((t) => t.length > 0 && t.length < 80),
  );
  console.log('=== Labels ===');
  for (const l of labels) console.log(`- ${l}`);

  // Dump buttons
  const buttons = await page.locator('button').evaluateAll((els) =>
    els.map((el) => ({
      text: (el.textContent || '').trim().slice(0, 40),
      type: (el as HTMLButtonElement).type,
      disabled: (el as HTMLButtonElement).disabled,
    })).filter((b) => b.text.length > 0),
  );
  console.log('=== Buttons ===');
  for (const b of buttons) console.log(JSON.stringify(b));

  // Look for ant-select (multi-select lĩnh vực)
  const selects = await page.locator('.ant-select').evaluateAll((els) => els.length);
  console.log('=== Ant Selects count ===', selects);
});
