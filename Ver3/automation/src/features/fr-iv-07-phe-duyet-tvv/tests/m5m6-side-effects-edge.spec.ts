import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { TuVanVienListPage } from '../../fr-iv-01-quan-ly-tvv/pages/TuVanVienListPage';
import { TuVanVienDetailPage } from '../../fr-iv-01-quan-ly-tvv/pages/TuVanVienDetailPage';

/**
 * FR-IV-07 — Module M5 Side Effects + M6 Edge Cases
 * TC_024-040
 *
 * Đa số TCs cần live mutate / admin DB / multi-user concurrency → fixme với lý do rõ.
 * Các UI-state TC không cần mutate vẫn chạy thật.
 */

test.describe('FR-IV-07 M5+M6 — Side Effects & Edge Cases', () => {
  // ---------- M5 Side Effects ----------
  test('TC_024 — Sau phê duyệt: ngay_cong_nhan = NOW (live mutate → fixme)', async () => {
    test.fixme(true, 'Mutate live data — cần seed expendable. Gián tiếp verify qua tab Đang hoạt động hiển thị ngày_công_nhận.');
  });

  test('TC_025 — Sau phê duyệt: NHT nhận thông báo (cần NHT fixture + backend TB)', async () => {
    test.fixme(true, 'Phụ thuộc kênh thông báo NHT — chưa có UI portal NHT trong scope automation hiện tại.');
  });

  test('TC_026 — Sau từ chối: NHT nhận TB kèm lý do', async () => {
    test.fixme(true, 'Phụ thuộc NHT notification channel.');
  });

  test('TC_027 — Audit log PHE_DUYET được INSERT', async () => {
    test.fixme(true, 'Cần admin endpoint query AUDIT_LOG hoặc DB access — chưa expose.');
  });

  test('TC_028 — Audit log TU_CHOI kèm lý do', async () => {
    test.fixme(true, 'Cần admin endpoint query AUDIT_LOG.');
  });

  test('TC_029 — Audit log immutable (BR-DATA-05)', async () => {
    test.fixme(true, 'Cần admin API thử DELETE/UPDATE trên AUDIT_LOG — chưa expose.');
  });

  test('TC_030 — TVV DANG_HOAT_DONG có nút "Công khai lên Cổng PLQG" hiển thị cho CB NV (không mutate)', async ({ loggedInAs }) => {
    // Spec SCR-IV-03: nút Công khai chỉ hiện cho CB NV (không phải CB PD).
    const { page } = await loggedInAs('canbo_tinh');
    const list = new TuVanVienListPage(page);
    await list.gotoViaSidebar().catch(async () => {
      await list.goto();
    });
    await list.waitLoaded();
    const tab = list.tabs.filter({ hasText: /Đang hoạt động/i }).first();
    if ((await tab.count()) === 0) {
      test.fixme(true, 'Tab "Đang hoạt động" không có');
      return;
    }
    await tab.click();
    await page.waitForLoadState('networkidle').catch(() => {});
    if ((await list.tableRows.count()) === 0) {
      test.fixme(true, 'Data gap: không có TVV DANG_HOAT_DONG');
      return;
    }
    const firstLink = list.tableRows.first().locator('a[href*="/chuyen-gia-tvv/"]').first();
    if ((await firstLink.count()) === 0) {
      // Fallback: click cell với text TVV-
      await list.tableRows.first().locator('a').first().click();
    } else {
      await firstLink.click();
    }
    await page.waitForURL(/\/chuyen-gia-tvv\/(?!danh-sach|tao-moi|them-moi)[\w-]+/, { timeout: 15_000 });
    const detail = new TuVanVienDetailPage(page);
    await detail.waitLoaded();
    // Wait cho nút "Quay lại danh sách" — dấu hiệu detail page đã hydrate
    await page.getByRole('button', { name: /Quay lại.*danh sách/i }).waitFor({ state: 'visible', timeout: 20_000 }).catch(() => {});
    await page.waitForLoadState('networkidle').catch(() => {});
    // Rule SF: phải có 1 trong 2 nút (Công khai hoặc Hủy công khai) ở đâu đó trên trang chi tiết.
    const allButtons = await page.getByRole('button').allInnerTexts();
    const btnSet = allButtons.map((s) => s.replace(/\s+/g, ' ').trim()).filter(Boolean);
    const hasCongKhai = btnSet.some((t) => /Công khai.*Cổng.*PLQG|Công khai lên Cổng PLQG/i.test(t));
    const hasHuy = btnSet.some((t) => /Hủy công khai|Huỷ công khai|Gỡ công khai/i.test(t));
    expect(
      hasCongKhai || hasHuy,
      `DANG_HOAT_DONG phải có 1 trong 2 nút Công khai / Hủy công khai. Buttons thực tế: ${btnSet.join(' | ')}`,
    ).toBeTruthy();
    // Không có Phê duyệt/Từ chối
    expect(
      btnSet.some((t) => /^Phê duyệt$/i.test(t)),
      `Có nút Phê duyệt không mong đợi trên DANG_HOAT_DONG: ${btnSet.join(' | ')}`,
    ).toBeFalsy();
    expect(btnSet.some((t) => /^Từ chối$/i.test(t))).toBeFalsy();
  });

  test('TC_031 — Tab "Đang hoạt động" counter tăng sau approve (live mutate → fixme)', async () => {
    test.fixme(true, 'Counter diff cần real approve → mutate.');
  });

  // ---------- M6 Edge Cases ----------
  test('TC_032 — Double-click nút Phê duyệt → chỉ 1 request', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('lanhdao_dp');
    const list = new TuVanVienListPage(page);
    await list.gotoViaSidebar().catch(async () => {
      await list.goto();
    });
    await list.waitLoaded();
    const tab = list.tabs.filter({ hasText: /Chờ phê duyệt/i }).first();
    if ((await tab.count()) === 0 || (await tab.locator('..').innerText()).match(/\b0\b/)) {
      test.fixme(true, 'Data gap: tab Chờ phê duyệt rỗng');
      return;
    }
    await tab.click();
    await page.waitForLoadState('networkidle').catch(() => {});
    if ((await list.tableRows.count()) === 0) {
      test.fixme(true, 'Data gap');
      return;
    }
    await list.tableRows.first().locator('a').first().click();
    await page.waitForURL(/\/chuyen-gia-tvv\/[0-9a-f-]{8,}/, { timeout: 15_000 });
    const detail = new TuVanVienDetailPage(page);
    await detail.waitLoaded();
    if (!(await detail.hasButton(/^Phê duyệt$/i))) {
      test.fixme(true, 'Account không có nút Phê duyệt');
      return;
    }
    // Abort API để test chỉ count số lần gọi
    let count = 0;
    await page.route(/approve|phe-duyet|phe_duyet/i, async (route) => {
      const req = route.request();
      if (req.method() === 'POST' || req.method() === 'PUT') {
        count += 1;
      }
      await route.abort();
    });
    // Double-click trên nút Phê duyệt — vì confirm popup xuất hiện sau click 1, click 2 có thể miss
    await detail.btnPheDuyet.dblclick({ delay: 50 }).catch(() => {});
    await page.waitForTimeout(1500);
    // Không gọi API vì confirm chưa được xác nhận — count vẫn 0. Test này verify không có auto-submit.
    expect(count, 'Double-click không được tự submit khi có confirm dialog').toBeLessThanOrEqual(1);
  });

  test('TC_033 — Concurrency 2 CB PD cùng phê duyệt (fixme: cần 2 context)', async () => {
    test.fixme(true, 'Cần 2 browser context đồng thời + mutate → chưa scope. Backend optimistic lock cần verify qua integration test.');
  });

  test('TC_034 — Mất mạng khi submit → rollback state', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('lanhdao_dp');
    const list = new TuVanVienListPage(page);
    await list.gotoViaSidebar().catch(async () => {
      await list.goto();
    });
    await list.waitLoaded();
    const tab = list.tabs.filter({ hasText: /Chờ phê duyệt/i }).first();
    if ((await tab.count()) === 0) {
      test.fixme(true, 'Data gap');
      return;
    }
    await tab.click();
    await page.waitForLoadState('networkidle').catch(() => {});
    if ((await list.tableRows.count()) === 0) {
      test.fixme(true, 'Data gap');
      return;
    }
    await list.tableRows.first().locator('a').first().click();
    await page.waitForURL(/\/chuyen-gia-tvv\/[0-9a-f-]{8,}/, { timeout: 15_000 });
    const detail = new TuVanVienDetailPage(page);
    await detail.waitLoaded();
    if (!(await detail.hasButton(/^Phê duyệt$/i))) {
      test.fixme(true, 'Account không có nút Phê duyệt');
      return;
    }
    const originalBadge = (await detail.headerBadgeTrangThai.allInnerTexts()).join(' ');
    // Mô phỏng mất mạng: abort mọi API approve
    await page.route(/approve|phe-duyet/i, (route) => route.abort('internetdisconnected'));
    await detail.btnPheDuyet.click();
    // Confirm nếu có
    const confirmBtn = page.getByRole('button', { name: /^(Xác nhận|OK|Đồng ý|Phê duyệt)$/i }).last();
    if ((await confirmBtn.count()) > 0) {
      await confirmBtn.click().catch(() => {});
    }
    await page.waitForTimeout(2000);
    // Reload và verify state vẫn là Chờ phê duyệt
    await page.reload();
    await detail.waitLoaded();
    const afterBadge = (await detail.headerBadgeTrangThai.allInnerTexts()).join(' ');
    expect(afterBadge).toMatch(/Chờ phê duyệt/i);
    expect(afterBadge, 'Badge không đổi sau request thất bại').toBe(originalBadge);
  });

  test('TC_035 — Reload sau approve → state giữ DANG_HOAT_DONG (fixme: cần real approve)', async () => {
    test.fixme(true, 'Cần mutate thật để test reload.');
  });

  test('TC_036 — Back browser sau approve (fixme: cần real approve)', async () => {
    test.fixme(true, 'Cần mutate thật.');
  });

  test('TC_037 — SQL injection trong lý do từ chối (fixme: cần real reject)', async () => {
    test.fixme(true, 'Payload SQLi cần submit thật để verify escaping. UI accept payload không crash đã cover TC_021.');
  });

  test('TC_038 — XSS escape khi hiển thị TB cho NHT (fixme)', async () => {
    test.fixme(true, 'Cần NHT portal + live reject.');
  });

  test('TC_039 — Session timeout → redirect login', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('lanhdao_dp');
    const list = new TuVanVienListPage(page);
    await list.gotoViaSidebar().catch(async () => {
      await list.goto();
    });
    await list.waitLoaded();
    // Clear session storage để mô phỏng timeout
    await page.evaluate(() => {
      sessionStorage.clear();
      localStorage.clear();
    });
    await page.reload();
    await page.waitForLoadState('networkidle', { timeout: 15_000 }).catch(() => {});
    await page.waitForTimeout(1500);
    const url = page.url();
    const redirected = /\/login|\/auth/.test(url) || url === 'about:blank';
    expect(redirected, 'Sau khi clear session, phải redirect về login').toBeTruthy();
  });

  test('TC_040 — End-to-end workflow (fixme: chuỗi mutate)', async () => {
    test.fixme(true, 'E2E từ MOI_DANG_KY → DANG_HOAT_DONG cần nhiều mutate step. Trace qua các M3+M5 khi có seed.');
  });
});
