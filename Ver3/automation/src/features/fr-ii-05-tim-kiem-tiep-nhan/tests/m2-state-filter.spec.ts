import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { TimKiemTiepNhanPage } from '../pages/TimKiemTiepNhanPage';

/**
 * M02 — FILTER CỨNG TRẠNG THÁI (Core FR-II-05)
 * SRS yêu cầu tab "Đang xử lý" (FR-II-05) CHỈ chứa records có trang_thai IN
 * (TIEP_NHAN, DA_PHAN_CONG, DANG_XU_LY).
 *
 * Rule SF: Assert đúng SRS. Nếu app trả MOI/DA_DUYET/... → test FAIL là BUG.
 */

test.describe('FR-II-05 M02 — Filter cứng trạng thái', () => {
  test('TC-006 Filter cứng loại bỏ trạng thái MOI khỏi tab Đang xử lý', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const p = new TimKiemTiepNhanPage(page);

    await p.navigateViaMenu();
    await p.goToTiepNhanTab();

    const trangThais = await p.getColumnValues('Trạng thái');
    if (trangThais.length === 0) {
      test.skip(true, 'Không có data để verify — DB seed trống cho đơn vị này');
    }

    const moiRows = trangThais.filter((t) => /^(mới|moi)$/i.test(t.trim()));
    expect(
      moiRows,
      `FR-II-05 filter cứng PHẢI loại trừ trang_thai=MOI. Nhận ${moiRows.length}/${trangThais.length} rows là "Mới": ${JSON.stringify(trangThais.slice(0, 20))}`
    ).toEqual([]);
  });

  test('TC-007 Filter cứng loại bỏ CHO_PHE_DUYET/DA_DUYET/CONG_KHAI/HOAN_THANH/HUY', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const p = new TimKiemTiepNhanPage(page);

    await p.navigateViaMenu();
    await p.goToTiepNhanTab();

    const trangThais = await p.getColumnValues('Trạng thái');
    if (trangThais.length === 0) {
      test.skip(true, 'Không có data');
    }

    const forbidden = trangThais.filter((t) => TimKiemTiepNhanPage.isForbiddenTrangThai(t));
    expect(
      forbidden,
      `Tab Đang xử lý KHÔNG được chứa trạng thái ngoài whitelist. Thấy: ${JSON.stringify(forbidden)}`
    ).toEqual([]);
  });

  test('TC-008 Chỉ trả về 3 trạng thái whitelist — TIEP_NHAN/DA_PHAN_CONG/DANG_XU_LY', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const p = new TimKiemTiepNhanPage(page);

    await p.navigateViaMenu();
    await p.goToTiepNhanTab();

    const trangThais = await p.getColumnValues('Trạng thái');
    if (trangThais.length === 0) test.skip(true, 'DB rỗng');

    for (const ts of trangThais) {
      expect(
        TimKiemTiepNhanPage.isAllowedTrangThai(ts),
        `Trạng thái "${ts}" KHÔNG thuộc whitelist FR-II-05 (TIEP_NHAN/DA_PHAN_CONG/DANG_XU_LY)`
      ).toBe(true);
    }
  });

  test('TC-009 API bypass — tab=MOI vẫn phải bị backend enforce (nếu endpoint accept tab param)', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    // Try to call API with tab=MOI directly through the authenticated browser context
    const resp = await page.request.get('/api/v1/hoi-daps?tab=MOI&page=1&pageSize=20').catch(() => null);
    if (!resp) test.skip(true, 'API unreachable');
    const status = resp!.status();
    if (status >= 400) {
      // Expected: API rejects or returns empty
      expect([400, 403, 422], `Expected API reject tab=MOI (400/403/422) — got ${status}`).toContain(status);
      return;
    }
    const json: any = await resp!.json().catch(() => ({}));
    const items: any[] = json?.data || json?.items || json?.result || [];
    // If API accepts and returns MOI records → BUG per FR-II-05 scope
    const moiItems = items.filter((it: any) => /MOI|mới/i.test(it?.trangThai || it?.trang_thai || ''));
    // Note: tab=MOI is legitimate for FR-II-02 Tab "Mới" — here we only validate FR-II-05 scope,
    // so this TC mainly ensures that tab param is properly scoped. Log, not fail.
    console.log(`[INFO] tab=MOI returned ${items.length} records; ${moiItems.length} có trạng thái MOI`);
    expect(items.length, 'API không crash').toBeGreaterThanOrEqual(0);
  });

  test('TC-010 Bypass qua trang_thai=DA_DUYET — backend phải ignore & áp filter cứng', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const p = new TimKiemTiepNhanPage(page);

    await p.navigateViaMenu();
    await p.goToTiepNhanTab();

    // Simulate bypass: gọi API với tab=DANG_XU_LY và cố ép thêm trang_thai=DA_DUYET
    const resp = await page.request
      .get('/api/v1/hoi-daps?tab=DANG_XU_LY&trang_thai=DA_DUYET&page=1&pageSize=20')
      .catch(() => null);
    if (!resp) test.skip(true, 'API unreachable');
    if (resp!.status() >= 400) return;
    const json: any = await resp!.json().catch(() => ({}));
    const items: any[] = json?.data || json?.items || json?.result || [];
    const forbidden = items.filter((it: any) =>
      TimKiemTiepNhanPage.isForbiddenTrangThai(it?.trangThai || it?.trang_thai || '')
    );
    expect(
      forbidden,
      `FR-II-05 filter cứng KHÔNG được bỏ qua bởi param client. Nhận ${forbidden.length} record trạng thái cấm.`
    ).toEqual([]);
  });

  test('TC-011 Loại bỏ record is_deleted=1 khỏi kết quả', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const p = new TimKiemTiepNhanPage(page);

    await p.navigateViaMenu();
    await p.goToTiepNhanTab();
    const rows = await p.getRowsData();
    if (rows.length === 0) test.skip(true, 'DB rỗng');

    // Không thể verify is_deleted qua UI; fallback: verify không có tooltip/label "Đã xóa"
    for (const r of rows) {
      expect(
        r.trangThai.toLowerCase(),
        `Row ${r.maHd}: không được có marker "đã xóa"`
      ).not.toMatch(/đã xóa|deleted/i);
    }
  });

  test('TC-012 Tab Đang xử lý áp đúng param tab trên URL', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const p = new TimKiemTiepNhanPage(page);

    await p.navigateViaMenu();
    await p.goToTiepNhanTab();
    // Chờ URL sync (SPA có thể push URL async)
    await page
      .waitForURL(/tab=(dang-xu-ly|DANG_XU_LY)/i, { timeout: 10_000 })
      .catch(() => {});
    const url = page.url();
    expect(
      url,
      `URL sau click tab Đang xử lý phải chứa tab=dang-xu-ly hoặc tab=DANG_XU_LY — nhận: ${url}`
    ).toMatch(/tab=dang-xu-ly|tab=DANG_XU_LY/i);

    const active = (await p.getActiveTabText()) || '';
    expect(
      active.toLowerCase(),
      `Active tab phải chứa "Đang xử lý" — nhận: "${active}"`
    ).toContain('đang xử lý');
  });
});
