/**
 * Verification spec for the 6 FAILs reported in baseline v1.0.
 * Each test dumps actual app state to console so we can decide
 * "true bug" vs "spec/test issue".
 *
 * Lives in `_verify/` (separate Playwright project) so it doesn't
 * affect the FR-II-03 baseline.
 */
import { test } from '../../../shared/fixtures/auth-fixture';
import { LoginPage } from '../../../shared/pages/LoginPage';
import { HoiDapListPage } from '../pages/HoiDapListPage';

async function freshLoginAndOpenList(page: any, account: any) {
  await new LoginPage(page).loginFull(account);
  const list = new HoiDapListPage(page);
  await list.navHoiDapButton.waitFor({ state: 'visible', timeout: 30_000 });
  await list.navHoiDapButton.click();
  await page.waitForURL(/\/hoi-dap/);
  await page.waitForLoadState('networkidle');
  await list.waitTableReady();
  return list;
}

async function dumpActionBar(page: any, label: string) {
  await page.waitForLoadState('networkidle');
  await page.waitForFunction(
    () => /Chi tiết Hỏi đáp/i.test(document.querySelector('h1, h2, h3, h4, h5')?.textContent || ''),
    { timeout: 10_000 }
  ).catch(() => {});
  const data = await page.evaluate(() => {
    const heading = Array.from(document.querySelectorAll('h1, h2, h3, h4, h5')).find((el: any) =>
      /Chi tiết Hỏi đáp/i.test(el.innerText || '')
    ) as HTMLElement | undefined;
    const headingText = heading?.innerText || '';
    const headerRow = heading?.parentElement;
    const allowedStatuses = ['Mới', 'Tiếp nhận', 'Đang xử lý', 'Chờ phê duyệt', 'Đã duyệt', 'Công khai', 'Hoàn thành', 'Hủy'];
    let status = '';
    if (headerRow) {
      const els = Array.from(headerRow.querySelectorAll('*')) as HTMLElement[];
      for (const el of els) {
        if (el.closest('.ant-steps, [class*="stepper"]')) continue;
        const t = (el.innerText || '').trim();
        if (allowedStatuses.includes(t)) { status = t; break; }
      }
    }
    const buttons = (Array.from(document.querySelectorAll('main button, [class*="page-header"] button')) as HTMLElement[])
      .filter((b) => b.offsetParent !== null && (b.innerText || '').trim().length > 0)
      .map((b) => ({
        text: (b.innerText || '').trim().replace(/\s+/g, ' ').slice(0, 40),
        variant: ((b.className || '').toString().match(/ant-btn-(primary|default|dashed|danger|link|text)/g) || []).join(' '),
        disabled: b.hasAttribute('disabled'),
      }));
    return { url: location.href, headingText, status, buttons };
  });
  console.log(`\n=== ${label} ===`);
  console.log('URL:', data.url);
  console.log('HEADING:', data.headingText);
  console.log('STATUS_BADGE:', data.status);
  console.log('ACTION_BAR_BUTTONS:');
  for (const b of data.buttons) console.log('  -', JSON.stringify(b));
}

test('VERIFY TC-003 — DANG_XU_LY thật sự ẩn nút Tiếp nhận?', async ({ loggedInAs }) => {
  const { page, account } = await loggedInAs('canbo_tinh');
  const list = await freshLoginAndOpenList(page, account);
  await list.selectTab('Tất cả');
  const rows = await list.getRows();
  const dxl = rows.find((r) => r.trangThai === 'Đang xử lý');
  if (!dxl) {
    console.log('NO_DANG_XU_LY_ROW. Distribution:', JSON.stringify(rows.map((r) => r.trangThai)));
    return;
  }
  await list.openRowByCode(dxl.maHd);
  await dumpActionBar(page, `TC-003 — HD ${dxl.maHd} state=DANG_XU_LY`);
});

test('VERIFY TC-009 — Click [Tiếp nhận] thật sự đổi state?', async ({ loggedInAs }) => {
  const { page, account } = await loggedInAs('canbo_tinh');
  const list = await freshLoginAndOpenList(page, account);
  await list.selectTab('Tất cả');
  const rows = await list.getRows();
  const moi = rows.find((r) => r.trangThai === 'Mới');
  if (!moi) {
    console.log('NO_MOI_ROW. Distribution:', JSON.stringify(rows.map((r) => r.trangThai)));
    return;
  }
  await list.openRowByCode(moi.maHd);
  await dumpActionBar(page, `TC-009 BEFORE click — HD ${moi.maHd}`);

  const tn = page.locator('button').filter({ hasText: /^Tiếp nhận$/i }).first();
  if (!(await tn.count())) {
    console.log('NO_TIEPNHAN_BUTTON visible at this point — abort click');
    return;
  }
  await tn.click();
  await page.waitForTimeout(2500);

  // Check modal / popconfirm
  const popconfirm = await page.locator('.ant-popover:visible, .ant-modal:visible').count();
  console.log('POPCONFIRM_OPEN:', popconfirm);
  if (popconfirm) {
    const yes = page.locator('.ant-popover button, .ant-modal button')
      .filter({ hasText: /^(OK|Đồng ý|Xác nhận|Tiếp nhận|Có)$/i }).first();
    if (await yes.count()) {
      console.log('CLICKING confirm button');
      await yes.click();
      await page.waitForTimeout(2000);
    }
  }
  await dumpActionBar(page, `TC-009 AFTER click — HD ${moi.maHd}`);
});

test('VERIFY TC-012 + TC-026 — TW vào HD đơn vị khác, action-bar?', async ({ loggedInAs }) => {
  // Step 1: as canbo_tinh, find an MOI HD owned by Sở TP HN
  const { page: pageDp, account: accDp } = await loggedInAs('canbo_tinh');
  const listDp = await freshLoginAndOpenList(pageDp, accDp);
  await listDp.selectTab('Tất cả');
  const dpRows = await listDp.getRows();
  const dpMoi = dpRows.find((r) => r.trangThai === 'Mới' && r.detailHref);
  if (!dpMoi) {
    console.log('NO_MOI_OWNED_BY_DP — abort');
    return;
  }
  console.log('DP_MOI:', JSON.stringify(dpMoi));

  // Step 2: as canbo_tw, find MOI HD owned by ANY don_vi (not Cuc BTTP)
  const { page: pageTw, account: accTw } = await loggedInAs('canbo_tw');
  const listTw = await freshLoginAndOpenList(pageTw, accTw);
  await listTw.selectTab('Tất cả');
  const twRows = await listTw.getRows();
  console.log('TW_TOTAL_ROWS:', twRows.length);
  console.log('TW_STATUS_DIST:', JSON.stringify(
    Array.from(twRows.reduce((m: Map<string, number>, r) => m.set(r.trangThai, (m.get(r.trangThai) || 0) + 1), new Map<string, number>()).entries())
  ));
  const twMoi = twRows.find((r) => r.trangThai === 'Mới' && r.detailHref);
  if (!twMoi) {
    console.log('TW does NOT see any MOI row — bug or empty list');
    return;
  }
  // Check if TW sees the same HD as DP
  const sameSet = twRows.filter((r) => r.maHd === dpMoi.maHd);
  console.log(`TW sees DP's HD ${dpMoi.maHd}?`, sameSet.length > 0 ? 'YES' : 'NO');

  // Open the FIRST MOI TW sees and dump action-bar
  await listTw.openRowByCode(twMoi.maHd);
  await dumpActionBar(pageTw, `TC-012/026 — TW opened MOI ${twMoi.maHd}`);
});

test('VERIFY TC-030 — UUID giả: app render gì?', async ({ loggedInAs }) => {
  const { page, account } = await loggedInAs('canbo_tinh');
  await freshLoginAndOpenList(page, account); // pre-warm session
  const fakeUuid = '11111111-2222-3333-4444-555555555555';
  await page.goto(`/hoi-dap/${fakeUuid}`);
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(2000);
  const data = await page.evaluate(() => {
    return {
      url: location.href,
      headings: (Array.from(document.querySelectorAll('h1, h2, h3, h4, h5')) as HTMLElement[])
        .map((el) => el.innerText.trim()).filter(Boolean).slice(0, 5),
      bodyText: (document.body.innerText || '').slice(0, 500),
      toasts: (Array.from(document.querySelectorAll('.ant-message, .ant-notification-notice, [role="alert"]')) as HTMLElement[])
        .map((el) => el.innerText.trim()).filter(Boolean),
    };
  });
  console.log('\n=== TC-030 — Fake UUID ===');
  console.log('URL:', data.url);
  console.log('HEADINGS:', data.headings);
  console.log('TOASTS:', data.toasts);
  console.log('BODY_TEXT (first 500):', data.bodyText);
});

test('VERIFY TC-035 — Sau Tiếp nhận, action-bar có gì?', async ({ loggedInAs }) => {
  const { page, account } = await loggedInAs('canbo_tinh');
  const list = await freshLoginAndOpenList(page, account);
  await list.selectTab('Tất cả');
  const rows = await list.getRows();
  const moi = rows.find((r) => r.trangThai === 'Mới');
  if (!moi) {
    console.log('NO_MOI_ROW available — abort');
    return;
  }
  await list.openRowByCode(moi.maHd);
  await dumpActionBar(page, `TC-035 BEFORE — HD ${moi.maHd}`);

  const tn = page.locator('button').filter({ hasText: /^Tiếp nhận$/i }).first();
  if (!(await tn.count())) {
    console.log('NO_TIEPNHAN_BUTTON — abort');
    return;
  }
  await tn.click();
  await page.waitForTimeout(2500);
  // confirm popover if any
  const popconfirm = await page.locator('.ant-popover:visible, .ant-modal:visible').count();
  if (popconfirm) {
    const yes = page.locator('.ant-popover button, .ant-modal button')
      .filter({ hasText: /^(OK|Đồng ý|Xác nhận|Tiếp nhận|Có)$/i }).first();
    if (await yes.count()) await yes.click();
    await page.waitForTimeout(2000);
  }
  await dumpActionBar(page, `TC-035 AFTER — HD ${moi.maHd}`);
});
