/**
 * Recon FR-IV-09 — thu locators của SCR-IV-03 Tab "Đánh giá".
 * Navigate via sidebar (proven working pattern from FR-IV-01).
 */
import { test, expect } from '../../../shared/fixtures/auth-fixture';
import * as fs from 'fs';
import * as path from 'path';

const OUT = path.join(__dirname, 'recon-findings.json');

test.setTimeout(240_000);

test('RECON — SCR-IV-03 Tab Đánh giá', async ({ loggedInAs }) => {
  const { page } = await loggedInAs('canbo_tinh');
  const findings: Record<string, unknown> = {
    timestamp: new Date().toISOString(),
    loginUser: 'canbo_tinh',
    postLoginUrl: page.url(),
  };

  await page.waitForLoadState('networkidle', { timeout: 20_000 }).catch(() => {});
  await page.waitForTimeout(2000);

  // Click sidebar TVV menu (parent)
  const tvvNav = page
    .locator('a, button, .ant-menu-item, .ant-menu-submenu-title')
    .filter({ hasText: /Tư vấn viên|Chuyên gia|TVV|Mạng lưới/i })
    .first();
  if (await tvvNav.count()) {
    await tvvNav.click().catch(() => {});
    await page.waitForTimeout(1200);
  }
  // Click child "Quản lý ... tư vấn viên"
  const tvvSub = page
    .locator('a, .ant-menu-item, button')
    .filter({ hasText: /Quản lý.*(chuyên gia|tư vấn viên|TVV)|Danh sách.*(chuyên gia|tư vấn viên|TVV)/i })
    .first();
  if (await tvvSub.count()) {
    await tvvSub.click().catch(() => {});
    await page.waitForLoadState('networkidle', { timeout: 15_000 }).catch(() => {});
    await page.waitForTimeout(1500);
  }
  findings.listUrl = page.url();
  await page.screenshot({ path: path.join(__dirname, 'list.png'), fullPage: true }).catch(() => {});

  const listProbe = await page.evaluate(() => ({
    tabs: Array.from(document.querySelectorAll('.ant-tabs-tab')).map((t) => (t as HTMLElement).innerText.trim()),
    tableHeaders: Array.from(document.querySelectorAll('.ant-table-thead th')).map((th) => (th as HTMLElement).innerText.trim()),
    rowCount: document.querySelectorAll('.ant-table-tbody > tr:not(.ant-table-measure-row):not(.ant-table-placeholder)').length,
    firstRowLinks: Array.from(document.querySelectorAll('.ant-table-tbody > tr:not(.ant-table-placeholder):first-of-type a'))
      .map((a) => ({ text: (a as HTMLElement).innerText.trim(), href: (a as HTMLAnchorElement).href })),
  }));
  findings.list = listProbe;

  // Click first TVV link (try row Họ tên link first, fallback to any link in row)
  const hotenLink = page.locator('.ant-table-tbody > tr:not(.ant-table-placeholder) td a').first();
  const viewBtn = page.locator('.ant-table-tbody > tr:not(.ant-table-placeholder)').first().locator('button, a').filter({ hasText: /Xem|Chi tiết/i }).first();
  if (await hotenLink.count()) {
    await hotenLink.click().catch(() => {});
  } else if (await viewBtn.count()) {
    await viewBtn.click().catch(() => {});
  } else {
    // fallback: click first cell with text
    await page.locator('.ant-table-tbody > tr:not(.ant-table-placeholder) td:nth-child(3), .ant-table-tbody > tr:not(.ant-table-placeholder) td:nth-child(4)').first().click().catch(() => {});
  }
  await page.waitForURL(/\/chuyen-gia-tvv\/[0-9a-f-]{8,}/, { timeout: 20_000 }).catch(() => {});
  await page.waitForLoadState('networkidle', { timeout: 15_000 }).catch(() => {});
  // Wait for detail page tabs to render (Hồ sơ / Năng lực / Đánh giá...)
  await page.waitForSelector('.ant-tabs-tab:has-text("Hồ sơ"), .ant-tabs-tab:has-text("Đánh giá")', { timeout: 20_000 }).catch(() => {});
  await page.waitForTimeout(1800);
  findings.detailUrl = page.url();
  await page.screenshot({ path: path.join(__dirname, 'detail-default-tab.png'), fullPage: true }).catch(() => {});

  const detailGeneric = await page.evaluate(() => ({
    tabs: Array.from(new Set(Array.from(document.querySelectorAll('.ant-tabs-tab')).map((t) => (t as HTMLElement).innerText.trim()))),
    headerText: (document.querySelector('h1, h2, [class*="page-title"]') as HTMLElement | null)?.innerText?.trim() || '',
    badges: Array.from(document.querySelectorAll('.ant-tag, .ant-badge-status-text')).map((b) => (b as HTMLElement).innerText.trim()).filter(Boolean).slice(0, 20),
    actionButtons: Array.from(document.querySelectorAll('button')).map((b) => (b as HTMLElement).innerText.trim()).filter(Boolean).slice(0, 40),
  }));
  findings.detailGeneric = detailGeneric;

  const tabDG = page.locator('.ant-tabs-tab').filter({ hasText: /Đánh giá/i }).first();
  const tabFound = await tabDG.count();
  findings.tabDanhGiaFound = tabFound;

  if (tabFound) {
    await tabDG.click().catch(() => {});
    await page.waitForTimeout(2500);
    await page.waitForLoadState('networkidle', { timeout: 10_000 }).catch(() => {});
    await page.screenshot({ path: path.join(__dirname, 'detail-tab-danh-gia.png'), fullPage: true }).catch(() => {});

    const dgProbe = await page.evaluate(() => {
      const activePanel = document.querySelector('.ant-tabs-tabpane-active') as HTMLElement | null;
      return {
        activePanelFound: !!activePanel,
        panelHtmlExcerpt: activePanel ? activePanel.innerHTML.slice(0, 18000) : '',
        h: Array.from(activePanel?.querySelectorAll('h1, h2, h3, h4, h5') || []).map((h) => (h as HTMLElement).innerText.trim()),
        sectionTexts: activePanel ? (activePanel.innerText || '').split('\n').map((s) => s.trim()).filter(Boolean).slice(0, 100) : [],
        buttonsInPanel: Array.from(activePanel?.querySelectorAll('button') || []).map((b) => (b as HTMLElement).innerText.trim()).filter(Boolean),
        inputsInPanel: Array.from(activePanel?.querySelectorAll('input, textarea') || []).map((e) => ({
          tag: e.tagName,
          placeholder: (e as HTMLInputElement).placeholder || '',
          name: (e as HTMLInputElement).name || '',
          type: (e as HTMLInputElement).type || '',
          max: (e as HTMLInputElement).max || '',
          min: (e as HTMLInputElement).min || '',
        })),
        selectsInPanel: Array.from(activePanel?.querySelectorAll('.ant-select, select') || []).map((e) => (e as HTMLElement).innerText.trim().slice(0, 120)),
        ratesInPanel: Array.from(activePanel?.querySelectorAll('.ant-rate, [class*="rate" i], [class*="rating" i]') || []).length,
        ratesAttrs: Array.from(activePanel?.querySelectorAll('.ant-rate') || []).map((r) => ({
          classes: (r as HTMLElement).className,
          count: (r as HTMLElement).querySelectorAll('li, .ant-rate-star').length,
        })),
        progressBars: Array.from(activePanel?.querySelectorAll('.ant-progress') || []).map((p) => ({
          text: (p as HTMLElement).innerText.trim(),
          title: (p.querySelector('.ant-progress-text') as HTMLElement | null)?.innerText || '',
        })),
        pagination: (activePanel?.querySelector('.ant-pagination') as HTMLElement | null)?.innerText?.trim() || '',
        emptyHint: (activePanel?.querySelector('.ant-empty-description') as HTMLElement | null)?.innerText?.trim() || '',
      };
    });
    findings.danhGiaTab = { ...dgProbe, panelHtmlExcerpt: '(trimmed)' };

    // Click "Gửi đánh giá" button → recon modal
    const btnGui = page.locator('.ant-tabs-tabpane-active button').filter({ hasText: /^Gửi đánh giá$/i }).first();
    if (await btnGui.count()) {
      await btnGui.click().catch(() => {});
      await page.waitForTimeout(1500);
      await page.screenshot({ path: path.join(__dirname, 'modal-gui-danh-gia.png'), fullPage: true }).catch(() => {});

      const modalProbe = await page.evaluate(() => {
        const modal = document.querySelector('.ant-modal-content, .ant-drawer-body, [role="dialog"]') as HTMLElement | null;
        if (!modal) return { modalFound: false };
        return {
          modalFound: true,
          title: (modal.querySelector('.ant-modal-title, .ant-drawer-title') as HTMLElement | null)?.innerText?.trim() || '',
          labels: Array.from(modal.querySelectorAll('label, .ant-form-item-label label')).map((l) => (l as HTMLElement).innerText.trim()).filter(Boolean),
          inputs: Array.from(modal.querySelectorAll('input, textarea')).map((e) => ({
            tag: e.tagName,
            placeholder: (e as HTMLInputElement).placeholder || '',
            name: (e as HTMLInputElement).name || '',
            type: (e as HTMLInputElement).type || '',
            disabled: (e as HTMLInputElement).disabled || false,
            maxlength: (e as HTMLInputElement).maxLength || null,
          })),
          selects: Array.from(modal.querySelectorAll('.ant-select')).map((e, i) => ({
            idx: i,
            placeholder: (e.querySelector('.ant-select-selection-placeholder') as HTMLElement | null)?.innerText || '',
            text: (e as HTMLElement).innerText.trim().slice(0, 120),
          })),
          rates: Array.from(modal.querySelectorAll('.ant-rate')).map((r, i) => ({
            idx: i,
            count: (r as HTMLElement).querySelectorAll('li, .ant-rate-star').length,
            disabled: (r as HTMLElement).classList.contains('ant-rate-disabled'),
          })),
          buttons: Array.from(modal.querySelectorAll('button')).map((b) => (b as HTMLElement).innerText.trim()).filter(Boolean),
          formItemTexts: Array.from(modal.querySelectorAll('.ant-form-item')).map((fi) => (fi as HTMLElement).innerText.trim().replace(/\s+/g, ' ').slice(0, 200)),
          htmlExcerpt: modal.innerHTML.slice(0, 15000),
        };
      });
      findings.modalGuiDanhGia = modalProbe;
    }
  }

  fs.writeFileSync(OUT, JSON.stringify(findings, null, 2), 'utf-8');
  console.log('\nRECON findings saved to', OUT);
  expect(typeof findings.detailUrl).toBe('string');
});
