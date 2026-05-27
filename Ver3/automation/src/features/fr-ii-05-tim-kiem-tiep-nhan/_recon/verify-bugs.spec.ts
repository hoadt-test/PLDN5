import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { TimKiemTiepNhanPage } from '../pages/TimKiemTiepNhanPage';
import * as fs from 'fs';
import * as path from 'path';

/**
 * Verify script cho từng BUG trong bug_report_fr-ii-05.md.
 * Chạy `npx playwright test --project=fr-ii-05-recon` và đọc console + screenshots.
 * Mỗi test in `[VERIFY-BUG-FR5-XX] CONFIRMED|NOT_REPRO|NEED_REVIEW` + evidence.
 */

const SCREENSHOT_DIR = path.join(
  __dirname,
  '..',
  '..',
  '..',
  '..',
  'src',
  'features',
  'fr-ii-05-tim-kiem-tiep-nhan',
  '_recon',
  'verify-evidence'
);

test.beforeAll(() => {
  if (!fs.existsSync(SCREENSHOT_DIR)) fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
});

test.describe('Verify bugs FR-II-05', () => {
  test.setTimeout(180_000);

  test('BUG-FR5-01 + 08 — Tab Đang xử lý trả trạng thái ngoài whitelist + SLA format', async ({
    loggedInAs,
  }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const p = new TimKiemTiepNhanPage(page);
    await p.navigateViaMenu();
    await p.goToTiepNhanTab();

    const trangThais = await p.getColumnValues('Trạng thái');
    const slas = await p.getColumnValues('SLA / Thời hạn');
    const headers = await p.getHeaderTexts();

    await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'bug-01-08-tab-dang-xu-ly.png'), fullPage: true });

    console.log('\n=== [VERIFY BUG-FR5-01] Trạng thái rows trong tab Đang xử lý ===');
    console.log('Headers:', JSON.stringify(headers));
    console.log('Trạng thái 20 rows đầu:', JSON.stringify(trangThais.slice(0, 20)));
    const forbidden = trangThais.filter((t) => TimKiemTiepNhanPage.isForbiddenTrangThai(t));
    const allowed = trangThais.filter((t) => TimKiemTiepNhanPage.isAllowedTrangThai(t));
    console.log(`Whitelist rows: ${allowed.length} | Forbidden rows: ${forbidden.length}`);
    console.log(`Forbidden breakdown:`, JSON.stringify([...new Set(forbidden)]));
    if (forbidden.length > 0) {
      console.log('[VERIFY-BUG-FR5-01] CONFIRMED — Tab Đang xử lý chứa trạng thái ngoài whitelist');
    } else {
      console.log('[VERIFY-BUG-FR5-01] NOT_REPRO — Tất cả rows đều trong whitelist');
    }

    console.log('\n=== [VERIFY BUG-FR5-08] SLA format ===');
    console.log('SLA 10 rows:', JSON.stringify(slas.slice(0, 10)));
    const datePattern = /\d{2}\/\d{2}\/\d{4}/;
    const nonDateSla = slas.filter((v) => v && !datePattern.test(v));
    if (nonDateSla.length > 0) {
      console.log(`[VERIFY-BUG-FR5-08] CONFIRMED — ${nonDateSla.length}/${slas.length} SLA cells không phải dd/mm/yyyy`);
      console.log('Examples:', JSON.stringify(nonDateSla.slice(0, 3)));
    } else {
      console.log('[VERIFY-BUG-FR5-08] NOT_REPRO — Tất cả SLA đều format dd/mm/yyyy');
    }

    expect(true).toBe(true);
  });

  test('BUG-FR5-02 — API bypass tab=MOI trả records MOI', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    // Gọi trực tiếp API endpoint với token authenticated
    const resp = await page.request
      .get('/api/v1/hoi-daps?tab=MOI&page=1&pageSize=5')
      .catch((e) => ({ status: () => 0, json: async () => ({ err: String(e) }), text: async () => '' } as any));
    const status = resp.status();
    let body: any = null;
    try {
      body = await resp.json();
    } catch {
      body = await resp.text();
    }
    console.log('\n=== [VERIFY BUG-FR5-02] API /api/v1/hoi-daps?tab=MOI ===');
    console.log(`HTTP ${status}`);
    const items: any[] = body?.data || body?.items || body?.result || [];
    console.log(`Total items trả về: ${items.length}`);
    if (items.length > 0) {
      const trangThais = items.map((x) => x.trangThai || x.trang_thai || 'UNKNOWN');
      console.log('Trạng thái items:', JSON.stringify(trangThais));
      const moiItems = items.filter((x) => /^MOI$|^mới$/i.test(x.trangThai || x.trang_thai || ''));
      console.log(`Items với trạng thái MOI: ${moiItems.length}`);
    }
    console.log('\n[VERIFY-BUG-FR5-02] Analysis:');
    console.log('- Nếu endpoint này dùng chung cho FR-II-02 và FR-II-05, "tab=MOI" là hợp lệ cho tab Mới của FR-II-02.');
    console.log('- Chỉ là BUG nếu FR-II-05 có endpoint SCOPE RIÊNG mà không enforce filter cứng.');
    console.log('- Hiện tại app DÙNG CHUNG endpoint — verify lại bug này có đúng scope không.');

    expect(true).toBe(true);
  });

  test('BUG-FR5-03 — Active tab UI không sync với URL sau click', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const p = new TimKiemTiepNhanPage(page);
    await p.navigateViaMenu();

    const urlBefore = page.url();
    const activeBefore = await p.getActiveTabText();
    console.log('\n=== [VERIFY BUG-FR5-03] Click tab "Đang xử lý" ===');
    console.log(`Before: URL=${urlBefore} | active="${activeBefore}"`);

    await p.tabDangXuLy.click();
    // Wait URL sync
    await page.waitForURL(/tab=(dang-xu-ly|DANG_XU_LY)/i, { timeout: 10_000 }).catch(() => {});
    // Give UI extra time to settle
    await page.waitForTimeout(2000);
    await page.waitForLoadState('networkidle', { timeout: 10_000 }).catch(() => {});

    const urlAfter = page.url();
    const activeAfter = await p.getActiveTabText();

    // Dump all tab + active state
    const allTabStates = await page.evaluate(() =>
      Array.from(document.querySelectorAll('.ant-tabs-tab')).map((t) => ({
        text: (t as HTMLElement).innerText.replace(/\s+/g, ' ').trim(),
        active: t.classList.contains('ant-tabs-tab-active'),
      }))
    );

    await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'bug-03-tab-active.png'), fullPage: true });

    console.log(`After : URL=${urlAfter} | active="${activeAfter}"`);
    console.log('All tabs + active state:');
    allTabStates.forEach((t, i) => console.log(`  ${i + 1}. [active=${t.active}] "${t.text}"`));

    const activeDangXuLy = allTabStates.some((t) => t.active && /Đang xử lý/i.test(t.text));
    const activeOther = allTabStates.some((t) => t.active && !/Đang xử lý/i.test(t.text));

    if (/tab=(dang-xu-ly|DANG_XU_LY)/i.test(urlAfter) && !activeDangXuLy) {
      console.log('[VERIFY-BUG-FR5-03] CONFIRMED — URL sync đúng tab=dang-xu-ly nhưng DOM active tab KHÔNG phải "Đang xử lý"');
    } else if (activeDangXuLy) {
      console.log('[VERIFY-BUG-FR5-03] NOT_REPRO — DOM active tab đúng "Đang xử lý"');
    } else {
      console.log('[VERIFY-BUG-FR5-03] NEED_REVIEW — URL + active state không rõ');
    }
    void activeOther;

    expect(true).toBe(true);
  });

  test('BUG-FR5-04 — Không validate tu_ngay > den_ngay (ERR-HD-TK-01)', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const p = new TimKiemTiepNhanPage(page);
    await p.navigateViaMenu();
    await p.goToTiepNhanTab();

    await p.fillFromDate('24/04/2026');
    await p.fillToDate('14/04/2026');

    // Monitor API + inline errors
    let apiFired = false;
    page.on('request', (r) => {
      if (/\/api\/v1\/hoi-daps/i.test(r.url())) apiFired = true;
    });
    await p.clickSearch();
    await page.waitForTimeout(2500);

    const errInline = await page
      .locator('.ant-form-item-explain-error, .ant-form-item-has-error, [role="alert"]')
      .allInnerTexts()
      .catch(() => []);
    const toasts = await page.locator('.ant-message, .ant-notification-notice').allInnerTexts().catch(() => []);

    await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'bug-04-date-validation.png'), fullPage: true });

    console.log('\n=== [VERIFY BUG-FR5-04] tu=24/04, den=14/04 ===');
    console.log(`API fired: ${apiFired}`);
    console.log(`Inline errors: ${JSON.stringify(errInline)}`);
    console.log(`Toasts: ${JSON.stringify(toasts)}`);

    const hasValidationMsg = [...errInline, ...toasts].some((t) =>
      /ngày bắt đầu|ngày kết thúc|phải trước|phải nhỏ|nhỏ hơn/i.test(t)
    );
    if (!hasValidationMsg && apiFired) {
      console.log('[VERIFY-BUG-FR5-04] CONFIRMED — Form submit với invalid date, KHÔNG có ERR-HD-TK-01 message');
    } else if (hasValidationMsg) {
      console.log('[VERIFY-BUG-FR5-04] NOT_REPRO — Có validation message');
    } else {
      console.log('[VERIFY-BUG-FR5-04] NEED_REVIEW — Form không submit nhưng cũng không có message rõ');
    }

    expect(true).toBe(true);
  });

  test('BUG-FR5-05 — Datepicker accept invalid date 32/13/2026', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const p = new TimKiemTiepNhanPage(page);
    await p.navigateViaMenu();
    await p.goToTiepNhanTab();

    await p.fromDateInput.click();
    await p.fromDateInput.fill('32/13/2026');
    await page.keyboard.press('Tab');
    await page.waitForTimeout(500);
    const valAfter = await p.fromDateInput.inputValue();

    await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'bug-05-invalid-date.png'), fullPage: true });

    console.log('\n=== [VERIFY BUG-FR5-05] Input "32/13/2026" ===');
    console.log(`Value sau Tab: "${valAfter}"`);

    if (valAfter === '32/13/2026') {
      console.log('[VERIFY-BUG-FR5-05] CONFIRMED — Datepicker accept invalid date as-is');
    } else if (valAfter === '') {
      console.log('[VERIFY-BUG-FR5-05] NOT_REPRO — Datepicker tự clear invalid date');
    } else {
      console.log(`[VERIFY-BUG-FR5-05] PARTIAL — Datepicker đổi "32/13/2026" → "${valAfter}" (transform)`);
    }

    expect(true).toBe(true);
  });

  test('BUG-FR5-06 — FTS keyword "Test" match visible fields', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const p = new TimKiemTiepNhanPage(page);
    await p.navigateViaMenu();
    await p.goToTiepNhanTab();

    await p.typeKeyword('Test');
    await p.clickSearch();
    await page.waitForTimeout(1500);

    const rows = await p.getRowsData();
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'bug-06-fts-test.png'), fullPage: true });
    console.log('\n=== [VERIFY BUG-FR5-06] FTS "Test" ===');
    console.log(`Rows trả về: ${rows.length}`);
    if (rows.length === 0) {
      console.log('[VERIFY-BUG-FR5-06] NOT_REPRO (dataset) — Không có rows với "Test" ở tab Đang xử lý');
    } else {
      const visibleMatches = rows.filter((r) =>
        (r.maHd + ' ' + r.tieuDe + ' ' + r.linhVuc + ' ' + r.nguoiGui).toLowerCase().includes('test')
      );
      console.log(`Rows có "test" trong visible fields: ${visibleMatches.length}/${rows.length}`);
      if (visibleMatches.length === 0) {
        console.log('[VERIFY-BUG-FR5-06] CONFIRMED (soft) — FTS match full noi_dung nhưng visible fields không chứa keyword');
        console.log('Note: Có thể do noi_dung bị truncate 200; cần DB access verify full text.');
      } else {
        console.log('[VERIFY-BUG-FR5-06] NOT_REPRO — ≥1 row visible match');
      }
    }

    expect(true).toBe(true);
  });

  test('BUG-FR5-07 — Schema bảng thiếu cột "Người phân công"', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const p = new TimKiemTiepNhanPage(page);
    await p.navigateViaMenu();
    await p.goToTiepNhanTab();

    const headers = await p.getHeaderTexts();
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'bug-07-schema.png'), fullPage: true });

    console.log('\n=== [VERIFY BUG-FR5-07] Schema bảng ===');
    console.log('Headers actual:', JSON.stringify(headers));
    console.log('SRS FR-II-05 Outputs yêu cầu: id, ma_hoi_dap, noi_dung, ten_linh_vuc, nguoi_phan_cong, trang_thai, ngay_tao, deadline_sla, total_count');

    const hasNguoiPhanCong = headers.some((h) => /người phân công/i.test(h));
    const hasNguoiGui = headers.some((h) => /người gửi/i.test(h));
    if (!hasNguoiPhanCong && hasNguoiGui) {
      console.log('[VERIFY-BUG-FR5-07] CONFIRMED — Bảng có "Người gửi" thay cho "Người phân công" (sai SRS FR-II-05)');
    } else if (hasNguoiPhanCong) {
      console.log('[VERIFY-BUG-FR5-07] NOT_REPRO — Cột "Người phân công" có trong bảng');
    } else {
      console.log('[VERIFY-BUG-FR5-07] NEED_REVIEW — Không có cả "Người gửi" lẫn "Người phân công"');
    }

    expect(true).toBe(true);
  });
});
