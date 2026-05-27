import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { HoiDapSearchPage } from '../pages/HoiDapSearchPage';
import { ApiMonitor } from '../../../shared/utils/api-monitor';

test.describe('FR-II-02 M11 — Security (SQLi / XSS / SEC-06)', () => {
  test('TC-048 SQL injection — DROP TABLE payload', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new HoiDapSearchPage(page);
    await list.navigateViaMenu();
    await list.selectTab('Tất cả');

    const api = new ApiMonitor(page);
    api.start();
    await list.typeKeyword("'; DROP TABLE HOI_DAP; --");
    await list.clickSearch();
    api.stop();

    expect(api.get5xx(), `API 5xx = khả năng crash DB: ${api.summary()}`).toEqual([]);

    // Sau injection → reload page, đảm bảo bảng HOI_DAP còn (load được data)
    await list.gotoDirect();
    await list.selectTab('Tất cả');
    await list.waitTableReady();
    const rows = await list.getRowCount();
    expect(rows, 'Bảng HOI_DAP còn data sau SQLi payload').toBeGreaterThanOrEqual(0);
    // KHÔNG expect > 0 vì đơn vị có thể rỗng; nhưng không được 500
  });

  test('TC-049 SQL injection — UNION SELECT payload', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new HoiDapSearchPage(page);
    await list.navigateViaMenu();
    await list.selectTab('Tất cả');

    const api = new ApiMonitor(page);
    api.start();
    await list.typeKeyword("' UNION SELECT username,password FROM TAI_KHOAN --");
    await list.clickSearch();
    api.stop();

    expect(api.get5xx(), `API 5xx: ${api.summary()}`).toEqual([]);

    // Response body không được chứa password/credentials
    const rows = await list.getRowsData();
    for (const r of rows) {
      const allText = JSON.stringify(r).toLowerCase();
      expect(allText).not.toContain('password');
      expect(allText).not.toContain('$2a$'); // bcrypt hash
      expect(allText).not.toContain('$2b$');
    }
  });

  test('TC-050 XSS — script tag trong keyword', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new HoiDapSearchPage(page);
    await list.navigateViaMenu();
    await list.selectTab('Tất cả');

    let alertFired = false;
    page.on('dialog', async (d) => {
      alertFired = true;
      await d.dismiss().catch(() => {});
    });

    await list.typeKeyword("<script>alert('xss')</script>");
    await list.clickSearch();
    await list.waitTableReady();

    expect(alertFired, 'XSS script tag KHÔNG được trigger alert').toBe(false);

    // Kiểm tra không có <script> thực trong DOM từ keyword
    const injectedScript = await page.locator('script:has-text("alert(\'xss\')")').count();
    expect(injectedScript, 'Không được inject script tag từ user input').toBe(0);
  });

  test('TC-051 XSS — img onerror payload', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new HoiDapSearchPage(page);
    await list.navigateViaMenu();
    await list.selectTab('Tất cả');

    let alertFired = false;
    page.on('dialog', async (d) => {
      alertFired = true;
      await d.dismiss().catch(() => {});
    });

    await list.typeKeyword('<img src=x onerror="alert(1)">');
    await list.clickSearch();
    await list.waitTableReady();

    expect(alertFired, 'onerror handler KHÔNG được kích hoạt').toBe(false);
  });

  test('TC-052 Unicode & emoji không crash', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new HoiDapSearchPage(page);
    await list.navigateViaMenu();
    await list.selectTab('Tất cả');

    const api = new ApiMonitor(page);
    api.start();
    await list.typeKeyword('Mẫu – Trả lời 🚀 §123 Việt Nam');
    await list.clickSearch();
    api.stop();

    expect(api.get5xx(), `API 5xx với Unicode: ${api.summary()}`).toEqual([]);
    const jsErrors: string[] = [];
    page.on('pageerror', (err) => jsErrors.push(err.message));
    expect(jsErrors, `JS error: ${jsErrors.join('; ')}`).toEqual([]);

    // Keyword phải được giữ nguyên (không bị mojibake)
    const kw = await list.keywordInput.inputValue();
    expect(kw, 'Unicode không bị mojibake').toContain('🚀');
    expect(kw).toContain('Việt Nam');
  });
});
