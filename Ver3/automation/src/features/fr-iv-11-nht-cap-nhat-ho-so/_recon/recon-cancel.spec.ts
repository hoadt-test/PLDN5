import { test } from '../../../shared/fixtures/auth-fixture';
import { TvvListPage } from '../pages/TvvListPage';
import { TvvDetailPage } from '../pages/TvvDetailPage';
import { NhtProfileFormPage } from '../pages/NhtProfileFormPage';

test('RECON cancel button behavior', async ({ loggedInAs }) => {
  const { page } = await loggedInAs('canbo_bn');

  const list = new TvvListPage(page);
  await list.gotoViaSidebar();
  await list.openFirstDetail();
  const detail = new TvvDetailPage(page);
  await detail.waitReady();
  await detail.clickEditProfile();

  const form = new NhtProfileFormPage(page);
  await form.waitReady();
  console.log('=== Before cancel URL ===', page.url());

  await form.fillEmail(`test_${Date.now()}@test.vn`);
  await form.clickHuy();

  // Listen for dialogs
  page.on('dialog', async (d) => {
    console.log('=== Dialog ===', d.type(), d.message());
    await d.accept().catch(() => undefined);
  });

  await page.waitForTimeout(3000);
  console.log('=== After cancel URL ===', page.url());

  const headings = await page.locator('h1, h2, h3, h4').evaluateAll((els) =>
    els.map((el) => (el.textContent || '').trim()).filter((t) => t.length > 0),
  );
  console.log('=== Headings ===', JSON.stringify(headings));

  const buttons = await page.locator('button').evaluateAll((els) =>
    els.map((el) => (el.textContent || '').trim()).filter((t) => t.length > 0 && t.length < 40),
  );
  console.log('=== Buttons ===', JSON.stringify(buttons));
});
