import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { HoiDapListPage } from '../pages/HoiDapListPage';
import { HoiDapFormDrawer } from '../pages/HoiDapFormDrawer';
import { ApiMonitor } from '../../../shared/utils/api-monitor';
import { uniqText } from '../../../shared/utils/data-generator';

const VALID_LINH_VUC = 'Hành chính';
const VALID_KENH = 'Trực tiếp' as const;

async function openAddDrawer(page: import('@playwright/test').Page): Promise<{ list: HoiDapListPage; drawer: HoiDapFormDrawer }> {
  const list = new HoiDapListPage(page);
  await list.navigateViaMenu();
  await list.selectTab('Tất cả');
  await list.clickAddNew();
  const drawer = new HoiDapFormDrawer(page);
  await drawer.waitForOpen();
  return { list, drawer };
}

test.describe('FR-II-01 M5 — Thêm mới (Drawer Form)', () => {
  test('TC-023 Mở Drawer Thêm mới — UI prefill đúng', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const { drawer } = await openAddDrawer(page);

    await expect(drawer.drawerTitle, 'Drawer phải có title chứa "Thêm mới"').toContainText(/Thêm mới|Thêm Hỏi đáp/i);
    expect(await drawer.isMaHoiDapReadonly(), 'Mã hỏi đáp phải readonly khi thêm mới').toBe(true);
    await expect(drawer.saveButton, 'Nút Lưu phải hiển thị').toBeVisible();
    await expect(drawer.cancelButton, 'Nút Hủy phải hiển thị').toBeVisible();
  });

  test('TC-024 Happy path — nhập đủ trường bắt buộc và Lưu', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const { list, drawer } = await openAddDrawer(page);

    const noiDung = uniqText('TC024_HAPPY_FR_II_01');
    const api = new ApiMonitor(page);
    api.start();
    await drawer.fill({
      noiDung,
      linhVuc: VALID_LINH_VUC,
      kenhTiepNhan: VALID_KENH,
      tenNguoiGui: 'Auto Test User',
      emailNguoiGui: 'auto@test.com',
      sdtNguoiGui: '0901234567',
    });
    await drawer.clickSave();
    await drawer.waitForClosed();
    api.stop();

    expect(api.get5xx(), `API 5xx khi tạo HD:\n${api.summary()}`).toEqual([]);

    // Verify bản ghi xuất hiện trong danh sách (search bằng noiDung unique)
    await list.typeKeyword(noiDung);
    await list.clickSearch();
    const rows = await list.getRowsData();
    expect(rows.length, `Phải tìm thấy bản ghi vừa tạo với noi_dung "${noiDung}"`).toBeGreaterThan(0);
    const found = rows.find((r) => (r.noiDung + ' ' + r.maHd).toLowerCase().includes(noiDung.toLowerCase()));
    expect(found, `Row chứa noi_dung "${noiDung}" phải có trong list`).toBeTruthy();
  });

  test('TC-025 Auto-gen mã HD-YYYYMMDD-SEQ', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const { list, drawer } = await openAddDrawer(page);

    const noiDung = uniqText('TC025_AUTOGEN');
    await drawer.fill({ noiDung, linhVuc: VALID_LINH_VUC, kenhTiepNhan: VALID_KENH });
    await drawer.clickSave();
    await drawer.waitForClosed();

    await list.typeKeyword(noiDung);
    await list.clickSearch();
    const rows = await list.getRowsData();
    expect(rows.length, 'Phải tìm thấy bản ghi vừa tạo').toBeGreaterThan(0);

    const created = rows.find((r) => r.noiDung.includes(noiDung) || r.maHd) ?? rows[0];
    expect(created.maHd, `Mã HD phải khớp pattern HD-YYYYMMDD-SEQ. Mã thực tế: "${created.maHd}"`).toMatch(/^HD-\d{8}-\d{1,}$/);
  });

  test('TC-026 ERR-HD-01 — bỏ trống nội dung', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const { drawer } = await openAddDrawer(page);

    await drawer.fill({ linhVuc: VALID_LINH_VUC, kenhTiepNhan: VALID_KENH });
    await drawer.clickSave();

    // Drawer phải còn mở (không submit)
    await expect(drawer.drawer, 'Drawer phải còn mở vì validation fail').toBeVisible();
    const errors = await drawer.getErrorMessages();
    const hasNoiDungError = errors.some((e) => /nội dung|bắt buộc|required/i.test(e));
    expect(hasNoiDungError, `Phải có lỗi cho field Nội dung. Errors: ${JSON.stringify(errors)}`).toBe(true);
  });

  test('TC-027 BVA — nội dung 1 ký tự (min hợp lệ)', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const { drawer } = await openAddDrawer(page);

    await drawer.fill({ noiDung: 'A', linhVuc: VALID_LINH_VUC, kenhTiepNhan: VALID_KENH });
    await drawer.clickSave();
    await drawer.waitForClosed().catch(() => {});

    // Nếu drawer còn mở, kiểm tra error → spec nói 1 char hợp lệ, nếu app reject thì là bug
    if (await drawer.drawer.isVisible().catch(() => false)) {
      const errors = await drawer.getErrorMessages();
      throw new Error(`Spec: 1 ký tự là hợp lệ nhưng app reject. Errors: ${JSON.stringify(errors)}`);
    }
  });

  test('TC-028 BVA — nội dung 5000 ký tự (max boundary hợp lệ)', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const { drawer } = await openAddDrawer(page);

    const noiDung = 'X'.repeat(5000);
    await drawer.fill({ noiDung, linhVuc: VALID_LINH_VUC, kenhTiepNhan: VALID_KENH });
    const actualLength = (await drawer.getNoiDungValue()).length;
    expect(actualLength, 'Textarea phải nhận đủ 5000 ký tự').toBe(5000);
    await drawer.clickSave();
    await drawer.waitForClosed().catch(() => {});

    if (await drawer.drawer.isVisible().catch(() => false)) {
      const errors = await drawer.getErrorMessages();
      throw new Error(`Spec: 5000 ký tự hợp lệ nhưng app reject. Errors: ${JSON.stringify(errors)}`);
    }
  });

  test('TC-029 ERR-HD-02 — nội dung 5001 ký tự (vượt boundary)', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const { drawer } = await openAddDrawer(page);

    const noiDung = 'X'.repeat(5001);
    await drawer.noiDungTextarea.fill(noiDung);
    const actualLength = (await drawer.getNoiDungValue()).length;
    // App có thể tự cắt ở 5000 (UI guard) hoặc cho nhập rồi reject
    if (actualLength === 5000) {
      // App đã guard tại UI — pass
      return;
    }
    expect(actualLength, 'Textarea cho phép nhập > 5000 (chờ server reject)').toBeGreaterThan(5000);

    await drawer.fill({ linhVuc: VALID_LINH_VUC, kenhTiepNhan: VALID_KENH });
    await drawer.clickSave();
    await expect(drawer.drawer, 'Drawer phải còn mở vì server reject').toBeVisible();
    const errors = await drawer.getErrorMessages();
    const hasMaxError = errors.some((e) => /5000|tối đa|max/i.test(e));
    expect(hasMaxError, `Phải có lỗi vượt 5000 ký tự. Errors: ${JSON.stringify(errors)}`).toBe(true);
  });

  test('TC-032 Validation Email — sai format', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const { drawer } = await openAddDrawer(page);
    if (!(await drawer.emailNguoiGuiInput.count())) {
      test.skip(true, 'Form không có field Email');
    }

    await drawer.fill({
      noiDung: uniqText('TC032_BAD_EMAIL'),
      linhVuc: VALID_LINH_VUC,
      kenhTiepNhan: VALID_KENH,
      emailNguoiGui: 'nguyenvana@@.com',
    });
    await drawer.clickSave();

    if (!(await drawer.drawer.isVisible().catch(() => false))) {
      throw new Error('Spec: email sai format phải block submit, nhưng drawer đã đóng (form submit thành công)');
    }
    const errors = await drawer.getErrorMessages();
    const hasEmailError = errors.some((e) => /email|định dạng|invalid|format/i.test(e));
    expect(hasEmailError, `Phải có lỗi email format. Errors: ${JSON.stringify(errors)}`).toBe(true);
  });

  test('TC-033 Validation SĐT — chữ cái không cho phép', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const { drawer } = await openAddDrawer(page);
    if (!(await drawer.sdtNguoiGuiInput.count())) {
      test.skip(true, 'Form không có field SĐT');
    }

    await drawer.fill({
      noiDung: uniqText('TC033_BAD_PHONE'),
      linhVuc: VALID_LINH_VUC,
      kenhTiepNhan: VALID_KENH,
      sdtNguoiGui: '090abc1234',
    });
    await drawer.clickSave();

    if (!(await drawer.drawer.isVisible().catch(() => false))) {
      throw new Error('Spec: SĐT chứa chữ phải block submit, nhưng drawer đã đóng');
    }
    const errors = await drawer.getErrorMessages();
    const hasPhoneError = errors.some((e) => /SĐT|số điện thoại|10-11|chữ số|phone/i.test(e));
    expect(hasPhoneError, `Phải có lỗi SĐT format. Errors: ${JSON.stringify(errors)}`).toBe(true);
  });

  test('TC-034 BVA SĐT — 9 ký tự (dưới min)', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const { drawer } = await openAddDrawer(page);
    if (!(await drawer.sdtNguoiGuiInput.count())) test.skip(true, 'Form không có field SĐT');

    await drawer.fill({
      noiDung: uniqText('TC034_PHONE_9'),
      linhVuc: VALID_LINH_VUC,
      kenhTiepNhan: VALID_KENH,
      sdtNguoiGui: '090123456',
    });
    await drawer.clickSave();
    if (!(await drawer.drawer.isVisible().catch(() => false))) {
      throw new Error('Spec: SĐT 9 chars phải block, nhưng drawer đã đóng');
    }
    const errors = await drawer.getErrorMessages();
    expect(
      errors.some((e) => /10-11|tối thiểu|min|chữ số/i.test(e)),
      `Phải có lỗi SĐT độ dài. Errors: ${JSON.stringify(errors)}`
    ).toBe(true);
  });

  test('TC-035 BVA SĐT — 10 ký tự (boundary OK)', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const { drawer } = await openAddDrawer(page);
    if (!(await drawer.sdtNguoiGuiInput.count())) test.skip(true, 'Form không có field SĐT');

    await drawer.fill({
      noiDung: uniqText('TC035_PHONE_10'),
      linhVuc: VALID_LINH_VUC,
      kenhTiepNhan: VALID_KENH,
      sdtNguoiGui: '0901234567',
    });
    await drawer.clickSave();
    await drawer.waitForClosed().catch(() => {});
    if (await drawer.drawer.isVisible().catch(() => false)) {
      const errors = await drawer.getErrorMessages();
      throw new Error(`Spec: SĐT 10 chars hợp lệ nhưng app reject. Errors: ${JSON.stringify(errors)}`);
    }
  });

  test('TC-036 BVA SĐT — 12 ký tự (vượt max)', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const { drawer } = await openAddDrawer(page);
    if (!(await drawer.sdtNguoiGuiInput.count())) test.skip(true, 'Form không có field SĐT');

    await drawer.fill({
      noiDung: uniqText('TC036_PHONE_12'),
      linhVuc: VALID_LINH_VUC,
      kenhTiepNhan: VALID_KENH,
      sdtNguoiGui: '090123456789',
    });
    await drawer.clickSave();
    if (!(await drawer.drawer.isVisible().catch(() => false))) {
      throw new Error('Spec: SĐT 12 chars phải block submit, nhưng drawer đã đóng');
    }
    const errors = await drawer.getErrorMessages();
    expect(
      errors.some((e) => /10-11|tối đa|max|chữ số/i.test(e)),
      `Phải có lỗi SĐT vượt 11 chars. Errors: ${JSON.stringify(errors)}`
    ).toBe(true);
  });

  test('TC-037 SLA deadline tự tính khi tạo (theo BR-CALC-03)', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const { list, drawer } = await openAddDrawer(page);

    const noiDung = uniqText('TC037_SLA');
    await drawer.fill({ noiDung, linhVuc: VALID_LINH_VUC, kenhTiepNhan: VALID_KENH });
    await drawer.clickSave();
    await drawer.waitForClosed();

    await list.typeKeyword(noiDung);
    await list.clickSearch();
    const rows = await list.getRowsData();
    expect(rows.length, 'Phải có bản ghi vừa tạo').toBeGreaterThan(0);

    // Verify deadline có format dd/mm/yyyy và là 1 ngày trong tương lai
    const created = rows[0];
    const deadlineCol = created.hanXuLy || created.sla;
    const m = deadlineCol.match(/(\d{2})\/(\d{2})\/(\d{4})/);
    expect(m, `Deadline column phải có format dd/mm/yyyy. Actual: "${deadlineCol}"`).not.toBeNull();
    if (m) {
      const dl = new Date(parseInt(m[3]), parseInt(m[2]) - 1, parseInt(m[1])).getTime();
      const today = new Date(); today.setHours(0, 0, 0, 0);
      expect(dl, 'Deadline phải >= hôm nay').toBeGreaterThanOrEqual(today.getTime());
    }
  });

  test('TC-038 Counter ký tự cập nhật real-time khi gõ', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const { drawer } = await openAddDrawer(page);
    if (!(await drawer.noiDungCounter.count())) {
      test.skip(true, 'Form không có counter ký tự');
    }
    await drawer.noiDungTextarea.fill('Hello World');
    const counter = await drawer.getCounterText();
    expect(counter, `Counter phải chứa "11" (độ dài "Hello World"). Actual: "${counter}"`).toMatch(/11/);
  });

  test('TC-039 Doanh nghiệp autocomplete khi gõ ≥3 ký tự (smoke)', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const { drawer } = await openAddDrawer(page);
    if (!(await drawer.doanhNghiepInput.count())) {
      test.skip(true, 'Form không có field Doanh nghiệp');
    }
    await drawer.doanhNghiepInput.fill('Côn');
    await page.waitForTimeout(800);
    const errors = await drawer.getErrorMessages();
    expect(errors.filter((e) => /lỗi|error/i.test(e)), 'Không có lỗi khi gõ vào ô DN').toEqual([]);
  });

  test('TC-040 Click Hủy khi form rỗng — đóng drawer ngay', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const { drawer } = await openAddDrawer(page);
    await drawer.clickCancel();
    await drawer.waitForClosed();
  });
});
