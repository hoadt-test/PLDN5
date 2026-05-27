/**
 * Recon FR-IV-06 — Thẩm định hồ sơ TVV.
 * Dùng gotoViaSidebar() để tránh AuthGuard drop-session (BUG-CROSS01-02).
 * Probe nhiều accounts: canbo_tinh (DP), canbo_tw (TW), canbo_bn (BN) để tìm data.
 */
import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { TuVanVienListPage } from '../../fr-iv-01-quan-ly-tvv/pages/TuVanVienListPage';
import * as fs from 'fs';
import * as path from 'path';

test.setTimeout(300_000);

async function probeForAccount(page: any, accountKey: string): Promise<Record<string, any>> {
  const list = new TuVanVienListPage(page);
  const out: Record<string, any> = { accountKey, url: page.url() };
  try {
    await list.gotoViaSidebar();
    await list.waitLoaded();
    out.listUrl = page.url();
  } catch (e: any) {
    out.navError = e?.message || String(e);
    return out;
  }
  out.tabs = await page.evaluate(() =>
    Array.from(document.querySelectorAll('.ant-tabs-tab')).map((t: any) => t.innerText.trim())
  );
  for (const tabName of ['Đang hoạt động', 'Tạm dừng', 'Mới đăng ký', 'Chờ thẩm định', 'Chờ phê duyệt']) {
    await page.locator('.ant-tabs-tab').filter({ hasText: new RegExp(tabName, 'i') }).first().click().catch(() => {});
    await page.waitForLoadState('networkidle', { timeout: 8_000 }).catch(() => {});
    await page.waitForTimeout(800);
    const rowCount = await list.tableRows.count();
    const firstLink = rowCount > 0
      ? await list.tableRows.first().locator('a').first().getAttribute('href').catch(() => null)
      : null;
    out[`tab_${tabName}`] = { rowCount, firstLink };
  }
  return out;
}

async function probeDetail(page: any, detailUrl: string): Promise<Record<string, any>> {
  const out: Record<string, any> = { detailUrl };
  // Navigate via window.location to preserve auth
  await page.evaluate((u: string) => { window.location.href = u; }, detailUrl);
  await page.waitForURL(/\/chuyen-gia-tvv\/[0-9a-f-]{8,}/, { timeout: 20_000 }).catch(() => {});
  await page.waitForLoadState('networkidle', { timeout: 10_000 }).catch(() => {});
  out.atUrl = page.url();
  out.header = await page.evaluate(() => ({
    tabs: Array.from(new Set(Array.from(document.querySelectorAll('.ant-tabs-tab')).map((t: any) => t.innerText.trim()))),
    badges: Array.from(document.querySelectorAll('.ant-tag, .ant-badge-status-text')).map((b: any) => b.innerText.trim()).filter(Boolean).slice(0, 10),
    buttons: Array.from(document.querySelectorAll('button')).map((b: any) => b.innerText.trim()).filter(Boolean).slice(0, 30),
    h1: (document.querySelector('h1, h2') as any)?.innerText?.trim() || '',
  }));
  const tdTab = page.locator('.ant-tabs-tab').filter({ hasText: /Thẩm định/i }).first();
  if (await tdTab.count()) {
    await tdTab.click().catch(() => {});
    await page.waitForTimeout(1500);
    out.thamDinhForm = await page.evaluate(() => {
      const inputs = Array.from(document.querySelectorAll('input, textarea, select')).map((el: any) => ({
        tag: el.tagName,
        type: el.type || '',
        id: el.id || '',
        placeholder: el.placeholder || '',
        role: el.getAttribute('role') || '',
        ariaLabel: el.getAttribute('aria-label') || '',
        className: (el.className?.toString?.() || '').slice(0, 120),
        value: el.value || '',
        disabled: el.disabled || false,
        checked: 'checked' in el ? el.checked : undefined,
      })).slice(0, 80);
      const labels = Array.from(document.querySelectorAll('label')).map((l: any) => l.innerText.trim()).filter(Boolean).slice(0, 60);
      const buttons = Array.from(document.querySelectorAll('button')).map((b: any) => ({
        text: b.innerText.trim(),
        disabled: b.disabled,
      })).filter((b: any) => b.text).slice(0, 40);
      const radios = Array.from(document.querySelectorAll('.ant-radio-wrapper')).map((r: any) => ({
        text: r.innerText.trim(),
        checked: !!r.querySelector('input:checked'),
      })).slice(0, 30);
      const checkboxes = Array.from(document.querySelectorAll('.ant-checkbox-wrapper')).map((c: any) => ({
        text: c.innerText.trim(),
        checked: !!c.querySelector('input:checked'),
      })).slice(0, 30);
      const headings = Array.from(document.querySelectorAll('.ant-card-head-title, .ant-collapse-header, h2, h3, h4, strong, .ant-typography')).map((h: any) => h.innerText?.trim() || '').filter((t: string) => t && t.length < 200).slice(0, 40);
      const tdPane = document.querySelector('.ant-tabs-tabpane-active');
      const tdPaneText = tdPane ? (tdPane as any).innerText.slice(0, 4000) : '';
      return { inputs, labels, buttons, radios, checkboxes, headings, tdPaneText };
    });
  } else {
    out.thamDinhTabMissing = true;
    out.allTabsHere = await page.evaluate(() =>
      Array.from(document.querySelectorAll('.ant-tabs-tab')).map((t: any) => t.innerText.trim())
    );
  }
  return out;
}

test('RECON — Multi-account list probe + detail form', async ({ loggedInAs }) => {
  const findings: Record<string, any> = { timestamp: new Date().toISOString() };

  // Probe list for 3 accounts
  for (const key of ['canbo_tw', 'canbo_tinh', 'canbo_bn'] as const) {
    const { page } = await loggedInAs(key);
    findings[`list_${key}`] = await probeForAccount(page, key);
    await page.context().close().catch(() => {});
  }

  // Find the account + tab that has a TVV in MOI_DANG_KY / CHO_THAM_DINH / DANG_HOAT_DONG
  const PRIORITY_TABS = ['tab_Chờ thẩm định', 'tab_Mới đăng ký', 'tab_Đang hoạt động', 'tab_Chờ phê duyệt', 'tab_Tạm dừng'];
  let targetLink: string | null = null;
  let targetAccount: string | null = null;
  let targetTab: string | null = null;
  for (const key of ['canbo_tw', 'canbo_tinh', 'canbo_bn']) {
    const data = findings[`list_${key}`];
    if (!data) continue;
    for (const t of PRIORITY_TABS) {
      if (data[t]?.firstLink) {
        targetLink = data[t].firstLink;
        targetAccount = key;
        targetTab = t;
        break;
      }
    }
    if (targetLink) break;
  }
  findings.targetAccount = targetAccount;
  findings.targetTab = targetTab;
  findings.targetLink = targetLink;

  if (targetAccount && targetLink) {
    const { page } = await loggedInAs(targetAccount as any);
    const list = new TuVanVienListPage(page);
    await list.gotoViaSidebar();
    await list.waitLoaded();
    const fullUrl = targetLink.startsWith('http') ? targetLink : `http://103.172.236.130:3000${targetLink}`;
    findings.detail = await probeDetail(page, fullUrl);
  }

  fs.writeFileSync(path.join(__dirname, 'recon-findings.json'), JSON.stringify(findings, null, 2), 'utf-8');
  expect(findings.timestamp).toBeTruthy();
});
