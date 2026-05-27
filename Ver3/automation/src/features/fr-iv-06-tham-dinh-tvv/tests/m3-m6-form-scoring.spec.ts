/**
 * FR-IV-06 / M03-M06 — Form chấm điểm 4 nhóm tiêu chí.
 * App implementation:
 * - Điểm nhóm 2/3: ant-slider (bước 1, range 0-10, default 5) — KHÔNG phải text input.
 *   ⇒ Các TC "vượt trần / âm / chữ / thập phân" không thể trigger qua UI (slider tự giới hạn).
 *   ⇒ Verify qua aria-valuemin/valuemax thay vì nhập sai.
 * - Nhóm 1: radio Đạt/Không đạt (không có 4 checkbox như SRS)
 * - Nhóm 4: checkbox "Có tham gia mạng lưới"
 */
import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { TuVanVienListPage } from '../../fr-iv-01-quan-ly-tvv/pages/TuVanVienListPage';
import { openThamDinhForm } from '../pages/helpers';

test.describe('[FR-IV-06 / M03] Nhóm 1 — Pháp lý', () => {
  test.setTimeout(120_000);

  test('LUATDN5_FR-IV-06_TC_006 — Chọn radio "Đạt" → kết luận ĐẠT check được', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const { td } = await openThamDinhForm(page, { rowIndex: 0 });
    await td.chooseNhom1(true);
    await expect(td.nhom1RadioDat.locator('input[type="radio"]')).toBeChecked();
    await td.chooseKetLuan('DAT');
    await expect(td.radioDat.locator('input[type="radio"]')).toBeChecked();
  });

  test('LUATDN5_FR-IV-06_TC_007 — Chọn "Không đạt" → kết luận ĐẠT bị chặn', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const { td } = await openThamDinhForm(page, { rowIndex: 1 });
    await td.chooseNhom1(false);
    await expect(td.nhom1RadioKhongDat.locator('input[type="radio"]')).toBeChecked();
    await td.radioDat.click().catch(() => {});
    await page.waitForTimeout(300);
    const datInput = td.radioDat.locator('input[type="radio"]');
    const isDisabled = await datInput.isDisabled().catch(() => false);
    const isChecked = await datInput.isChecked().catch(() => false);
    expect(isDisabled || !isChecked).toBe(true);
  });

  test.fixme(
    'LUATDN5_FR-IV-06_TC_008 — Nhóm 1 bắt buộc (empty → error khi Gửi KQ)',
    async () => {
      // Cần submit để trigger — mutation, skip.
    },
  );
});

test.describe('[FR-IV-06 / M04] Nhóm 2 — Năng lực (ant-slider 0-10)', () => {
  test.setTimeout(120_000);

  test('LUATDN5_FR-IV-06_TC_009 — Slider điểm biên dưới 0 qua Home key', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const { td } = await openThamDinhForm(page, { rowIndex: 2 });
    await td.fillNhom2Diem(0);
    expect(await td.getNhom2Diem()).toBe(0);
  });

  test('LUATDN5_FR-IV-06_TC_010 — Slider điểm biên trên 10', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const { td } = await openThamDinhForm(page, { rowIndex: 3 });
    await td.fillNhom2Diem(10);
    expect(await td.getNhom2Diem()).toBe(10);
  });

  test('LUATDN5_FR-IV-06_TC_011 — App enforce max=10 qua aria-valuemax (không thể vượt 10)', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const { td } = await openThamDinhForm(page, { rowIndex: 4 });
    const { min, max } = await td.getNhom2Bounds();
    expect(min).toBe(0);
    expect(max).toBe(10);
    // Cố ép slider > 10 qua handle.press('ArrowRight') nhiều lần
    await td.fillNhom2Diem(10);
    for (let i = 0; i < 10; i++) {
      await td.nhom2SliderHandle.press('ArrowRight');
    }
    await page.waitForTimeout(300);
    expect(await td.getNhom2Diem()).toBeLessThanOrEqual(10);
  });

  test('LUATDN5_FR-IV-06_TC_012 — App enforce min=0 qua aria-valuemin (không thể âm)', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const { td } = await openThamDinhForm(page, { rowIndex: 5 });
    // Về 0 rồi cố ép âm qua ArrowLeft
    await td.fillNhom2Diem(0);
    for (let i = 0; i < 10; i++) {
      await td.nhom2SliderHandle.press('ArrowLeft');
    }
    await page.waitForTimeout(300);
    expect(await td.getNhom2Diem()).toBeGreaterThanOrEqual(0);
  });

  test.fixme(
    'LUATDN5_FR-IV-06_TC_013 — N/A: slider không chấp nhận text input (cơ chế UI khác spec)',
    async () => {
      // Spec giả định input text — app dùng slider nên không thể "nhập chữ". TC không áp dụng.
    },
  );

  test.fixme(
    'LUATDN5_FR-IV-06_TC_014 — N/A: slider bước=1 (integer), không có value 8.5',
    async () => {
      // Spec giả định decimal — app dùng slider integer. TC không áp dụng.
    },
  );

  test.fixme(
    'LUATDN5_FR-IV-06_TC_015 — Nhóm 2 bắt buộc (empty → error khi Gửi KQ)',
    async () => {
      // Slider luôn có value (default 5). Cần submit → mutation, fixme.
    },
  );
});

test.describe('[FR-IV-06 / M05] Nhóm 3 — Hiệu quả & Uy tín', () => {
  test.setTimeout(120_000);

  test('LUATDN5_FR-IV-06_TC_016 — Tick N/A → slider điểm Nhóm 3 aria-disabled hoặc N/A checked', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const { td } = await openThamDinhForm(page, { rowIndex: 6 });
    await td.toggleNhom3Na(true);
    await page.waitForTimeout(400);
    // Verify checkbox N/A checked
    const naInput = td.nhom3NaCheckbox.locator('input[type="checkbox"]');
    await expect(naInput).toBeChecked();
    // Verify slider Nhóm 3 disabled hoặc hidden
    const sliderCount = await td.nhom3SliderHandle.count();
    if (sliderCount > 0) {
      const ariaDisabled = await td.nhom3SliderHandle.getAttribute('aria-disabled');
      const tabindex = await td.nhom3SliderHandle.getAttribute('tabindex');
      expect(ariaDisabled === 'true' || tabindex === '-1' || !(await td.nhom3SliderHandle.isVisible())).toBe(true);
    }
  });

  test('LUATDN5_FR-IV-06_TC_017 — Slider Nhóm 3 set giá trị 7', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const { td } = await openThamDinhForm(page, { rowIndex: 7 });
    await td.toggleNhom3Na(false);
    await page.waitForTimeout(300);
    await td.fillNhom3Diem(7);
    expect(await td.getNhom3Diem()).toBe(7);
  });

  test('LUATDN5_FR-IV-06_TC_018 — N/A không chặn chọn kết luận ĐẠT (UI)', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const { td } = await openThamDinhForm(page, { rowIndex: 8 });
    await td.chooseNhom1(true);
    await td.toggleNhom3Na(true);
    await td.fillNhom2Diem(8);
    await td.toggleNhom4Co(true);
    await td.chooseKetLuan('DAT');
    await expect(td.radioDat.locator('input[type="radio"]')).toBeChecked();
  });
});

test.describe('[FR-IV-06 / M06] Nhóm 4 — Mạng lưới', () => {
  test.setTimeout(120_000);

  test('LUATDN5_FR-IV-06_TC_019 — Tick "Có tham gia mạng lưới"', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const { td } = await openThamDinhForm(page, { rowIndex: 9 });
    await td.toggleNhom4Co(true);
    await expect(td.nhom4CoCheckbox.locator('input[type="checkbox"]')).toBeChecked();
  });

  test.fixme(
    'LUATDN5_FR-IV-06_TC_020 — Nhóm 4 bắt buộc (empty → error)',
    async () => {
      // Cần submit — mutation.
    },
  );
});

test.describe('[FR-IV-06 / M10] List pagination & filter', () => {
  test.setTimeout(120_000);

  test('LUATDN5_FR-IV-06_TC_044 — 5 tab SM-TVV render + pagination', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const list = new TuVanVienListPage(page);
    await list.gotoViaSidebar();
    await list.waitLoaded();
    const allTabs = await list.tabs.allInnerTexts();
    const joined = allTabs.join('|');
    expect(joined).toMatch(/Đang hoạt động/i);
    expect(joined).toMatch(/Tạm dừng/i);
    expect(joined).toMatch(/Mới đăng ký/i);
    expect(joined).toMatch(/Chờ thẩm định/i);
    expect(joined).toMatch(/Chờ phê duyệt/i);
    await list.clickTab(/Mới đăng ký/i);
    await page.waitForTimeout(600);
    const rows = await list.tableRows.count();
    expect(rows).toBeGreaterThan(0);
    const pagText = await list.getPaginationText();
    expect(typeof pagText).toBe('string');
  });
});
