import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { CauHoiDaXuLyPage } from '../pages/CauHoiDaXuLyPage';
import { HoiDapReadOnlyDetailPage } from '../pages/HoiDapReadOnlyDetailPage';
import { todayDdMmYyyy } from '../../../shared/utils/data-generator';

/**
 * Verify các bug trong bug_report_fr-ii-09.md bằng cách reproduce step-by-step.
 * Khác với test suite chính (dùng assertion SF): verify chỉ LOG kết quả, không fail build.
 * Mỗi verify test PASS nếu reproduce được bug (để xác nhận bug tồn tại).
 */
test.describe('FR-II-09 — Verify reported bugs', () => {
  test('VERIFY BUG-FR2-09-01 — Cross-unit leak BN↔ĐP', async ({ loggedInAs }) => {
    // Step 1: Login canbo_bn, lấy danh sách HD tab Hoàn thành
    const { page: pBn, account: aBn } = await loggedInAs('canbo_bn');
    const bn = new CauHoiDaXuLyPage(pBn);
    await bn.navigateViaMenu();
    await bn.selectTabHoanThanh();
    const bnRows = await bn.getRowsData();
    const bnIds = bnRows.map((r) => r.maHd).filter(Boolean);
    console.log(`[BN=${aBn.donVi}] HD count: ${bnIds.length}`);
    console.log(`[BN] Mã HD: ${bnIds.slice(0, 5).join(', ')}${bnIds.length > 5 ? '...' : ''}`);

    // Step 2: Login canbo_tinh (ĐP khác đơn vị BN), lấy danh sách
    const { page: pDp, account: aDp } = await loggedInAs('canbo_tinh');
    const dp = new CauHoiDaXuLyPage(pDp);
    await dp.navigateViaMenu();
    await dp.selectTabHoanThanh();
    const dpRows = await dp.getRowsData();
    const dpIds = dpRows.map((r) => r.maHd).filter(Boolean);
    console.log(`[DP=${aDp.donVi}] HD count: ${dpIds.length}`);
    console.log(`[DP] Mã HD: ${dpIds.slice(0, 5).join(', ')}${dpIds.length > 5 ? '...' : ''}`);

    // Step 3: So khớp overlap
    const overlap = bnIds.filter((id) => dpIds.includes(id));
    console.log(`[OVERLAP] ${overlap.length} HD thấy chung`);
    if (overlap.length > 0) {
      console.log(`[BUG CONFIRMED] BN "${aBn.donVi}" và ĐP "${aDp.donVi}" đều thấy: ${overlap.join(', ')}`);
      console.log('[VERDICT] BUG-FR2-09-01 EXISTS — BR-AUTH-03/08 violation.');
    } else {
      console.log('[NOT REPRODUCED] Không có overlap — có thể bug đã fix hoặc dataset thay đổi.');
    }
    expect(true, 'Verify test luôn PASS — check console log để đọc verdict').toBe(true);
  });

  test('VERIFY BUG-FR2-09-02 — Keyword filter không apply', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new CauHoiDaXuLyPage(page);
    await list.navigateViaMenu();
    await list.selectTabHoanThanh();

    const baseRows = await list.getRowsData();
    console.log(`[BASELINE] ${baseRows.length} rows | mã HD sample: ${baseRows.slice(0, 3).map((r) => r.maHd).join(', ')}`);

    const nonsense = `__nonexistent_${Date.now()}_xyzqwerty`;
    console.log(`[STEP] Gõ keyword "${nonsense}" → click Tìm kiếm`);
    await list.typeKeyword(nonsense);
    await list.clickSearch();

    const afterRows = await list.getRowsData();
    const afterTotal = await list.getPaginationTotal();
    console.log(`[AFTER SEARCH] rows=${afterRows.length}, pagination total=${afterTotal}`);
    console.log(`[AFTER] mã HD sample: ${afterRows.slice(0, 3).map((r) => r.maHd).join(', ')}`);

    if (afterRows.length === baseRows.length && baseRows.length > 0) {
      console.log(`[BUG CONFIRMED] Keyword "${nonsense}" KHÔNG filter — vẫn trả full ${afterRows.length} rows.`);
      console.log('[VERDICT] BUG-FR2-09-02 EXISTS — backend/frontend bỏ qua keyword param.');
    } else if (afterRows.length === 0) {
      console.log('[NOT REPRODUCED] Keyword đã filter đúng → trả 0 rows như kỳ vọng.');
    } else {
      console.log(`[PARTIAL] Base=${baseRows.length}, after=${afterRows.length} — filter apply 1 phần.`);
    }
    expect(true).toBe(true);
  });

  test('VERIFY BUG-FR2-09-03 — Date range validation thiếu', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new CauHoiDaXuLyPage(page);
    await list.navigateViaMenu();
    await list.selectTabHoanThanh();

    const tu = todayDdMmYyyy(5);  // ngày 5 ngày sau
    const den = todayDdMmYyyy(-5); // ngày 5 ngày trước (< tu)
    console.log(`[STEP] Nhập tu_ngay=${tu}, den_ngay=${den} (tu > den, phải chặn)`);
    await list.fillFromDate(tu);
    await list.fillToDate(den);
    await list.clickSearch();

    const toasts = await list.getToastErrors();
    const inline = await list.getFromDateValidationMessage();
    console.log(`[RESULT] toasts=${JSON.stringify(toasts)}`);
    console.log(`[RESULT] inline="${inline}"`);

    const hasValidation = toasts.some((t) => /ngày/i.test(t)) || /ngày|trước|kết thúc|bắt đầu|hợp lệ/i.test(inline);
    if (!hasValidation) {
      console.log('[BUG CONFIRMED] KHÔNG có ERR-HD-TK-01 — tu>den không chặn validation.');
      console.log('[VERDICT] BUG-FR2-09-03 EXISTS — thiếu date range validation.');
    } else {
      console.log('[NOT REPRODUCED] Validation xuất hiện đúng spec.');
    }
    expect(true).toBe(true);
  });

  test('VERIFY BUG-FR2-09-04 — Sort header "Ngày tạo" không đảo ASC', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new CauHoiDaXuLyPage(page);
    await list.navigateViaMenu();
    await list.selectTabHoanThanh();

    const datesBefore = await list.getColumnValues('Ngày tạo');
    console.log(`[BEFORE] Dates (default DESC): ${datesBefore.join(' | ')}`);

    await list.clickHeaderSort('Ngày tạo');
    const datesAfter = await list.getColumnValues('Ngày tạo');
    console.log(`[AFTER click header] Dates: ${datesAfter.join(' | ')}`);

    const parseDate = (s: string): number => {
      const m = s.match(/(\d{2})\/(\d{2})\/(\d{4})(?:\s+(\d{2}):(\d{2}))?/);
      if (!m) return 0;
      const [, d, mo, y, hh = '00', mm = '00'] = m;
      return new Date(+y, +mo - 1, +d, +hh, +mm).getTime();
    };
    const tsAfter = datesAfter.map(parseDate).filter((x) => x > 0);
    let isAsc = true;
    for (let i = 0; i < tsAfter.length - 1; i++) if (tsAfter[i] > tsAfter[i + 1]) { isAsc = false; break; }

    if (!isAsc && datesAfter.length >= 2) {
      console.log('[BUG CONFIRMED] Sau click, thứ tự vẫn DESC — không đảo ASC.');
      console.log('[VERDICT] BUG-FR2-09-04 EXISTS — sort header không hoạt động.');
    } else {
      console.log('[NOT REPRODUCED] Sort đã đảo ASC đúng hoặc dataset < 2 dòng.');
    }
    expect(true).toBe(true);
  });

  test('VERIFY BUG-FR2-09-05 — Cell "Tiêu đề / Nội dung" thiếu tooltip (title attr)', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new CauHoiDaXuLyPage(page);
    await list.navigateViaMenu();
    await list.selectTabHoanThanh();

    const rowCount = await list.getRowCount();
    console.log(`[SETUP] rows=${rowCount}`);
    if (rowCount === 0) {
      console.log('[SKIP] Dataset rỗng — không verify được tooltip.');
      expect(true).toBe(true);
      return;
    }

    const titleInfo = await page.evaluate(() => {
      const headers = Array.from(document.querySelectorAll('.ant-table-thead th')) as HTMLElement[];
      const idx = headers.findIndex((h) => /Tiêu đề|Nội dung/i.test(h.innerText));
      if (idx < 0) return { err: 'header not found' };
      // Exclude measure row + placeholder — real data rows only
      const dataRows = Array.from(
        document.querySelectorAll('.ant-table-tbody > tr:not(.ant-table-measure-row):not(.ant-table-placeholder)')
      );
      if (dataRows.length === 0) return { err: 'no data rows' };
      const row = dataRows[0];
      const tds = Array.from(row.querySelectorAll('td')) as HTMLElement[];
      const offset = tds.length - headers.length;
      const cell = tds[idx + offset];
      return {
        rowClass: row.className,
        cellText: (cell?.innerText || '').slice(0, 80),
        ownTitle: cell?.getAttribute('title') || null,
        childTitle: cell?.querySelector('[title]')?.getAttribute('title') || null,
        childSelectorPresent: !!cell?.querySelector('[title]'),
        ariaLabel: cell?.getAttribute('aria-label') || null,
        cellHtml: cell?.outerHTML?.slice(0, 500) || '',
      };
    });
    console.log(`[ROW] class="${(titleInfo as any).rowClass || ''}"`);
    console.log(`[CELL TEXT] "${(titleInfo as any).cellText || ''}"`);
    console.log(`[DOM ariaLabel] ${(titleInfo as any).ariaLabel ?? 'null'}`);
    console.log(`[DOM INSPECT] ownTitle=${titleInfo.ownTitle ? `"${titleInfo.ownTitle.slice(0, 50)}..."` : 'null'}`);
    console.log(`[DOM INSPECT] childTitle=${titleInfo.childTitle ? `"${titleInfo.childTitle.slice(0, 50)}..."` : 'null'}`);
    console.log(`[DOM INSPECT] child [title] present=${titleInfo.childSelectorPresent}`);
    console.log(`[CELL HTML] ${titleInfo.cellHtml}`);

    // Ant Typography ellipsis lazy-attach tooltip onMouseEnter. Kiểm tra full flow:
    const ellipsisCheck = await page.evaluate(() => {
      const headers = Array.from(document.querySelectorAll('.ant-table-thead th')) as HTMLElement[];
      const idx = headers.findIndex((h) => /Tiêu đề|Nội dung/i.test(h.innerText));
      const dataRows = Array.from(
        document.querySelectorAll('.ant-table-tbody > tr:not(.ant-table-measure-row):not(.ant-table-placeholder)')
      );
      if (dataRows.length === 0) return null;
      const row = dataRows[0];
      const tds = Array.from(row.querySelectorAll('td')) as HTMLElement[];
      const offset = tds.length - headers.length;
      const cell = tds[idx + offset];
      const ellipsisSpan = cell?.querySelector('.ant-typography-ellipsis');
      return {
        usesAntEllipsis: !!ellipsisSpan,
        spanClass: ellipsisSpan?.className || '',
        textLength: (cell?.innerText || '').length,
      };
    });
    console.log(`[ANT-ELLIPSIS] usesAntEllipsis=${ellipsisCheck?.usesAntEllipsis}, textLen=${ellipsisCheck?.textLength}`);
    console.log(`[ANT-ELLIPSIS class] ${ellipsisCheck?.spanClass}`);

    // Hover thử để trigger Ant tooltip
    const firstCellSel = page.locator(
      '.ant-table-tbody > tr:not(.ant-table-measure-row):not(.ant-table-placeholder)'
    ).first().locator('.ant-typography-ellipsis');
    if (await firstCellSel.count()) {
      await firstCellSel.hover().catch(() => {});
      await page.waitForTimeout(1500);
      const antTooltip = await page.locator('.ant-tooltip:not(.ant-tooltip-hidden)').count();
      console.log(`[HOVER] ant-tooltip visible count: ${antTooltip}`);
      if (antTooltip > 0) {
        const tooltipText = await page.locator('.ant-tooltip-inner').first().innerText().catch(() => '');
        console.log(`[HOVER] tooltip text: "${tooltipText.slice(0, 100)}"`);
      }
    }

    const hasTooltipMechanism = !!ellipsisCheck?.usesAntEllipsis || !!titleInfo.ownTitle || !!titleInfo.childTitle;
    if (!hasTooltipMechanism) {
      console.log('[BUG CONFIRMED] Cell không có cơ chế tooltip (title attr + ant-typography-ellipsis).');
      console.log('[VERDICT] BUG-FR2-09-05 EXISTS — thiếu tooltip.');
    } else if (ellipsisCheck?.usesAntEllipsis && !titleInfo.ownTitle) {
      console.log('[VERDICT REVISED] Cell dùng `ant-typography-ellipsis` — Ant lazy-attach tooltip khi text overflow. Short text (6 chars) KHÔNG cần tooltip.');
      console.log('[VERDICT] BUG-FR2-09-05 → REVIEW: có cơ chế tooltip (ant-ellipsis), nhưng chưa test được với long content. Assertion test sai (check title attr thay vì ant pattern).');
    } else {
      console.log('[NOT REPRODUCED] Cell có title attribute → có tooltip.');
    }
    expect(true).toBe(true);
  });

  test('VERIFY BUG-FR2-09-06 — "Làm mới" mất filter query dù input giữ', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new CauHoiDaXuLyPage(page);
    await list.navigateViaMenu();
    await list.selectTabHoanThanh();

    const baseRows = await list.getRowsData();
    if (baseRows.length === 0) {
      console.log('[SKIP] Dataset rỗng');
      expect(true).toBe(true);
      return;
    }
    const sampleKw = baseRows[0].maHd.split('-')[0] || 'HD';
    console.log(`[STEP] typeKeyword="${sampleKw}" → Tìm kiếm`);
    await list.typeKeyword(sampleKw);
    await list.clickSearch();
    const totalBefore = (await list.getPaginationTotal()) ?? (await list.getRowCount());
    const kwBefore = await list.keywordInput.inputValue();
    console.log(`[AFTER SEARCH] kwInput="${kwBefore}", totalBefore=${totalBefore}`);

    console.log('[STEP] Click "Làm mới"');
    await list.clickRefresh();
    const totalAfter = (await list.getPaginationTotal()) ?? (await list.getRowCount());
    const kwAfter = await list.keywordInput.inputValue();
    console.log(`[AFTER REFRESH] kwInput="${kwAfter}", totalAfter=${totalAfter}`);

    const inputPreserved = kwBefore === kwAfter;
    const dataPreserved = totalBefore === totalAfter;

    if (inputPreserved && !dataPreserved) {
      console.log('[BUG CONFIRMED] Input giữ keyword nhưng data query KHÔNG áp keyword — inconsistency.');
      console.log('[VERDICT] BUG-FR2-09-06 EXISTS — Làm mới bỏ qua filter trong API call.');
    } else if (!inputPreserved && !dataPreserved) {
      console.log('[PARTIAL] Làm mới reset cả input và data → có thể là by-design, nhưng UX gây bối rối nếu SRS Q8 kỳ vọng giữ filter.');
    } else {
      console.log('[NOT REPRODUCED] Cả input và data đều consistent.');
    }
    expect(true).toBe(true);
  });
});
