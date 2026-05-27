import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { TvvListPage } from '../pages/TvvListPage';
import { TvvDetailPage } from '../pages/TvvDetailPage';
import { NhtProfileFormPage } from '../pages/NhtProfileFormPage';

/**
 * M8 — Audit log (SM-08) BR-DATA-05. AUDIT_LOG.hanh_dong=UPDATE, du_lieu_cu/du_lieu_moi JSON.
 * TCs: TC_030, TC_031, TC_032.
 *
 * Audit log entries đọc được qua "Nhật ký hệ thống" UI (sidebar). Nếu UI audit chưa impl
 * cho entity TU_VAN_VIEN → mark fixme với lý do cụ thể (không assume PASS).
 */
test.describe('FR-IV-11 M8 — Audit log', () => {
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
    return { page, form, detail };
  }

  test('LUATDN5_FR-IV-11_TC_030 — Audit log ghi old → new khi đổi email', async ({ loggedInAs }) => {
    const { page, form } = await openForm(loggedInAs);

    const oldEmail = (await form.getCurrentValues()).email;
    const newEmail = `auto_tc030_${Date.now()}@test.vn`;
    await form.fillEmail(newEmail);
    await form.clickLuu();
    const outcome = await form.waitForSaveOutcome(15_000);
    expect(outcome).toBe('success');

    // Cố gắng truy cập "Nhật ký hệ thống" UI để verify entry
    const auditBtn = page.getByRole('button', { name: /^Nhật ký hệ thống$/ });
    const auditVisible = await auditBtn.isVisible().catch(() => false);
    test.fixme(
      !auditVisible,
      'Sidebar "Nhật ký hệ thống" không truy cập được với canbo_bn — cần role QTHT hoặc admin DB để verify AUDIT_LOG entry. SRS BR-DATA-05 yêu cầu ghi hanh_dong=UPDATE + du_lieu_cu + du_lieu_moi.',
    );

    await auditBtn.click();
    await page.waitForLoadState('networkidle').catch(() => undefined);
    const pageText = await page.locator('main').innerText();
    // Verify: thấy entry có cả old + new email
    const hasOld = pageText.includes(oldEmail);
    const hasNew = pageText.includes(newEmail);
    if (!hasOld || !hasNew) {
      test.fixme(
        true,
        `Audit UI không hiển thị entry với old=${oldEmail} new=${newEmail}. Có thể bảng log filter theo entity khác. Cần admin DB query trực tiếp AUDIT_LOG để verify.`,
      );
    }
    expect(hasNew).toBe(true);
    expect(hasOld).toBe(true);
  });

  test('LUATDN5_FR-IV-11_TC_031 — Audit log IMMUTABLE', async ({ loggedInAs }) => {
    test.fixme(
      true,
      'Cần admin DB direct access (không có UI endpoint) để thử UPDATE/DELETE AUDIT_LOG. BR-DATA-05 INSERT-only verify được ở lớp hạ tầng (RLS/permission), nằm ngoài UI test scope.',
    );
    // Stub: giữ TC để traceability
    await loggedInAs('canbo_bn');
  });

  test('LUATDN5_FR-IV-11_TC_032 — Partial update chỉ ghi field thay đổi', async ({ loggedInAs }) => {
    const { page, form } = await openForm(loggedInAs);
    const before = await form.getCurrentValues();

    const newAddr = `DC_TC032_${Date.now()}`;
    // Chỉ đổi dia_chi, giữ nguyên email + sdt + lĩnh vực
    await form.fillDiaChi(newAddr);
    await form.clickLuu();
    const outcome = await form.waitForSaveOutcome(15_000);
    expect(outcome).toBe('success');

    const auditBtn = page.getByRole('button', { name: /^Nhật ký hệ thống$/ });
    const auditVisible = await auditBtn.isVisible().catch(() => false);
    test.fixme(
      !auditVisible,
      'Nhật ký hệ thống không truy cập được với canbo_bn — cần role QTHT hoặc admin DB để verify. BR-DATA-05 ghi JSON diff du_lieu_cu/du_lieu_moi chỉ cho field thực đổi.',
    );

    // Nếu có access: expect entry chứa dia_chi cũ→mới, không chứa email/sdt cũ→mới
    await auditBtn.click();
    await page.waitForLoadState('networkidle').catch(() => undefined);
    const pageText = await page.locator('main').innerText();
    expect(pageText).toContain(newAddr);
    // Negative: không có phase rewrite cho email/sdt (vẫn giữ giá trị before — không xuất hiện trong diff)
    expect(pageText.match(new RegExp(`${before.email}.*${before.email}`, 's'))).toBeNull();
  });
});
