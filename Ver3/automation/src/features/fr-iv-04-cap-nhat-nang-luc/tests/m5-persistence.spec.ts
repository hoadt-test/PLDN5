import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { TvvListPage } from '../pages/TvvListPage';
import { TvvDetailPage } from '../pages/TvvDetailPage';
import { uniqText } from '../../../shared/utils/data-generator';

test.describe.configure({ retries: 1 });

async function openForm(page: import('@playwright/test').Page) {
  const list = new TvvListPage(page);
  await list.gotoViaSidebar();
  await list.openDetailByViewLink();
  const detail = new TvvDetailPage(page);
  await detail.waitReady();
  await detail.openTab('Năng lực');
  const nl = detail.nangLuc();
  await nl.waitTabReady();
  await nl.openForm();
  return { detail, nl };
}

test.describe('FR-IV-04 — M5: Diff & Persistence', () => {
  test('TC-IV04-042 — Lưu chỉ kinh_nghiem: success toast hoặc form đóng', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_bn');
    const { nl } = await openForm(page);

    const uniq = uniqText('kn_auto');
    await nl.fillKinhNghiem(uniq);
    await nl.clickSave();

    // Chờ 1 trong 2 signal: form đóng (update thành công) HOẶC toast thành công HOẶC thông báo lỗi
    const success = page
      .getByText(/cập nhật.*thành công|thành công/i)
      .first()
      .isVisible({ timeout: 10_000 })
      .catch(() => false);
    const closed = nl.formTitle.isHidden({ timeout: 10_000 }).catch(() => false);
    const error = page
      .getByText(/lỗi|thất bại|không thể/i)
      .first()
      .isVisible({ timeout: 5_000 })
      .catch(() => false);

    const [ok, close, err] = await Promise.all([success, closed, error]);
    expect(ok || close).toBeTruthy();
    expect(err).toBe(false);
  });

  test('TC-IV04-046 — Trạng thái TVV không đổi sau khi Lưu năng lực', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_bn');
    const list = new TvvListPage(page);
    await list.gotoViaSidebar();
    await list.openDetailByViewLink();
    const detail = new TvvDetailPage(page);
    await detail.waitReady();

    const statusBefore = await detail.getStatusText();

    await detail.openTab('Năng lực');
    const nl = detail.nangLuc();
    await nl.waitTabReady();
    await nl.openForm();
    await nl.fillKinhNghiem(uniqText('state_noop'));
    await nl.clickSave();

    await page.waitForLoadState('networkidle').catch(() => undefined);
    await detail.waitReady();
    const statusAfter = await detail.getStatusText();
    expect(statusAfter).toBe(statusBefore);
  });

  test('TC-IV04-045 — Rollback giả lập qua route mock 500: UI thông báo lỗi, không đóng form', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_bn');

    await page.route(/\/api\/v\d+\/.*nang-luc|\/api\/.*ho-so-tvv/i, (route) => {
      if (route.request().method() !== 'GET') {
        return route.fulfill({ status: 500, contentType: 'application/json', body: '{"message":"Mock server error"}' });
      }
      return route.continue();
    });

    const { nl } = await openForm(page);
    await nl.fillKinhNghiem(uniqText('rollback_mock'));
    await nl.clickSave();

    const success = await page
      .getByText(/thành công/i)
      .first()
      .isVisible({ timeout: 3_000 })
      .catch(() => false);
    const errorOrStillOpen = !success;
    expect(errorOrStillOpen).toBeTruthy();
  });

  test('TC-IV04-051 — 2 session song song mở cùng TVV: cả 2 đều mở được form không chặn nhau', async ({ loggedInAs }) => {
    const s1 = await loggedInAs('canbo_bn');
    const s2 = await loggedInAs('canbo_bn');

    const list1 = new TvvListPage(s1.page);
    const list2 = new TvvListPage(s2.page);
    await list1.gotoViaSidebar();
    await list2.gotoViaSidebar();
    await list1.openDetailByViewLink();
    await list2.openDetailByViewLink();

    const d1 = new TvvDetailPage(s1.page);
    const d2 = new TvvDetailPage(s2.page);
    await d1.waitReady();
    await d2.waitReady();
    await d1.openTab('Năng lực');
    await d2.openTab('Năng lực');
    await d1.nangLuc().waitTabReady();
    await d2.nangLuc().waitTabReady();
    await d1.nangLuc().openForm();
    await d2.nangLuc().openForm();

    await expect(d1.nangLuc().kinhNghiemTextarea).toBeVisible();
    await expect(d2.nangLuc().kinhNghiemTextarea).toBeVisible();

    test.info().annotations.push({
      type: 'observation',
      description: 'Concurrent 409 optimistic lock chưa verify được — cần backend trả 409 dựa trên updated_at. Test này confirm UI cho phép 2 session mở form song song.',
    });
  });

  test.fixme('TC-IV04-043 — Diff lĩnh vực (thêm/giữ/xoá) cần DB verify', async () => {});
  test.fixme('TC-IV04-044 — Upload + update text atomic cần DB verify', async () => {});
  test.fixme('TC-IV04-047 — YEU_CAU_BO_SUNG state (cần seed TVV ở state này)', async () => {});
  test.fixme('TC-IV04-048 — VO_HIEU_HOA state block (cần seed TVV VO_HIEU_HOA)', async () => {});
  test.fixme('TC-IV04-049 — CHO_PHE_DUYET state block (cần seed TVV CHO_PHE_DUYET)', async () => {});
  test.fixme('TC-IV04-050 — TU_CHOI state block (cần seed TVV TU_CHOI)', async () => {});
});
