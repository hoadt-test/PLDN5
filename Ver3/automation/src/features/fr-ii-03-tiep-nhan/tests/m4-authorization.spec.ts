import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { HoiDapTiepNhanPage, STATUS_LABELS } from '../pages/HoiDapTiepNhanPage';
import { gotoHoiDapList, openFirstRecordWithStatus } from '../pages/helpers';

test.describe('FR-II-03 M4 — Phân quyền dữ liệu (BR-AUTH-08 + BR-AUTH-04)', () => {
  test('TC-024 Ngang cấp BN-A KHÔNG thấy HD của ĐP-B (cross don_vi)', async ({ loggedInAs }) => {
    // Lấy danh sách HD MOI mà CB Tỉnh Sở TP Hà Nội thấy được
    const { page: pageDp, account: accDp } = await loggedInAs('canbo_tinh');
    const listDp = await gotoHoiDapList(pageDp, accDp);
    await listDp.selectTab('Tất cả');
    const dpRows = await listDp.getRows();
    const dpRow = dpRows.find((r) => r.trangThai === STATUS_LABELS.MOI && r.detailHref);
    test.skip(!dpRow, 'Không có HD MOI thuộc Sở TP Hà Nội để kiểm tra');

    const dpHref = dpRow!.detailHref!;

    // Thử cùng HD đó với canbo_bn (Bộ KH&ĐT) — ngang cấp khác đơn vị
    const { page: pageBn, account: accBn } = await loggedInAs('canbo_bn');
    // Pre-warm session via /hoi-dap then jump to detail
    await gotoHoiDapList(pageBn, accBn);
    await pageBn.goto(dpHref);
    await pageBn.waitForLoadState('networkidle');
    const detailBn = new HoiDapTiepNhanPage(pageBn);
    const headingVisible = await detailBn.heading.isVisible({ timeout: 5_000 }).catch(() => false);

    // Mong đợi (BR-AUTH-08): bị chặn — KHÔNG load detail HOẶC không có nút Tiếp nhận
    if (headingVisible) {
      // App đã render detail nhưng phân quyền vẫn phải chặn nút Tiếp nhận
      expect(
        await detailBn.isTiepNhanVisible(2000),
        'BR-AUTH-08 vi phạm: BN nhìn thấy + bấm được Tiếp nhận của HD ĐP'
      ).toBe(false);
    } else {
      // 403/404/redirect = đáp ứng spec
      const url = pageBn.url();
      expect(/\/403|\/login|\/hoi-dap$/.test(url), `BN bị redirect/chặn: ${url}`).toBe(true);
    }
  });

  test('TC-025 BN khác Bộ KHÔNG thấy HD — sanity (cross-Bộ)', async ({ loggedInAs }) => {
    // Tương tự TC-024 nhưng CB ĐP truy cập HD do BN khác sở hữu (nếu có).
    const { page: pageBn, account: accBn } = await loggedInAs('canbo_bn');
    const listBn = await gotoHoiDapList(pageBn, accBn);
    await listBn.selectTab('Tất cả');
    const bnRows = await listBn.getRows();
    const bnRow = bnRows.find((r) => r.trangThai === STATUS_LABELS.MOI && r.detailHref);
    test.skip(!bnRow, 'Không có HD MOI thuộc Bộ KH&ĐT để kiểm tra cross-Bộ');

    const { page: pageDp, account: accDp2 } = await loggedInAs('canbo_tinh');
    await gotoHoiDapList(pageDp, accDp2);
    await pageDp.goto(bnRow!.detailHref!);
    await pageDp.waitForLoadState('networkidle');
    const detail = new HoiDapTiepNhanPage(pageDp);
    const loaded = await detail.heading.isVisible({ timeout: 5_000 }).catch(() => false);
    if (loaded) {
      expect(await detail.isTiepNhanVisible(2000), 'CB Tỉnh KHÔNG được phép tiếp nhận HD của BN khác').toBe(false);
    } else {
      expect(/\/403|\/login|\/hoi-dap$/.test(pageDp.url()), `CB Tỉnh bị chặn: ${pageDp.url()}`).toBe(true);
    }
  });

  test('TC-026 CB TW (Cục BTTP) thấy + tiếp nhận được HD toàn quốc (BR-AUTH-04)', async ({
    loggedInAs,
  }) => {
    const { page, account } = await loggedInAs('canbo_tw');
    const list = await gotoHoiDapList(page, account);
    await list.selectTab('Tất cả');
    const rows = await list.getRows();
    expect(rows.length, 'TW phải thấy ≥1 HD trong dataset toàn quốc').toBeGreaterThan(0);
    const moi = rows.find((r) => r.trangThai === STATUS_LABELS.MOI && r.detailHref);
    test.skip(!moi, 'Không có HD MOI nào trong dataset cho TW');
    await page.goto(moi!.detailHref!);
    await page.waitForLoadState('networkidle');
    const detail = new HoiDapTiepNhanPage(page);
    await detail.waitForLoaded();
    expect(await detail.getStatusTagText()).toBe(STATUS_LABELS.MOI);
    // BR-AUTH-04: TW phải bấm được Tiếp nhận
    expect(await detail.isTiepNhanVisible(), 'BR-AUTH-04: TW phải có nút Tiếp nhận cho HD toàn quốc').toBe(true);
  });

  test.fixme(
    'TC-027 User thuộc đơn vị bị disable (don_vi.is_active=0) — KHÔNG được tiếp nhận — fixme: cần admin endpoint để toggle is_active',
    async () => {}
  );
});
