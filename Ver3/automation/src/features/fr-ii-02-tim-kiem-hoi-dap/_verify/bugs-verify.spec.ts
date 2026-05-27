import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { HoiDapSearchPage } from '../pages/HoiDapSearchPage';
import { ApiMonitor } from '../../../shared/utils/api-monitor';
import * as fs from 'fs';
import * as path from 'path';

/**
 * Bug Verification Suite — FR-II-02
 *
 * Mục đích: xác nhận từng bug trong bug_report_fr-ii-02.md có thực sự là bug hay do test design.
 * Mỗi test ghi evidence (screenshot + verdict JSON) vào ./evidence/ để user review.
 *
 * Verdict values:
 *  - CONFIRMED: quan sát khớp với bug report → đây là app bug thật.
 *  - NOT_A_BUG: app behavior đúng — bug report sai (do test design).
 *  - INCONCLUSIVE: không đủ dữ liệu / môi trường để verify.
 *  - PARTIAL: một phần đúng, một phần không.
 */

const EVIDENCE_DIR = path.join(__dirname, 'evidence');
if (!fs.existsSync(EVIDENCE_DIR)) fs.mkdirSync(EVIDENCE_DIR, { recursive: true });

interface Verdict {
  bugId: string;
  severity: string;
  title: string;
  verdict: 'CONFIRMED' | 'NOT_A_BUG' | 'INCONCLUSIVE' | 'PARTIAL';
  observed: string;
  expected: string;
  evidence: string[];
  notes?: string;
}

const verdicts: Verdict[] = [];

async function writeVerdicts() {
  const out = path.join(EVIDENCE_DIR, 'verdicts.json');
  fs.writeFileSync(out, JSON.stringify(verdicts, null, 2), 'utf-8');
  const md = ['# Bug Verification Results\n', `Ngày verify: ${new Date().toISOString()}\n`];
  for (const v of verdicts) {
    md.push(`## ${v.bugId} — ${v.verdict}`);
    md.push(`**Title:** ${v.title}`);
    md.push(`**Severity:** ${v.severity}`);
    md.push(`**Verdict:** \`${v.verdict}\``);
    md.push(`**Observed:** ${v.observed}`);
    md.push(`**Expected:** ${v.expected}`);
    if (v.notes) md.push(`**Notes:** ${v.notes}`);
    md.push(`**Evidence:** ${v.evidence.map((e) => `\`${e}\``).join(', ')}\n`);
  }
  fs.writeFileSync(path.join(EVIDENCE_DIR, 'verification_report.md'), md.join('\n'), 'utf-8');
}

test.afterAll(async () => {
  await writeVerdicts();
});

test.describe('VERIFY FR-II-02 bugs', () => {
  test('VERIFY BUG-FR2-02-12 — Ngang cấp BN/ĐP cùng thấy HD (Critical)', async ({ loggedInAs }) => {
    const { page: pBn } = await loggedInAs('canbo_bn');
    const listBn = new HoiDapSearchPage(pBn);
    await listBn.navigateViaMenu();
    await listBn.selectTab('Tất cả');
    await listBn.waitTableReady();
    const rowsBn = await listBn.getRowsData();
    const idsBn = new Set(rowsBn.map((r) => r.maHd).filter(Boolean));
    const shotBn = path.join(EVIDENCE_DIR, 'bug12-canbo_bn.png');
    await pBn.screenshot({ path: shotBn, fullPage: true });

    const { page: pDp } = await loggedInAs('canbo_tinh');
    const listDp = new HoiDapSearchPage(pDp);
    await listDp.navigateViaMenu();
    await listDp.selectTab('Tất cả');
    await listDp.waitTableReady();
    const rowsDp = await listDp.getRowsData();
    const idsDp = new Set(rowsDp.map((r) => r.maHd).filter(Boolean));
    const shotDp = path.join(EVIDENCE_DIR, 'bug12-canbo_tinh.png');
    await pDp.screenshot({ path: shotDp, fullPage: true });

    const overlap = [...idsBn].filter((id) => idsDp.has(id));

    const verdict: Verdict = {
      bugId: 'BUG-FR2-02-12',
      severity: 'Critical',
      title: 'Ngang cấp BN/ĐP cùng thấy HD',
      verdict:
        idsBn.size === 0 || idsDp.size === 0
          ? 'INCONCLUSIVE'
          : overlap.length > 0
            ? 'CONFIRMED'
            : 'NOT_A_BUG',
      observed: `BN (canbo_bn/Bộ KH-ĐT): ${idsBn.size} HD; ĐP (canbo_tinh/Sở TP HN): ${idsDp.size} HD; overlap: ${overlap.length} HD (${overlap.slice(0, 5).join(', ')}${overlap.length > 5 ? '...' : ''})`,
      expected: 'overlap = 0 (ngang cấp không thấy nhau theo BR-AUTH-03/08)',
      evidence: [shotBn, shotDp],
      notes:
        overlap.length > 0
          ? `Vi phạm BR-AUTH-03/08. Cần BE verify query có filter WHERE don_vi_id = session.don_vi_id`
          : undefined,
    };
    verdicts.push(verdict);
    expect.soft(verdict.verdict !== 'INCONCLUSIVE', verdict.observed).toBe(true);
  });

  test('VERIFY BUG-FR2-02-13 — QTHT thấy nút Thêm mới (High)', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('qtht_tw');
    const list = new HoiDapSearchPage(page);
    await list.navigateViaMenu();
    await list.selectTab('Tất cả');
    await list.waitTableReady();
    const addCount = await list.addNewButton.count();
    const addVisible = addCount > 0 && (await list.addNewButton.isVisible().catch(() => false));
    const shot = path.join(EVIDENCE_DIR, 'bug13-qtht.png');
    await page.screenshot({ path: shot, fullPage: true });

    verdicts.push({
      bugId: 'BUG-FR2-02-13',
      severity: 'High',
      title: 'QTHT thấy nút [Thêm mới]',
      verdict: addVisible ? 'CONFIRMED' : 'NOT_A_BUG',
      observed: `QTHT (qtht_tw) load SCR-II-01: số nút "Thêm mới" = ${addCount}, visible = ${addVisible}`,
      expected: 'QTHT có quyền R only (permission matrix HOI_DAP=R) → không thấy nút Thêm mới',
      evidence: [shot],
    });
  });

  test('VERIFY BUG-FR2-02-11 — TW scope ≥ BN scope (High)', async ({ loggedInAs }) => {
    const { page: pTw } = await loggedInAs('canbo_tw');
    const listTw = new HoiDapSearchPage(pTw);
    await listTw.navigateViaMenu();
    await listTw.selectTab('Tất cả');
    await listTw.waitTableReady();
    const twCount = await listTw.getRowCount();
    const shotTw = path.join(EVIDENCE_DIR, 'bug11-canbo_tw.png');
    await pTw.screenshot({ path: shotTw, fullPage: true });

    const { page: pBn } = await loggedInAs('canbo_bn');
    const listBn = new HoiDapSearchPage(pBn);
    await listBn.navigateViaMenu();
    await listBn.selectTab('Tất cả');
    await listBn.waitTableReady();
    const bnCount = await listBn.getRowCount();
    const shotBn = path.join(EVIDENCE_DIR, 'bug11-canbo_bn.png');
    await pBn.screenshot({ path: shotBn, fullPage: true });

    const pass = twCount >= bnCount;
    verdicts.push({
      bugId: 'BUG-FR2-02-11',
      severity: 'High',
      title: 'TW scope < BN scope',
      verdict: pass ? 'NOT_A_BUG' : 'CONFIRMED',
      observed: `canbo_tw: ${twCount} rows (page 1); canbo_bn: ${bnCount} rows (page 1)`,
      expected: 'TW scope ≥ BN scope (BR-AUTH-04 "TW thấy toàn bộ TW+BN+ĐP")',
      evidence: [shotTw, shotBn],
      notes:
        'Note: so sánh chỉ trên page 1 (20/page). Để verify chính xác cần so sánh total_count qua API/pagination.',
    });
  });

  test('VERIFY BUG-FR2-02-03 — Dropdown filter Lĩnh vực không apply (Critical)', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new HoiDapSearchPage(page);
    await list.navigateViaMenu();
    await list.selectTab('Tất cả');
    await list.waitTableReady();

    const api = new ApiMonitor(page);
    api.start();
    await list.selectLinhVuc('Hành chính');
    await list.clickSearch();
    await list.waitTableReady();
    api.stop();

    const values = await list.getColumnValues('Lĩnh vực PL');
    const shot = path.join(EVIDENCE_DIR, 'bug03-linh-vuc.png');
    await page.screenshot({ path: shot, fullPage: true });

    const unique = [...new Set(values)];
    const nonHanhChinh = values.filter((v) => !v.toLowerCase().includes('hành chính'));
    const allHanhChinh = nonHanhChinh.length === 0 && values.length > 0;

    verdicts.push({
      bugId: 'BUG-FR2-02-03',
      severity: 'Critical',
      title: 'Dropdown Lĩnh vực không apply filter',
      verdict:
        values.length === 0
          ? 'INCONCLUSIVE'
          : allHanhChinh
            ? 'NOT_A_BUG'
            : 'CONFIRMED',
      observed: `Sau khi chọn Lĩnh vực="Hành chính": ${values.length} rows, unique values = [${unique.join(', ')}], ${nonHanhChinh.length} rows không phải Hành chính`,
      expected: 'Tất cả rows phải có lĩnh vực = "Hành chính"',
      evidence: [shot],
      notes:
        api.get4xx().length + api.get5xx().length > 0
          ? `API errors: ${api.summary().slice(0, 300)}`
          : undefined,
    });
  });

  test('VERIFY BUG-FR2-02-05 — tu_ngay > den_ngay không chặn (High)', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new HoiDapSearchPage(page);
    await list.navigateViaMenu();
    await list.selectTab('Tất cả');

    await list.fillFromDate('20/04/2026');
    await list.fillToDate('01/04/2026');
    await list.clickSearch();
    await list.waitTableReady();

    const toasts = await list.getToastErrors();
    const inlineErrCount = await page
      .locator('text=/ngày.*(trước|sau)|from.*to|end.*before|bắt đầu/i')
      .count();
    const rowCount = await list.getRowCount();
    const shot = path.join(EVIDENCE_DIR, 'bug05-date-validation.png');
    await page.screenshot({ path: shot, fullPage: true });

    const hasValidation = toasts.length > 0 || inlineErrCount > 0;
    const blocked = hasValidation || rowCount === 0;

    verdicts.push({
      bugId: 'BUG-FR2-02-05',
      severity: 'High',
      title: 'Date validation tu>den không chặn',
      verdict: blocked ? 'NOT_A_BUG' : 'CONFIRMED',
      observed: `tu=20/04/2026, den=01/04/2026: toasts=${toasts.length}, inline errors=${inlineErrCount}, rows returned=${rowCount}`,
      expected: 'ERR-HD-TK-01 "Ngày bắt đầu phải trước ngày kết thúc" — chặn request hoặc trả empty',
      evidence: [shot],
    });
  });

  test('VERIFY BUG-FR2-02-01 — FTS unaccent + case-insensitive (High)', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new HoiDapSearchPage(page);
    await list.navigateViaMenu();
    await list.selectTab('Tất cả');

    // Bước 1: search "Test" → baseline
    await list.typeKeyword('Test');
    await list.clickSearch();
    await list.waitTableReady();
    const upperCount = await list.getRowCount();

    // Bước 2: search "test"
    await list.clickClearFilter();
    await list.typeKeyword('test');
    await list.clickSearch();
    await list.waitTableReady();
    const lowerCount = await list.getRowCount();

    // Bước 3: search "thue" (không dấu)
    await list.clickClearFilter();
    await list.typeKeyword('thue');
    await list.clickSearch();
    await list.waitTableReady();
    const thueNoDauCount = await list.getRowCount();

    // Bước 4: search "thuế" (có dấu)
    await list.clickClearFilter();
    await list.typeKeyword('thuế');
    await list.clickSearch();
    await list.waitTableReady();
    const thueCoDauCount = await list.getRowCount();

    const shot = path.join(EVIDENCE_DIR, 'bug01-fts.png');
    await page.screenshot({ path: shot, fullPage: true });

    const caseInsensitive = upperCount === lowerCount;
    const unaccent = thueNoDauCount === thueCoDauCount && thueCoDauCount > 0;

    let v: Verdict['verdict'];
    if (caseInsensitive && unaccent) v = 'NOT_A_BUG';
    else if (!caseInsensitive && !unaccent) v = 'CONFIRMED';
    else v = 'PARTIAL';

    verdicts.push({
      bugId: 'BUG-FR2-02-01',
      severity: 'High',
      title: 'FTS không unaccent + không case-insensitive',
      verdict: v,
      observed: `"Test"→${upperCount}, "test"→${lowerCount} (case-insensitive=${caseInsensitive}); "thuế"→${thueCoDauCount}, "thue"→${thueNoDauCount} (unaccent=${unaccent})`,
      expected: 'upperCount === lowerCount AND thueNoDauCount === thueCoDauCount',
      evidence: [shot],
    });
  });

  test('VERIFY BUG-FR2-02-09 — URL Sync Filter BR-UX-01 (Medium)', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new HoiDapSearchPage(page);
    await list.navigateViaMenu();
    await list.selectTab('Tất cả');

    const urlBefore = page.url();
    await list.typeKeyword('Test');
    await list.clickSearch();
    await list.waitTableReady();
    const urlAfter = page.url();

    await list.selectLinhVuc('Hành chính');
    await list.clickSearch();
    await list.waitTableReady();
    const urlAfterLinhVuc = page.url();

    const shot = path.join(EVIDENCE_DIR, 'bug09-url-sync.png');
    await page.screenshot({ path: shot, fullPage: true });

    const urlHasKeyword = /keyword|tu_khoa|q=|search=/i.test(urlAfter);
    const urlHasLinhVuc = /linh_vuc/i.test(urlAfterLinhVuc);
    const changed = urlAfter !== urlBefore;

    verdicts.push({
      bugId: 'BUG-FR2-02-09',
      severity: 'Medium',
      title: 'URL Sync Filter (BR-UX-01) chưa implement',
      verdict:
        urlHasKeyword && urlHasLinhVuc ? 'NOT_A_BUG' : changed ? 'PARTIAL' : 'CONFIRMED',
      observed: `URL before: ${urlBefore} → after keyword: ${urlAfter} → after lĩnh vực: ${urlAfterLinhVuc}`,
      expected: 'URL sync: ?keyword=Test&linh_vuc_id=HANH_CHINH sau khi search',
      evidence: [shot],
    });
  });

  test('VERIFY BUG-FR2-02-06 — Click Tab "Mới" không chuyển (Medium)', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new HoiDapSearchPage(page);
    await list.navigateViaMenu();
    await list.waitTableReady();

    const beforeTab = await list.getActiveTabName();
    await list.selectTab('Mới');
    await list.waitTableReady();
    const afterTab = await list.getActiveTabName();

    // Check if "Mới" tab exists in DOM
    const moiTabExists = await page
      .locator('.ant-tabs-tab, div[role="tab"]')
      .filter({ hasText: /mới/i })
      .count();

    const shot = path.join(EVIDENCE_DIR, 'bug06-tab-moi.png');
    await page.screenshot({ path: shot, fullPage: true });

    let v: Verdict['verdict'];
    if (moiTabExists === 0) v = 'INCONCLUSIVE';
    else if (afterTab.toLowerCase().includes('mới')) v = 'NOT_A_BUG';
    else v = 'CONFIRMED';

    verdicts.push({
      bugId: 'BUG-FR2-02-06',
      severity: 'Medium',
      title: 'Click Tab "Mới" không chuyển tab',
      verdict: v,
      observed: `Tab "Mới" tồn tại: ${moiTabExists > 0 ? 'YES (' + moiTabExists + ')' : 'NO'}; active tab before click: "${beforeTab}" → after: "${afterTab}"`,
      expected: 'Click tab "Mới" → active tab chuyển thành "Mới"',
      evidence: [shot],
    });
  });

  test('VERIFY BUG-FR2-02-08 — Page size mặc định ≠ 20 (Medium)', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new HoiDapSearchPage(page);
    await list.navigateViaMenu();
    await list.selectTab('Tất cả');
    await list.waitTableReady();

    const pageSize = await list.getCurrentPageSize();
    const selectorExists = await page
      .locator('.ant-pagination-options .ant-select-selector')
      .count();
    const shot = path.join(EVIDENCE_DIR, 'bug08-page-size.png');
    await page.screenshot({ path: shot, fullPage: true });

    let v: Verdict['verdict'];
    if (selectorExists === 0) v = 'INCONCLUSIVE';
    else if (pageSize === 20) v = 'NOT_A_BUG';
    else v = 'CONFIRMED';

    verdicts.push({
      bugId: 'BUG-FR2-02-08',
      severity: 'Medium',
      title: 'Page size mặc định ≠ 20',
      verdict: v,
      observed: `Page size selector tồn tại: ${selectorExists > 0}; giá trị hiện tại: ${pageSize ?? 'null/ẩn'}`,
      expected: 'Page size mặc định = 20 (BR-DATA-07)',
      evidence: [shot],
      notes: selectorExists === 0 ? 'Selector ẩn khi data ít — không verify được mặc định' : undefined,
    });
  });

  test('VERIFY BUG-FR2-02-10 — URL invalid param crash (Medium)', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new HoiDapSearchPage(page);

    const jsErrors: string[] = [];
    page.on('pageerror', (err) => jsErrors.push(err.message));

    await page.goto('/hoi-dap?linh_vuc_id=INVALID_999&trang_thai=UNKNOWN');
    await page.waitForLoadState('networkidle', { timeout: 10_000 }).catch(() => {});

    const tabsCount = await list.tabs.count();
    const bodyText = (await page.locator('body').innerText().catch(() => '')).slice(0, 200);
    const shot = path.join(EVIDENCE_DIR, 'bug10-tamper-url.png');
    await page.screenshot({ path: shot, fullPage: true });

    verdicts.push({
      bugId: 'BUG-FR2-02-10',
      severity: 'Medium',
      title: 'URL invalid param crash tabs',
      verdict: tabsCount > 0 ? 'NOT_A_BUG' : 'CONFIRMED',
      observed: `Tabs visible: ${tabsCount}; JS errors: ${jsErrors.length} (${jsErrors.slice(0, 2).join(' / ')}); body text: "${bodyText.replace(/\s+/g, ' ').slice(0, 100)}..."`,
      expected: 'Tabs visible > 0 (trang render bình thường, ignore invalid params)',
      evidence: [shot],
    });
  });

  test('VERIFY BUG-FR2-02-02 — Enter trong ô search (Low)', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new HoiDapSearchPage(page);
    await list.navigateViaMenu();
    await list.selectTab('Tất cả');

    let apiCalled = false;
    page.on('request', (req) => {
      if (/\/api\/hoi-dap|\/api\/search/.test(req.url())) apiCalled = true;
    });

    await list.typeKeyword('EnterTest');
    await list.keywordInput.press('Enter');
    await page.waitForTimeout(2000);

    const shot = path.join(EVIDENCE_DIR, 'bug02-enter.png');
    await page.screenshot({ path: shot, fullPage: true });

    verdicts.push({
      bugId: 'BUG-FR2-02-02',
      severity: 'Low',
      title: 'Enter trong ô search không trigger search',
      verdict: apiCalled ? 'NOT_A_BUG' : 'CONFIRMED',
      observed: `Sau khi nhấn Enter: API call = ${apiCalled}`,
      expected: 'Enter phải trigger search API call (tương đương click [Tìm kiếm])',
      evidence: [shot],
    });
  });
});
