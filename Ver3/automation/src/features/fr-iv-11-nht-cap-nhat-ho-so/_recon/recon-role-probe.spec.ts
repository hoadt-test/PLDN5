import { test } from '../../../shared/fixtures/auth-fixture';
import type { AccountKey } from '../../../shared/utils/accounts';

const probes: AccountKey[] = ['tvv_user', 'chuyengia_user', 'nht_user'];

for (const key of probes) {
  test(`PROBE landing for ${key}`, async ({ loggedInAs }) => {
    const { page } = await loggedInAs(key as any);
    const url = page.url();
    const title = await page.title();
    console.log(`[${key}] URL=${url} title=${title}`);
    const bodyText = (await page.locator('body').innerText()).slice(0, 1200);
    console.log(`[${key}] BODY_HEAD:\n${bodyText}`);

    // Attempt portal-style routes
    const portalCandidates = [
      '/cong-plqg',
      '/portal',
      '/nht/ho-so',
      '/nht/profile',
      '/tu-van-vien/ho-so',
      '/tvv/ho-so',
      '/cg/ho-so',
      '/ho-so-ca-nhan',
      '/thong-tin-ca-nhan',
      '/tai-khoan',
      '/ca-nhan',
    ];
    for (const p of portalCandidates) {
      await page.goto(p, { waitUntil: 'domcontentloaded' }).catch(() => null);
      await page.waitForTimeout(500);
      console.log(`[${key}] GET ${p} → ${page.url()}`);
    }
  });
}
