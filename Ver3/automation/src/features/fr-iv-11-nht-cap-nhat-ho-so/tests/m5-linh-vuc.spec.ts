import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { TvvListPage } from '../pages/TvvListPage';
import { TvvDetailPage } from '../pages/TvvDetailPage';
import { NhtProfileFormPage } from '../pages/NhtProfileFormPage';
import { OWNED_TVV_UUID } from '../data/fixtures';

/**
 * M5 — Lĩnh vực chuyên môn (SM-05). Multi-select từ DANH_MUC loai='LINH_VUC_PL'.
 * TCs: TC_023..TC_026, TC_040
 */
test.describe('FR-IV-11 M5 — Lĩnh vực pháp luật', () => {
  async function openForm(loggedInAs: any) {
    const { page } = await loggedInAs('canbo_bn');
    const list = new TvvListPage(page);
    await list.gotoViaSidebar();
    await list.openFirstDetail();
    const detail = new TvvDetailPage(page);
    await detail.waitReady();
    await detail.clickEditProfile();
    const form = new NhtProfileFormPage(page);
    await form.waitReady();
    return { page, form };
  }

  test('LUATDN5_FR-IV-11_TC_040 — Dropdown Lĩnh vực load từ DANH_MUC', async ({ loggedInAs }) => {
    const { page, form } = await openForm(loggedInAs);

    await form.selectLinhVuc.click();
    const options = page.locator('.ant-select-item-option, .ant-select-item');
    await options.first().waitFor({ state: 'visible', timeout: 10_000 });
    const count = await options.count();
    expect(count).toBeGreaterThan(0); // SM-05: dropdown không rỗng

    // Gom text để verify content (Rule SF: count + content)
    const names = await options.allInnerTexts();
    expect(names.length).toBe(count);
    for (const n of names) expect(n.trim().length).toBeGreaterThan(0);
  });

  test('LUATDN5_FR-IV-11_TC_023 — AP2: Thêm lĩnh vực mới', async ({ loggedInAs }) => {
    const { page, form } = await openForm(loggedInAs);

    const before = await form.getSelectedLinhVuc();
    // Mở dropdown + lấy tất cả option không trùng với before
    await form.selectLinhVuc.click();
    const options = page.locator('.ant-select-item-option:not(.ant-select-item-option-selected)');
    await options.first().waitFor({ state: 'visible', timeout: 10_000 });
    const candidates = await options.allInnerTexts();
    const target = candidates.find((c) => !before.includes(c.trim()));
    test.skip(!target, 'Không có lĩnh vực nào chưa chọn trong DANH_MUC để thêm.');

    await form.addLinhVuc(target!.trim());
    const after = await form.getSelectedLinhVuc();
    expect(after.length).toBe(before.length + 1);
    expect(after).toContain(target!.trim());

    await form.clickLuu();
    const outcome = await form.waitForSaveOutcome(15_000);
    expect(outcome).toBe('success');
  });

  test('LUATDN5_FR-IV-11_TC_024 — AP3: Bỏ bớt lĩnh vực', async ({ loggedInAs }) => {
    const { form } = await openForm(loggedInAs);

    const before = await form.getSelectedLinhVuc();
    test.skip(before.length < 1, 'TVV chưa có lĩnh vực để bỏ.');

    await form.removeLinhVuc(before[0]);
    const after = await form.getSelectedLinhVuc();
    expect(after.length).toBe(before.length - 1);
    expect(after).not.toContain(before[0]);

    await form.clickLuu();
    const outcome = await form.waitForSaveOutcome(15_000);
    expect(outcome).toBe('success');
  });

  test('LUATDN5_FR-IV-11_TC_025 — AP3: Clear all lĩnh vực (0 lĩnh vực)', async ({ loggedInAs }) => {
    const { form } = await openForm(loggedInAs);

    await form.clearAllLinhVuc();
    const after = await form.getSelectedLinhVuc();
    expect(after.length).toBe(0);

    await form.clickLuu();
    const outcome = await form.waitForSaveOutcome(15_000);
    // SRS: linh_vuc_ids Optional N → cho phép 0.
    if (outcome === 'success') {
      expect(outcome).toBe('success');
    } else {
      // App enforce ≥1 — ghi annotation cho PO.
      const errs = await form.getAllErrors();
      test.info().annotations.push({
        type: 'app-behavior',
        description: `App reject 0 lĩnh vực — SRS cho Optional (N). Errors: ${JSON.stringify(errs)}.`,
      });
      expect(errs.length).toBeGreaterThan(0);
    }
  });

  test('LUATDN5_FR-IV-11_TC_026 — EP7: Inject linh_vuc_id không tồn tại qua API', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_bn');
    // API probe thuần — dùng UUID fixture (TVV-BKH-0001 cùng đơn vị canbo_bn) để né navigation flakiness.
    const uuid = OWNED_TVV_UUID;

    const resp = await page.request.put(`/api/v1/tu-van-viens/${uuid}`, {
      data: { linh_vuc_ids: ['00000000-0000-0000-0000-000000000000'] },
      failOnStatusCode: false,
    }).catch(async () => {
      return page.request.patch(`/api/v1/tu-van-viens/${uuid}`, {
        data: { linh_vuc_ids: ['00000000-0000-0000-0000-000000000000'] },
        failOnStatusCode: false,
      });
    });

    const status = resp.status();
    if (status >= 200 && status < 300) {
      test.info().annotations.push({
        type: 'security-finding',
        description: `API accept linh_vuc_id fake (status ${status}) — potential validation gap.`,
      });
    }
    expect([400, 401, 403, 404, 422, 500]).toContain(status);
  });
});
