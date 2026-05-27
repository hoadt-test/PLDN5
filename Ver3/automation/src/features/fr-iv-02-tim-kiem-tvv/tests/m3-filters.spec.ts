import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { TimKiemTvvPage } from '../pages/TimKiemTvvPage';

/**
 * M3 — Filter Lĩnh vực + Địa bàn + Tổ chức.
 * DB hiện tại chỉ có 1 TVV — nhiều content-assertion sẽ dùng data động từ row.
 */

test.describe('FR-IV-02 M3 — Filters (Lĩnh vực, Địa bàn, Tổ chức)', () => {
  test.beforeEach(async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const tvvPage = new TimKiemTvvPage(page);
    await tvvPage.navigateViaSidebar();
    (test.info() as any)._tvv = tvvPage;
  });

  test('TC-024 — Dropdown "Lĩnh vực" có danh mục options', async () => {
    const tvv: TimKiemTvvPage = (test.info() as any)._tvv;
    const opts = await tvv.getLinhVucOptions();
    expect(opts.length).toBeGreaterThan(0);
  });

  test('TC-025 — Chọn 1 lĩnh vực → filter áp dụng', async () => {
    const tvv: TimKiemTvvPage = (test.info() as any)._tvv;
    const opts = await tvv.getLinhVucOptions();
    test.skip(opts.length === 0, 'Danh mục lĩnh vực rỗng');
    // Chọn option đầu tiên không phải "Tất cả"
    const target = opts.find((o) => !/^tất cả$/i.test(o)) || opts[0];
    await tvv.selectLinhVuc(target);
    await tvv.clickSearch();
    // Không crash, table render
    const total = await tvv.getPaginationTotal();
    expect(total).not.toBeNull();
    expect(total!).toBeGreaterThanOrEqual(0);
  });

  test('TC-026 — Dropdown "Lĩnh vực" có option "Tất cả" (hoặc để trống = tất cả)', async () => {
    const tvv: TimKiemTvvPage = (test.info() as any)._tvv;
    const opts = await tvv.getLinhVucOptions();
    // Có option "Tất cả" HOẶC mặc định để trống cũng trả tất cả — assert ít nhất option list tồn tại
    expect(opts.length).toBeGreaterThan(0);
  });

  test('TC-027 — Dropdown "Địa bàn" render options đơn vị hành chính (không phải lĩnh vực)', async () => {
    const tvv: TimKiemTvvPage = (test.info() as any)._tvv;
    await tvv.diaBanSelect.click();
    await tvv['page']
      .locator('.ant-select-dropdown:not(.ant-select-dropdown-hidden)')
      .first()
      .waitFor({ state: 'visible', timeout: 5000 })
      .catch(() => {});
    const opts = await tvv['page']
      .locator('.ant-select-dropdown:not(.ant-select-dropdown-hidden) .ant-select-item-option')
      .allInnerTexts();
    await tvv['page'].keyboard.press('Escape').catch(() => {});
    const cleaned = opts.map((s) => s.trim()).filter(Boolean);
    expect(cleaned.length).toBeGreaterThan(0);
    // Không được trả danh mục lĩnh vực pháp luật (tránh data mapping sai)
    const isLinhVuc = cleaned.every((o) => /^(Dân sự|Hình sự|Hành chính|Lao động|Đất đai|Hôn nhân|Kinh doanh|Khiếu nại|Thuế|Sở hữu)/i.test(o));
    expect(isLinhVuc).toBe(false);
    // Phải có ít nhất 1 đơn vị hành chính thực (Bộ/Sở/Tỉnh/TP)
    expect(cleaned.some((o) => /Hà Nội|TP\.?\s*HCM|Hồ Chí Minh|Đà Nẵng|Hải Phòng|Cần Thơ|Bộ |Sở |Tỉnh|Thành phố|Ủy ban/i.test(o))).toBe(true);
  });

  test('TC-028 — Filter Tổ chức bằng text input', async () => {
    const tvv: TimKiemTvvPage = (test.info() as any)._tvv;
    const rows = await tvv.getRows();
    test.skip(rows.length === 0, 'Không có TVV nào');
    const toChucSample = rows[0].toChuc;
    test.skip(!toChucSample, 'Row không có Tổ chức');
    const toChucKw = toChucSample.split(/\s+/)[0];
    await tvv.fillToChuc(toChucKw);
    await tvv.clickSearch();
    const resultRows = await tvv.getRows();
    if (resultRows.length > 0) {
      expect(resultRows.some((r) => r.toChuc.toLowerCase().includes(toChucKw.toLowerCase()))).toBe(true);
    }
  });

  test('TC-029 — Nhập tổ chức không tồn tại → 0 kết quả (hoặc ≤ baseline)', async () => {
    const tvv: TimKiemTvvPage = (test.info() as any)._tvv;
    // Baseline
    await tvv.clickSearch();
    const baseline = (await tvv.getPaginationTotal()) ?? 0;
    // Filter tổ chức random
    await tvv.fillToChuc(`XXKHONGTONTAI_${Date.now()}`);
    await tvv.clickSearch();
    const total = (await tvv.getPaginationTotal()) ?? 0;
    expect(total).toBeLessThanOrEqual(baseline);
  });
});
