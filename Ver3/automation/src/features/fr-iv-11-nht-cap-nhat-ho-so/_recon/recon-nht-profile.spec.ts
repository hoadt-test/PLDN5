import { test, expect } from '../../../shared/fixtures/auth-fixture';

test.describe('Recon FR-IV-11 — NHT profile', () => {
  test('RECON: explore NHT profile edit UI', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('nht_user');

    console.log('=== Landing URL after NHT login ===', page.url());
    console.log('=== Page title ===', await page.title());

    // Dump sidebar / main nav items
    const navItems = await page.locator('a, button').filter({ hasText: /.+/ }).evaluateAll((els) =>
      els.slice(0, 80).map((el) => {
        const a = el as HTMLElement;
        return {
          tag: a.tagName,
          text: (a.innerText || '').trim().slice(0, 80),
          href: (a as HTMLAnchorElement).href || '',
          role: a.getAttribute('role') || '',
          dataTestId: a.getAttribute('data-testid') || '',
        };
      })
    );
    console.log('=== Nav/buttons sample ===');
    for (const n of navItems) {
      if (n.text.length > 0) console.log(JSON.stringify(n));
    }

    // Try common profile URLs
    const candidates = [
      '/thong-tin-ca-nhan',
      '/ho-so',
      '/profile',
      '/tai-khoan',
      '/tu-van-vien/thong-tin',
      '/tu-van-vien/ho-so',
      '/ca-nhan',
      '/ho-so-ca-nhan',
      '/tu-van-vien',
      '/account',
      '/settings',
    ];
    for (const path of candidates) {
      await page.goto(path, { waitUntil: 'domcontentloaded' }).catch(() => null);
      await page.waitForTimeout(800);
      console.log(`[${path}] → ${page.url()} — title=${await page.title()}`);
    }

    // Try clicking avatar in topbar if exists
    await page.goto('/', { waitUntil: 'domcontentloaded' }).catch(() => null);
    await page.waitForLoadState('networkidle').catch(() => null);

    // Look for avatar / user menu
    const avatarCandidates = page.locator(
      '[class*="avatar" i], [class*="user" i][class*="menu" i], button:has([class*="avatar"]), img[alt*="avatar" i], button:has-text("Tài khoản"), button:has-text("Hồ sơ")'
    );
    const avatarCount = await avatarCandidates.count();
    console.log('=== Avatar candidates ===', avatarCount);
    for (let i = 0; i < Math.min(avatarCount, 5); i++) {
      const el = avatarCandidates.nth(i);
      try {
        const info = await el.evaluate((n) => {
          const a = n as HTMLElement;
          return {
            tag: a.tagName,
            cls: a.className,
            text: (a.innerText || '').slice(0, 80),
          };
        });
        console.log(`avatar#${i}:`, JSON.stringify(info));
      } catch {}
    }

    // Final snapshot of home/profile state
    console.log('=== Body text snippet (home) ===');
    const bodyText = await page.locator('body').innerText();
    console.log(bodyText.slice(0, 2000));

    // Quick capture: full DOM outer HTML (trimmed)
    const outer = await page.locator('body').evaluate((el) => (el as HTMLElement).outerHTML);
    console.log('=== Body HTML length ===', outer.length);
  });
});
