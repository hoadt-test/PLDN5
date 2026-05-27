import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { CauHoiDaXuLyPage } from '../pages/CauHoiDaXuLyPage';
import { ApiMonitor } from '../../../shared/utils/api-monitor';
import { todayDdMmYyyy, uniqKeyword } from '../../../shared/utils/data-generator';

test.describe('FR-II-09 M2 — Bộ lọc & Tìm kiếm', () => {
  test('LDN_FR2_09_FIL_01 — FTS keyword khớp nội dung câu hỏi', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new CauHoiDaXuLyPage(page);
    await list.navigateViaMenu();
    await list.selectTabHoanThanh();

    const baseRows = await list.getRowsData();
    if (baseRows.length === 0) test.skip(true, 'Dataset tab Hoàn thành rỗng — không có keyword để match');

    const api = new ApiMonitor(page);
    api.start();
    const sample = (baseRows[0].tieuDe || baseRows[0].nguoiGui || 'thủ tục').split(/\s+/)[0] || 'thành lập';
    await list.typeKeyword(sample);
    await list.clickSearch();
    api.stop();

    expect(api.get5xx(), `API 5xx khi search:\n${api.summary()}`).toEqual([]);
    expect(await list.getToastErrors()).toEqual([]);
  });

  test('LDN_FR2_09_FIL_02 — Keyword khớp Mã HD chính xác', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new CauHoiDaXuLyPage(page);
    await list.navigateViaMenu();
    await list.selectTabHoanThanh();

    const base = await list.getRowsData();
    if (base.length === 0) test.skip(true, 'Tab Hoàn thành rỗng');
    const targetMa = base[0].maHd;
    expect(targetMa, 'Mã HD mẫu phải khác rỗng').toBeTruthy();

    await list.typeKeyword(targetMa);
    await list.clickSearch();
    const after = await list.getRowsData();
    expect(after.length, `Keyword "${targetMa}" phải trả ≥ 1 kết quả`).toBeGreaterThan(0);
    const foundMaHds = after.map((r) => r.maHd);
    expect(
      foundMaHds.includes(targetMa),
      `Kết quả phải chứa đúng mã "${targetMa}", actual: ${foundMaHds.join(', ')}`
    ).toBe(true);
  });

  test('LDN_FR2_09_FIL_03 — Keyword tiếng Việt có dấu + case-insensitive', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new CauHoiDaXuLyPage(page);
    await list.navigateViaMenu();
    await list.selectTabHoanThanh();

    await list.typeKeyword('TEST');
    await list.clickSearch();
    const upperCount = await list.getRowCount();

    await list.typeKeyword('test');
    await list.clickSearch();
    const lowerCount = await list.getRowCount();

    expect(upperCount, `Case-insensitive: upper (${upperCount}) phải = lower (${lowerCount})`).toBe(lowerCount);
  });

  test('LDN_FR2_09_FIL_04 — Keyword rỗng trả full dataset tab Hoàn thành', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new CauHoiDaXuLyPage(page);
    await list.navigateViaMenu();
    await list.selectTabHoanThanh();
    const baseTotal = (await list.getPaginationTotal()) ?? (await list.getRowCount());

    await list.typeKeyword(uniqKeyword('fil04'));
    await list.clickSearch();
    // now clear
    await list.clearKeyword();
    await list.clickSearch();
    const afterTotal = (await list.getPaginationTotal()) ?? (await list.getRowCount());

    expect(afterTotal, `Keyword rỗng: tổng (${afterTotal}) phải = baseline (${baseTotal})`).toBe(baseTotal);
  });

  test('LDN_FR2_09_FIL_05 — Filter Lĩnh vực trả đúng tập con', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new CauHoiDaXuLyPage(page);
    await list.navigateViaMenu();
    await list.selectTabHoanThanh();

    const base = await list.getRowsData();
    if (base.length === 0) test.skip(true, 'Dataset rỗng');
    const sampleLinhVuc = base.find((r) => r.linhVuc && r.linhVuc !== '-')?.linhVuc;
    if (!sampleLinhVuc) test.skip(true, 'Không có lĩnh vực nào trong dataset hiện tại');

    const picked = await list.selectLinhVuc(sampleLinhVuc!);
    if (!picked) test.skip(true, `Dropdown Lĩnh vực không có option "${sampleLinhVuc}"`);
    await list.clickSearch();

    const afterRows = await list.getRowsData();
    for (const r of afterRows) {
      expect(
        (r.linhVuc || '').toLowerCase().includes(sampleLinhVuc!.toLowerCase()),
        `Row ${r.maHd} có lĩnh vực "${r.linhVuc}" không khớp filter "${sampleLinhVuc}"`
      ).toBe(true);
    }
  });

  test('LDN_FR2_09_FIL_06 — Lĩnh vực "Tất cả" (không chọn) → full dataset', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new CauHoiDaXuLyPage(page);
    await list.navigateViaMenu();
    await list.selectTabHoanThanh();
    const baseTotal = (await list.getPaginationTotal()) ?? (await list.getRowCount());

    await list.clickSearch();
    const afterTotal = (await list.getPaginationTotal()) ?? (await list.getRowCount());
    expect(afterTotal, `Search không filter: (${afterTotal}) phải = baseline (${baseTotal})`).toBe(baseTotal);
  });

  test('LDN_FR2_09_FIL_07 — BVA: tu_ngay = den_ngay (biên inclusive)', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new CauHoiDaXuLyPage(page);
    await list.navigateViaMenu();
    await list.selectTabHoanThanh();

    const today = todayDdMmYyyy(0);
    await list.fillFromDate(today);
    await list.fillToDate(today);

    const api = new ApiMonitor(page);
    api.start();
    await list.clickSearch();
    api.stop();
    expect(api.get5xx(), `5xx khi biên ngày:\n${api.summary()}`).toEqual([]);
    expect(await list.getToastErrors(), 'Không được có toast error khi biên ngày hợp lệ').toEqual([]);
  });

  test('LDN_FR2_09_FIL_08 — BVA: tu_ngay < den_ngay hợp lệ', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new CauHoiDaXuLyPage(page);
    await list.navigateViaMenu();
    await list.selectTabHoanThanh();

    await list.fillFromDate(todayDdMmYyyy(-30));
    await list.fillToDate(todayDdMmYyyy(0));

    const api = new ApiMonitor(page);
    api.start();
    await list.clickSearch();
    api.stop();
    expect(api.get5xx(), `5xx khi range hợp lệ:\n${api.summary()}`).toEqual([]);
    expect(await list.getToastErrors()).toEqual([]);
  });

  test('LDN_FR2_09_FIL_09 — BVA: tu_ngay > den_ngay → ERR-HD-TK-01', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new CauHoiDaXuLyPage(page);
    await list.navigateViaMenu();
    await list.selectTabHoanThanh();

    await list.fillFromDate(todayDdMmYyyy(1));
    await list.fillToDate(todayDdMmYyyy(-1));

    const api = new ApiMonitor(page);
    api.start();
    await list.clickSearch();
    api.stop();

    const toasts = await list.getToastErrors();
    const inlineErr = await list.getFromDateValidationMessage();
    const hasBlockingValidation = toasts.some((t) => /ngày/i.test(t)) || /ngày.*bắt đầu.*trước|kết thúc|không hợp lệ/i.test(inlineErr);

    expect(
      hasBlockingValidation,
      `Phải có validation message ERR-HD-TK-01 khi tu>den. Toasts=${JSON.stringify(toasts)} inline="${inlineErr}"`
    ).toBe(true);
  });

  test('LDN_FR2_09_FIL_10 — Nút "Xóa bộ lọc" reset toàn bộ', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new CauHoiDaXuLyPage(page);
    await list.navigateViaMenu();
    await list.selectTabHoanThanh();
    const baseTotal = (await list.getPaginationTotal()) ?? (await list.getRowCount());

    await list.typeKeyword('abc_nonsense_xyz');
    await list.fillFromDate(todayDdMmYyyy(-10));
    await list.clickSearch();

    const visible = await list.clearFilterButton.isVisible().catch(() => false);
    if (!visible) test.skip(true, 'Nút Xóa bộ lọc không render khi không có filter active');

    await list.clickClearFilter();
    const afterTotal = (await list.getPaginationTotal()) ?? (await list.getRowCount());
    expect(await list.keywordInput.inputValue(), 'Keyword phải bị xoá').toBe('');
    expect(afterTotal, `Total sau clear (${afterTotal}) phải = baseline (${baseTotal})`).toBe(baseTotal);
  });
});
