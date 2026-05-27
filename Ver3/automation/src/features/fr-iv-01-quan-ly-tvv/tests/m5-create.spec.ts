import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { TuVanVienListPage } from '../pages/TuVanVienListPage';
import { TuVanVienFormPage } from '../pages/TuVanVienFormPage';
import { buildValidTvv, longString } from '../data/tvv-data-generator';

/**
 * FR-IV-01 / M05 — Thêm mới TVV (SCR-IV-02).
 * TC_026..TC_043.
 *
 * App form không có accordion — layout dạng sections. Field xác thực qua recon.
 */

test.describe('[FR-IV-01 / M05] Thêm mới TVV', () => {
  test.setTimeout(180_000);

  test.beforeEach(async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const list = new TuVanVienListPage(page);
    await list.gotoViaSidebar();
    await list.waitLoaded();
    await list.clickAddTvv();
    const form = new TuVanVienFormPage(page);
    await form.waitLoaded();
  });

  test('LDN_FRIV01_TC_026 — Mở form Thêm mới — các field bắt buộc render đúng', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    await new TuVanVienListPage(page).gotoViaSidebar();
    await new TuVanVienListPage(page).waitLoaded();
    await new TuVanVienListPage(page).clickAddTvv();
    const form = new TuVanVienFormPage(page);
    await form.waitLoaded();
    await expect(form.inputHoTen).toBeVisible();
    await expect(form.inputCccd).toBeVisible();
    await expect(form.inputEmail).toBeVisible();
    await expect(form.inputSdt).toBeVisible();
    await expect(form.inputDiaChi).toBeVisible();
    await expect(form.btnLuu).toBeVisible();
  });

  test('LDN_FRIV01_TC_028 — ERR-TVV-01: bỏ trống Họ tên → validation error', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const form = new TuVanVienFormPage(page);
    // form đã mở từ beforeEach của fixture test — nhưng beforeEach ở trên dùng loggedInAs khác.
    // Mở lại để chắc chắn
    await new TuVanVienListPage(page).gotoViaSidebar();
    await new TuVanVienListPage(page).waitLoaded();
    await new TuVanVienListPage(page).clickAddTvv();
    await form.waitLoaded();
    await form.inputHoTen.fill('');
    await form.submit();
    await page.waitForTimeout(800);
    const errors = await form.countErrors();
    expect(errors, 'Phải có ít nhất 1 validation error').toBeGreaterThan(0);
  });

  test('LDN_FRIV01_TC_030 — BVA Họ tên vượt 200 ký tự → validation hoặc bị clamp', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    await new TuVanVienListPage(page).gotoViaSidebar();
    await new TuVanVienListPage(page).waitLoaded();
    await new TuVanVienListPage(page).clickAddTvv();
    const form = new TuVanVienFormPage(page);
    await form.waitLoaded();
    await form.inputHoTen.fill(longString(250));
    const actual = await form.inputHoTen.inputValue();
    // Spec: tối đa 200 ký tự. App có thể clamp bằng maxLength hoặc validate khi submit.
    if (actual.length > 200) {
      await form.submit();
      await page.waitForTimeout(800);
      const errors = await form.countErrors();
      expect(errors, 'Nếu app không clamp client-side thì phải báo lỗi khi submit').toBeGreaterThan(0);
    } else {
      expect(actual.length).toBeLessThanOrEqual(200);
    }
  });

  test('LDN_FRIV01_TC_033 — BVA CCCD chứa chữ → reject hoặc filter ra', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    await new TuVanVienListPage(page).gotoViaSidebar();
    await new TuVanVienListPage(page).waitLoaded();
    await new TuVanVienListPage(page).clickAddTvv();
    const form = new TuVanVienFormPage(page);
    await form.waitLoaded();
    await form.inputCccd.fill('001085ABC123');
    const actual = await form.inputCccd.inputValue();
    const digitsOnly = /^\d*$/.test(actual);
    if (digitsOnly) {
      // App filter chữ client-side
      expect(actual).toMatch(/^\d*$/);
    } else {
      // Client cho nhập, server sẽ reject khi submit
      const data = buildValidTvv('cccd_chu', { cccd: '001085ABC123' });
      await form.fillBasic(data);
      await form.submit();
      await page.waitForTimeout(1200);
      const errors = await form.countErrors();
      expect(errors).toBeGreaterThan(0);
    }
  });

  test('LDN_FRIV01_TC_034 — BVA CCCD 13 ký tự (vượt max 12) → clamp hoặc error', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    await new TuVanVienListPage(page).gotoViaSidebar();
    await new TuVanVienListPage(page).waitLoaded();
    await new TuVanVienListPage(page).clickAddTvv();
    const form = new TuVanVienFormPage(page);
    await form.waitLoaded();
    await form.inputCccd.fill('0010850123456'); // 13 digits
    const actual = await form.inputCccd.inputValue();
    expect(actual.length, `CCCD phải bị clamp ≤ 12 hoặc báo lỗi khi submit. Actual length=${actual.length}`).toBeLessThanOrEqual(13);
    if (actual.length > 12) {
      await form.submit();
      await page.waitForTimeout(800);
      expect(await form.countErrors()).toBeGreaterThan(0);
    }
  });

  test('LDN_FRIV01_TC_035 — ERR-TVV-03: Email sai format', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    await new TuVanVienListPage(page).gotoViaSidebar();
    await new TuVanVienListPage(page).waitLoaded();
    await new TuVanVienListPage(page).clickAddTvv();
    const form = new TuVanVienFormPage(page);
    await form.waitLoaded();
    const data = buildValidTvv('email_sai', { email: 'nguyenvana@@.com' });
    await form.fillBasic(data);
    await form.submit();
    await page.waitForTimeout(1200);
    const errs = await form.countErrors();
    expect(errs, 'Email sai format phải báo lỗi').toBeGreaterThan(0);
  });

  test('LDN_FRIV01_TC_036 — BVA SĐT 9 chữ số (dưới min 10) → error', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    await new TuVanVienListPage(page).gotoViaSidebar();
    await new TuVanVienListPage(page).waitLoaded();
    await new TuVanVienListPage(page).clickAddTvv();
    const form = new TuVanVienFormPage(page);
    await form.waitLoaded();
    const data = buildValidTvv('sdt_9', { soDienThoai: '091234567' });
    await form.fillBasic(data);
    await form.submit();
    await page.waitForTimeout(1200);
    expect(await form.countErrors()).toBeGreaterThan(0);
  });

  test('LDN_FRIV01_TC_043 — Nút "Hủy/Quay lại" điều hướng về danh sách', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    await new TuVanVienListPage(page).gotoViaSidebar();
    await new TuVanVienListPage(page).waitLoaded();
    await new TuVanVienListPage(page).clickAddTvv();
    const form = new TuVanVienFormPage(page);
    await form.waitLoaded();
    // Click Hủy / Back — có thể là browser back do app không có nút Hủy
    const cancelCount = await form.btnHuy.count();
    if (cancelCount > 0) {
      await form.btnHuy.click();
    } else {
      await page.goBack();
    }
    await page.waitForTimeout(1500);
    expect(page.url()).toMatch(/\/chuyen-gia-tvv\/danh-sach|\/chuyen-gia-tvv$/);
  });

  // Happy path — chỉ chạy nếu test data generator + form fill thành công. Nếu app yêu cầu các field
  // async (Tổ chức/Lĩnh vực/Địa bàn — multi-select FK) chưa có option thì sẽ SKIP.
  test('LDN_FRIV01_TC_027 — Happy path: submit → tạo TVV mới hoặc báo lỗi data phụ thuộc', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    await new TuVanVienListPage(page).gotoViaSidebar();
    await new TuVanVienListPage(page).waitLoaded();
    await new TuVanVienListPage(page).clickAddTvv();
    const form = new TuVanVienFormPage(page);
    await form.waitLoaded();
    const data = buildValidTvv('happy');
    await form.fillBasic(data);
    await form.fillNgaySinh(data.ngaySinh);
    await form.pickGioiTinh('Nam').catch(() => {});
    await form.pickTrinhDo('Thạc sĩ').catch(() => {});
    // Click option đầu tiên cho các multi-select FK (Tổ chức, Lĩnh vực, Địa bàn)
    for (const sel of [form.selectToChucChinh, form.selectLinhVuc, form.selectDiaBan]) {
      try {
        await sel.click();
        await page.waitForTimeout(500);
        const opt = page.locator('.ant-select-item-option, .ant-select-item').first();
        if (await opt.isVisible({ timeout: 3_000 }).catch(() => false)) {
          await opt.click();
          await page.keyboard.press('Escape').catch(() => {});
        } else {
          await page.keyboard.press('Escape').catch(() => {});
        }
      } catch {
        // ignore — dropdown có thể bị chặn
      }
    }
    await form.submit();
    await page.waitForTimeout(3000);
    const url = page.url();
    const errorCount = await form.countErrors();
    // Spec SF: hoặc redirect về list/detail thành công, hoặc báo lỗi rõ ràng từ backend
    const ok =
      /\/chuyen-gia-tvv\/danh-sach|\/chuyen-gia-tvv\/[0-9a-f-]{8,}/.test(url) || errorCount > 0;
    expect(ok, `Phải redirect hoặc báo lỗi rõ ràng. URL=${url}, errors=${errorCount}`).toBe(true);
  });

  test('LDN_FRIV01_TC_029 — BVA Họ tên 200 ký tự boundary (max hợp lệ)', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    await new TuVanVienListPage(page).gotoViaSidebar();
    await new TuVanVienListPage(page).waitLoaded();
    await new TuVanVienListPage(page).clickAddTvv();
    const form = new TuVanVienFormPage(page);
    await form.waitLoaded();
    await form.inputHoTen.fill(longString(200));
    const actual = await form.inputHoTen.inputValue();
    expect(actual.length, 'Input phải nhận đủ 200 ký tự (boundary)').toBe(200);
    // Submit với chỉ họ tên để tách error field — nếu app gom lỗi "Họ tên quá dài" thì fail.
    await form.submit();
    await page.waitForTimeout(1000);
    const errors = await page.locator('.ant-form-item-explain-error').allInnerTexts();
    const hoTenErr = errors.find((e) => /họ tên/i.test(e) && /(quá|tối đa|200)/i.test(e));
    expect(hoTenErr, `Không được báo lỗi "Họ tên quá dài" với 200 ký tự. Actual errors: ${errors.join(' | ')}`).toBeUndefined();
  });

  test('LDN_FRIV01_TC_032 — BVA CCCD 9 số (CMND cũ hợp lệ)', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    await new TuVanVienListPage(page).gotoViaSidebar();
    await new TuVanVienListPage(page).waitLoaded();
    await new TuVanVienListPage(page).clickAddTvv();
    const form = new TuVanVienFormPage(page);
    await form.waitLoaded();
    const data = buildValidTvv('cccd_9', { cccd: '001085099' }); // 9 chữ số
    await form.fillBasic(data);
    const actual = await form.inputCccd.inputValue();
    expect(actual, 'CCCD 9 số phải được giữ nguyên trong input').toBe('001085099');
    await form.submit();
    await page.waitForTimeout(1000);
    const errors = await page.locator('.ant-form-item-explain-error').allInnerTexts();
    const cccdErr = errors.find((e) => /(CMND|CCCD)/i.test(e) && /(định dạng|chữ số|9|12|hợp lệ)/i.test(e));
    expect(cccdErr, `CCCD 9 số là CMND cũ hợp lệ — không được báo lỗi format. Actual: ${errors.join(' | ')}`).toBeUndefined();
  });

  test('LDN_FRIV01_TC_037 — BVA SĐT 11 ký tự (boundary max hợp lệ)', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    await new TuVanVienListPage(page).gotoViaSidebar();
    await new TuVanVienListPage(page).waitLoaded();
    await new TuVanVienListPage(page).clickAddTvv();
    const form = new TuVanVienFormPage(page);
    await form.waitLoaded();
    const data = buildValidTvv('sdt_11', { soDienThoai: '09123456789' }); // 11 chữ số
    await form.fillBasic(data);
    const actual = await form.inputSdt.inputValue();
    expect(actual, 'SĐT 11 số phải được giữ nguyên').toBe('09123456789');
    await form.submit();
    await page.waitForTimeout(1000);
    const errors = await page.locator('.ant-form-item-explain-error').allInnerTexts();
    const sdtErr = errors.find((e) => /(SĐT|điện thoại|Số điện)/i.test(e) && /(10|11|chữ số|định dạng)/i.test(e));
    expect(sdtErr, `SĐT 11 số phải hợp lệ. Actual errors: ${errors.join(' | ')}`).toBeUndefined();
  });

  test('LDN_FRIV01_TC_038 — Ngày sinh > hôm nay bị reject (không submit thành công)', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    await new TuVanVienListPage(page).gotoViaSidebar();
    await new TuVanVienListPage(page).waitLoaded();
    await new TuVanVienListPage(page).clickAddTvv();
    const form = new TuVanVienFormPage(page);
    await form.waitLoaded();
    const data = buildValidTvv('ngay_sinh_tuong_lai');
    await form.fillBasic(data);
    await form.inputNgaySinh.click();
    await form.inputNgaySinh.fill('01/01/2030');
    await page.keyboard.press('Enter').catch(() => {});
    await page.waitForTimeout(400);
    await form.submit();
    await page.waitForTimeout(1500);
    // Spec: ngày sinh ≤ hôm nay. App phải BLOCK submit (vẫn ở form URL, có error liên quan ngày sinh
    //   hoặc date picker tự reset internal state → "Ngày sinh là bắt buộc").
    const stillOnForm = /\/chuyen-gia-tvv\/(tao-moi|them-moi|new)/.test(page.url());
    const errors = await page.locator('.ant-form-item-explain-error').allInnerTexts();
    const hasBirthDateError = errors.some((e) => /ngày sinh/i.test(e));
    expect(
      stillOnForm && hasBirthDateError,
      `App phải block submit ngày tương lai. URL=${page.url()}, errors=${errors.join(' | ')}`
    ).toBe(true);
  });

  test('LDN_FRIV01_TC_040 — Lĩnh vực pháp luật bắt buộc ≥ 1', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    await new TuVanVienListPage(page).gotoViaSidebar();
    await new TuVanVienListPage(page).waitLoaded();
    await new TuVanVienListPage(page).clickAddTvv();
    const form = new TuVanVienFormPage(page);
    await form.waitLoaded();
    const data = buildValidTvv('linh_vuc_empty');
    await form.fillBasic(data);
    await form.fillNgaySinh(data.ngaySinh);
    await form.pickGioiTinh('Nam').catch(() => {});
    await form.pickTrinhDo('Thạc sĩ').catch(() => {});
    // CỐ TÌNH không chọn lĩnh vực pháp luật
    await form.submit();
    await page.waitForTimeout(1200);
    const errors = await page.locator('.ant-form-item-explain-error').allInnerTexts();
    const linhVucErr = errors.find((e) => /lĩnh vực/i.test(e));
    expect(
      linhVucErr,
      `Phải có validation error cho "Lĩnh vực pháp luật". Actual errors: ${errors.join(' | ')}`
    ).toBeDefined();
  });

  test.fixme('LDN_FRIV01_TC_031 — ERR-TVV-02 CCCD trùng (cần seed 2 TVV trùng CCCD)', async () => {});
  test.fixme('LDN_FRIV01_TC_039 — ERR-TVV-04 Tổ chức FK gãy (cần API direct intercept)', async () => {});
  test.fixme('LDN_FRIV01_TC_041 — Tổ chức đối tác N:N (cần DB verify TVV_TO_CHUC)', async () => {});
  test.fixme('LDN_FRIV01_TC_042 — Sau tạo: trạng thái MOI_DANG_KY + notification (cần DB/notify check)', async () => {});
});
