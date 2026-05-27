import { test as base, Page, BrowserContext } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ACCOUNTS, TestAccount } from '../utils/accounts';
import * as path from 'path';
import * as fs from 'fs';

const STATE_DIR = path.join(__dirname, '..', '..', '..', '.auth');

async function ensureDir() {
  if (!fs.existsSync(STATE_DIR)) fs.mkdirSync(STATE_DIR, { recursive: true });
}

function stateFile(accountKey: string): string {
  return path.join(STATE_DIR, `${accountKey}.json`);
}

async function patchAuthStoreUsername(page: Page, account: TestAccount): Promise<void> {
  // Workaround BUG-CROSS01-02: backend OTP bypass returns userInfo.username = "" → AuthGuard drops session.
  // Inject username from test fixture so subsequent navigations keep session.
  await page.evaluate((username) => {
    try {
      const raw = sessionStorage.getItem('auth-store');
      if (!raw) return;
      const obj = JSON.parse(raw);
      if (obj?.state?.userInfo && !obj.state.userInfo.username) {
        obj.state.userInfo.username = username;
        sessionStorage.setItem('auth-store', JSON.stringify(obj));
      }
    } catch {
      // ignore — best effort
    }
  }, account.username);
}

async function installAuthStorePersistPatch(page: Page, account: TestAccount): Promise<void> {
  // Persistent re-patch on every document load. AuthGuard re-checks sessionStorage on route change
  // and drops session if userInfo.username === "". This addInitScript runs on every navigation
  // BEFORE app JS executes, ensuring username stays populated.
  await page.addInitScript((username) => {
    const patch = () => {
      try {
        const raw = sessionStorage.getItem('auth-store');
        if (!raw) return;
        const obj = JSON.parse(raw);
        if (obj?.state?.userInfo && !obj.state.userInfo.username) {
          obj.state.userInfo.username = username;
          sessionStorage.setItem('auth-store', JSON.stringify(obj));
        }
      } catch {
        // ignore
      }
    };
    patch();
    // Also hook into storage events to re-patch if app rewrites auth-store.
    const originalSetItem = Storage.prototype.setItem;
    Storage.prototype.setItem = function (key: string, value: string) {
      originalSetItem.call(this, key, value);
      if (key === 'auth-store') {
        try {
          const obj = JSON.parse(value);
          if (obj?.state?.userInfo && !obj.state.userInfo.username) {
            obj.state.userInfo.username = username;
            originalSetItem.call(this, key, JSON.stringify(obj));
          }
        } catch {
          // ignore
        }
      }
    };
  }, account.username);
}

async function loginAndSave(page: Page, context: BrowserContext, account: TestAccount, accountKey: string): Promise<void> {
  const login = new LoginPage(page);
  await login.loginFull(account);
  await patchAuthStoreUsername(page, account);
  await ensureDir();
  await context.storageState({ path: stateFile(accountKey) });
}

type AccountKey = keyof typeof ACCOUNTS;

type AuthFixtures = {
  loggedInAs: (key: AccountKey) => Promise<{ page: Page; account: TestAccount }>;
};

export const test = base.extend<AuthFixtures>({
  loggedInAs: async ({ browser }, use) => {
    const contexts: BrowserContext[] = [];
    const fn = async (key: AccountKey) => {
      const account = ACCOUNTS[key];
      const ctxOpts: Parameters<typeof browser.newContext>[0] = {
        viewport: { width: 1920, height: 1080 },
        locale: 'vi-VN',
      };
      const sf = stateFile(key);
      // App stores auth-store in sessionStorage which Playwright storageState() does NOT persist.
      // Cookies-only cache (refresh_token) cannot restore session reliably → always force fresh login.
      const stateUsable = false;
      if (stateUsable) {
        ctxOpts.storageState = sf;
      }
      const context = await browser.newContext(ctxOpts);
      contexts.push(context);
      const page = await context.newPage();
      await installAuthStorePersistPatch(page, account);
      if (!stateUsable) {
        await loginAndSave(page, context, account, key);
      } else {
        await page.goto('/');
        await page.waitForLoadState('networkidle');
        if (/\/login|\/auth/.test(page.url())) {
          await loginAndSave(page, context, account, key);
        }
      }
      return { page, account };
    };
    await use(fn);
    for (const c of contexts) await c.close().catch(() => {});
  },
});

export { expect } from '@playwright/test';
