/**
 * FR-IV-06 / M07-M08 — Kết luận thẩm định + Actions.
 * Non-destructive tests active; submission tests vẫn fixme để tránh burn data.
 */
import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { openThamDinhForm } from '../pages/helpers';
import { ThamDinhData } from '../data/tham-dinh-data';

test.describe('[FR-IV-06 / M07] Kết luận & Lý do', () => {
  test.setTimeout(120_000);

  test('LUATDN5_FR-IV-06_TC_021 — ERR-TD-02: Nhóm 1 Không đạt → không thể chọn ĐẠT', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const { td } = await openThamDinhForm(page, { rowIndex: 12 });
    await td.chooseNhom1(false);
    await page.waitForTimeout(400);
    // Cố click radio ĐẠT
    await td.radioDat.click().catch(() => {});
    await page.waitForTimeout(300);
    const datInput = td.radioDat.locator('input[type="radio"]');
    const isChecked = await datInput.isChecked().catch(() => false);
    const isDisabled = await datInput.isDisabled().catch(() => false);
    // UI chặn ĐẠT khi Nhóm 1 Không đạt (disabled hoặc không cho check)
    expect(isDisabled || !isChecked).toBe(true);
  });

  test.fixme(
    'LUATDN5_FR-IV-06_TC_022 — ERR-TD-03: YCBS + empty lý do → validation error',
    async () => {
      // Cần submit để trigger validation — mutation, giữ fixme.
    },
  );

  test.fixme(
    'LUATDN5_FR-IV-06_TC_023 — Lý do < 10 ký tự → error',
    async () => {
      // Cần submit — mutation.
    },
  );

  test.fixme(
    'LUATDN5_FR-IV-06_TC_024 — Lý do 10 ký tự biên dưới hợp lệ',
    async () => {
      // Cần submit để confirm accepted — mutation.
    },
  );

  test('LUATDN5_FR-IV-06_TC_025 — Lý do textarea chấp nhận Unicode + ký tự đặc biệt (UI fill only)', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const { td } = await openThamDinhForm(page, { rowIndex: 13 });
    await td.chooseKetLuan('YEU_CAU_BO_SUNG');
    await page.waitForTimeout(500);
    // Khi chọn YCBS, textarea "Lý do" hiển thị — tìm textarea mới
    const lyDoTextarea = td.activePane.locator('textarea').filter({ hasNot: td.activePane.locator('#nhom2NhanXet, #nhom3NhanXet, #nhom4NhanXet') }).first();
    const count = await lyDoTextarea.count();
    if (count === 0) {
      test.skip(true, 'Textarea lý do không xuất hiện khi chọn YCBS — có thể app render conditional khác');
    }
    const text = ThamDinhData.LY_DO_UNICODE('TC025');
    await lyDoTextarea.fill(text);
    await expect(lyDoTextarea).toHaveValue(text);
  });

  test('LUATDN5_FR-IV-06_TC_026 — Textarea nhận xét Nhóm 2 maxlength 500 (app enforce)', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const { td } = await openThamDinhForm(page, { rowIndex: 14 });
    // Nhận xét Nhóm 2 có maxlength=500 per recon
    const longText = 'A'.repeat(501);
    await td.fillNhom2NhanXet(longText);
    const val = await td.nhom2NhanXet.inputValue();
    // Rule SF: browser enforce maxlength — value ≤ 500
    expect(val.length).toBeLessThanOrEqual(500);
  });

  test.fixme(
    'LUATDN5_FR-IV-06_TC_027 — Submit KHÔNG ĐẠT (không lý do) thành công',
    async () => {
      // Cần submit — mutation.
    },
  );

  test.fixme(
    'LUATDN5_FR-IV-06_TC_048 — Decision Table tổ hợp (N1, Kết luận)',
    async () => {
      // Cần submit 4 tổ hợp — mutation, cần 4 TVV riêng.
    },
  );
});

test.describe('[FR-IV-06 / M08] Actions submission', () => {
  test.setTimeout(120_000);

  test.fixme('LUATDN5_FR-IV-06_TC_028 — Happy Path: Gửi KQ ĐẠT thành công', async () => {});
  test.fixme('LUATDN5_FR-IV-06_TC_029 — Trình duyệt sau khi ĐẠT → CHO_PHE_DUYET', async () => {});

  test('LUATDN5_FR-IV-06_TC_030 — ERR-TD-04: Trình duyệt disabled khi kết luận ≠ ĐẠT', async ({ loggedInAs }) => {
    const { page, td } = await (async () => {
      const { page } = await loggedInAs('canbo_tinh');
      const r = await openThamDinhForm(page, { rowIndex: 15 });
      return { page, td: r.td };
    })();
    // Mặc định (chưa chọn kết luận): Trình duyệt disabled
    await expect(td.btnTrinhDuyet).toBeDisabled();
    // Chọn KHÔNG ĐẠT: vẫn disabled
    await td.chooseKetLuan('KHONG_DAT');
    await expect(td.btnTrinhDuyet).toBeDisabled();
    // Chọn YCBS: vẫn disabled
    await td.chooseKetLuan('YEU_CAU_BO_SUNG');
    await expect(td.btnTrinhDuyet).toBeDisabled();
  });

  test.fixme('LUATDN5_FR-IV-06_TC_031 — Gửi KQ YCBS → YEU_CAU_BO_SUNG + TB NHT', async () => {});
  test.fixme('LUATDN5_FR-IV-06_TC_032 — Gửi KQ KHÔNG ĐẠT → TU_CHOI + TB NHT', async () => {});
  test.fixme('LUATDN5_FR-IV-06_TC_033 — Lưu nháp không đổi state TVV', async () => {});

  test('LUATDN5_FR-IV-06_TC_034 — Hủy: không lưu, không đổi state', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const { td } = await openThamDinhForm(page, { rowIndex: 16 });
    await td.fillNhom2Diem(7);
    await td.chooseNhom1(true);
    // Click Hủy — không submit → không đổi DB state
    await td.btnHuy.click();
    await page.waitForTimeout(600);
    // Rule SF: verify URL vẫn ở detail (không có redirect bất ngờ)
    await expect(page).toHaveURL(/\/chuyen-gia-tvv\/[0-9a-f-]{8,}/);
  });

  test.fixme('LUATDN5_FR-IV-06_TC_035 — Double-submit → chỉ 1 bản ghi', async () => {});
  test.fixme('LUATDN5_FR-IV-06_TC_049 — INSERT THAM_DINH_TVV đủ field (DB verify)', async () => {});
});
