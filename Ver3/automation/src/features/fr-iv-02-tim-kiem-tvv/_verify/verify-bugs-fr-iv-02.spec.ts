import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { TimKiemTvvPage } from '../pages/TimKiemTvvPage';

/**
 * Verify 4 bugs FR-IV-02 (thay cho MCP snapshot):
 *   - BUG-FR4-02-01 High  — keyword search không filter
 *   - BUG-FR4-02-02 Medium — date range filter không áp dụng
 *   - BUG-FR4-02-03 Low   — thiếu validation Từ > Đến
 *   - BUG-FR4-02-04 Low   — dropdown Địa bàn options rỗng
 *
 * Thu thập:
 *   1. Screenshot full-page baseline + sau khi apply filter
 *   2. Network request params (xem FE có gửi filter param không) + response body size
 *   3. Row count + total pagination
 *
 * Output: test-results artifacts + _verify/evidence/*.png + console log chi tiết.
 */

const EVIDENCE_DIR = 'src/features/fr-iv-02-tim-kiem-tvv/_verify/evidence';

test.describe('Verify FR-IV-02 bugs', () => {
  test.setTimeout(180_000);

  test('BUG-FR4-02-01 — Verify keyword search không filter', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const tvv = new TimKiemTvvPage(page);
    await tvv.navigateViaSidebar();

    // Capture API calls
    const apiRequests: Array<{ url: string; method: string; params: string }> = [];
    page.on('request', (req) => {
      const url = req.url();
      if (/\/api\//.test(url) && /tvv|tu-van|chuyen-gia|chuyen_gia|tu_van|expert|nhan-su/i.test(url)) {
        const u = new URL(url);
        apiRequests.push({
          url: u.pathname,
          method: req.method(),
          params: u.search,
        });
      }
    });

    // === Baseline (không filter) ===
    await tvv.typeKeyword('');
    await tvv.clickSearch();
    const baselineTotal = (await tvv.getPaginationTotal()) ?? 0;
    const baselineRows = await tvv.getRowCount();
    await page.screenshot({ path: `${EVIDENCE_DIR}/bug01-baseline.png`, fullPage: true });
    console.log(`\n[BUG-FR4-02-01] Baseline: total=${baselineTotal}, rows=${baselineRows}`);

    // === Với keyword chắc chắn không match ===
    apiRequests.length = 0;
    const nonsenseKw = `ZZZZZZZ_NO_MATCH_${Date.now()}`;
    await tvv.typeKeyword(nonsenseKw);
    await tvv.clickSearch();
    await page.waitForTimeout(1500);
    const afterTotal = (await tvv.getPaginationTotal()) ?? 0;
    const afterRows = await tvv.getRowCount();
    await page.screenshot({ path: `${EVIDENCE_DIR}/bug01-after-search.png`, fullPage: true });
    console.log(`[BUG-FR4-02-01] Sau search "${nonsenseKw}": total=${afterTotal}, rows=${afterRows}`);
    console.log(`[BUG-FR4-02-01] API calls trigger bởi search:`);
    apiRequests.forEach((r) => console.log(`    ${r.method} ${r.url}${r.params}`));

    // Verify đúng hay sai — nếu FE KHÔNG gửi keyword param → FE bug, nếu BE ignore → BE bug
    const feSentKeyword = apiRequests.some((r) =>
      /tu_?khoa|keyword|search|q=|query/i.test(r.params) && r.params.includes(nonsenseKw.slice(0, 10))
    );
    console.log(`[BUG-FR4-02-01] FE có gửi keyword param? ${feSentKeyword ? 'CÓ (→ BE bug)' : 'KHÔNG (→ FE bug)'}`);

    // Evidence record
    console.log(`\n📋 BUG-FR4-02-01 Evidence:`);
    console.log(`   Baseline total: ${baselineTotal}`);
    console.log(`   After search với keyword không match: total=${afterTotal}`);
    console.log(`   Bug confirmed: ${afterTotal === baselineTotal && baselineTotal > 0 ? 'YES' : 'NO / inconclusive'}`);
    console.log(`   Screenshots: ${EVIDENCE_DIR}/bug01-baseline.png, bug01-after-search.png`);

    // Assertion documents bug (test FAIL = bug confirmed)
    if (baselineTotal > 0) {
      expect(afterTotal).toBeLessThan(baselineTotal);
    }
  });

  test('BUG-FR4-02-02 — Verify date range filter không áp dụng', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const tvv = new TimKiemTvvPage(page);
    await tvv.navigateViaSidebar();

    const apiRequests: Array<{ url: string; params: string }> = [];
    page.on('request', (req) => {
      const url = req.url();
      if (/\/api\//.test(url) && /tvv|tu-van|chuyen-gia|chuyen_gia|tu_van|expert|nhan-su/i.test(url)) {
        const u = new URL(url);
        apiRequests.push({ url: u.pathname, params: u.search });
      }
    });

    await tvv.clickSearch();
    const baseline = (await tvv.getPaginationTotal()) ?? 0;

    // Set ngày tương lai
    apiRequests.length = 0;
    await tvv.fillFromDate('01/01/2099');
    await tvv.fillToDate('31/12/2099');
    await tvv.clickSearch();
    await page.waitForTimeout(1500);
    const afterTotal = (await tvv.getPaginationTotal()) ?? 0;

    await page.screenshot({ path: `${EVIDENCE_DIR}/bug02-future-dates.png`, fullPage: true });
    console.log(`\n[BUG-FR4-02-02] Baseline: ${baseline}, sau filter 01/01/2099-31/12/2099: ${afterTotal}`);
    console.log(`[BUG-FR4-02-02] API calls:`);
    apiRequests.forEach((r) => console.log(`    ${r.url}${r.params}`));

    const feSentDate = apiRequests.some((r) =>
      /tu_?ngay|from|start_date|den_ngay|to_date|end_date|2099/i.test(r.params)
    );
    console.log(`[BUG-FR4-02-02] FE gửi date param? ${feSentDate ? 'CÓ (→ BE bug)' : 'KHÔNG (→ FE bug)'}`);
    console.log(`📋 Bug confirmed: ${afterTotal >= baseline && baseline > 0 ? 'YES' : 'NO'}`);

    if (baseline > 0) {
      expect(afterTotal).toBeLessThan(baseline);
    }
  });

  test('BUG-FR4-02-03 — Verify thiếu validation Từ > Đến', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const tvv = new TimKiemTvvPage(page);
    await tvv.navigateViaSidebar();

    await tvv.fillFromDate('31/12/2024');
    await tvv.fillToDate('01/01/2022');
    await tvv.clickSearch();
    await page.waitForTimeout(1500);

    const validationErrors = await tvv.getValidationErrors();
    const toastErrors = await tvv.getToastErrors();
    await page.screenshot({ path: `${EVIDENCE_DIR}/bug03-invalid-date-range.png`, fullPage: true });
    console.log(`\n[BUG-FR4-02-03] Validation errors: ${JSON.stringify(validationErrors)}`);
    console.log(`[BUG-FR4-02-03] Toast errors: ${JSON.stringify(toastErrors)}`);
    const hasValidation =
      validationErrors.length > 0 ||
      toastErrors.some((t) => /từ.*đến|range|không hợp lệ|invalid/i.test(t));
    console.log(`📋 Validation có xuất hiện? ${hasValidation ? 'CÓ' : 'KHÔNG (bug confirmed)'}`);

    expect(hasValidation).toBe(true);
  });

  test('BUG-FR4-02-04 — Verify Địa bàn dropdown options', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const tvv = new TimKiemTvvPage(page);
    await tvv.navigateViaSidebar();

    await tvv.diaBanSelect.click();
    await page
      .locator('.ant-select-dropdown:not(.ant-select-dropdown-hidden)')
      .first()
      .waitFor({ state: 'visible', timeout: 5000 })
      .catch(() => {});
    const allOpts = await page
      .locator('.ant-select-dropdown:not(.ant-select-dropdown-hidden) .ant-select-item-option')
      .allInnerTexts();
    await page.screenshot({ path: `${EVIDENCE_DIR}/bug04-diaban-dropdown.png`, fullPage: true });
    await page.keyboard.press('Escape').catch(() => {});

    console.log(`\n[BUG-FR4-02-04] Địa bàn options count: ${allOpts.length}`);
    console.log(`[BUG-FR4-02-04] First 10 options: ${JSON.stringify(allOpts.slice(0, 10))}`);
    // Options hợp lệ: đơn vị cấp TW (Bộ ngành) hoặc Tỉnh/TP.
    // Không hợp lệ: danh mục lĩnh vực pháp luật (Dân sự, Hình sự, ...).
    const isLinhVucData = allOpts.every((o) => /^(Dân sự|Hình sự|Hành chính|Lao động|Đất đai|Hôn nhân|Kinh doanh|Khiếu nại|Thuế|Sở hữu)/i.test(o.trim()));
    const hasDonViData = allOpts.some((o) =>
      /Hà Nội|TP\.?\s*HCM|Hồ Chí Minh|Đà Nẵng|Hải Phòng|Cần Thơ|Bộ |Sở |Tỉnh|Thành phố|Ủy ban/i.test(o)
    );
    console.log(`📋 Data mapping: ${isLinhVucData ? 'SAI (Lĩnh vực)' : hasDonViData ? 'ĐÚNG (Đơn vị)' : 'KHÔNG XÁC ĐỊNH'}`);

    expect(isLinhVucData).toBe(false);
    expect(hasDonViData).toBe(true);
  });
});
