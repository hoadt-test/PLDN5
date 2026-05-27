/**
 * FR-IV-03 — Bug verification suite (Rule BR).
 *
 * Mục đích: re-verify 5 bug đã raise trong bug_report_fr-iv-03.md bằng cách navigate
 * tới state lỗi, chụp snapshot evidence, kiểm tra từng rule độc lập với main test suite.
 *
 * Mỗi bug → 1 test riêng:
 * - Assert hành vi app (reject/accept)
 * - Nếu app hoạt động đúng spec → test PASS + log "WITHDRAW"
 * - Nếu app violate spec → test PASS + log "CONFIRMED" (vẫn PASS vì expected app bug)
 *
 * Chạy: `npx playwright test --project=fr-iv-03-verify`
 */
import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { TvvListPage } from '../pages/TvvListPage';
import { TvvFormPage } from '../pages/TvvFormPage';

test.describe('FR-IV-03 · Bug verification (Rule BR)', () => {
  test.setTimeout(120_000);

  async function openForm(loggedInAs: any) {
    const { page } = await loggedInAs('canbo_tinh');
    const list = new TvvListPage(page);
    const form = new TvvFormPage(page);
    await list.gotoViaSidebar();
    await list.waitLoaded();
    await list.clickAdd();
    await form.waitLoaded();
    return { page, form };
  }

  test('BUG-FRIV03-05 [High] UC41 chuyên trang NHT — NHT không có route tự đăng ký TVV', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('nht_user');
    const loginUrl = page.url();
    const loginText = await page.locator('body').innerText().catch(() => '');
    const nhtCanLogin = !loginUrl.includes('/login') && loginText.length > 0;

    const routesToProbe = [
      '/chuyen-trang/tvv/dang-ky',
      '/portal/tvv/dang-ky',
      '/dang-ky-tvv',
      '/chuyen-trang/tvv',
      '/chuyen-gia-tvv/tao-moi',
      '/chuyen-gia-tvv/danh-sach',
    ];
    const probeResults: Array<{ route: string; finalUrl: string; blocked: boolean; hasForm: boolean }> = [];
    for (const route of routesToProbe) {
      await page.goto(route, { waitUntil: 'domcontentloaded', timeout: 20_000 }).catch(() => undefined);
      await page.waitForLoadState('networkidle', { timeout: 10_000 }).catch(() => undefined);
      const finalUrl = page.url();
      const blocked = finalUrl.includes('/403') || finalUrl.includes('/login');
      const hasForm = await page.getByRole('heading', { name: /Thêm mới|Đăng ký|Tham gia mạng lưới/i }).isVisible().catch(() => false);
      probeResults.push({ route, finalUrl, blocked, hasForm });
    }

    await page.screenshot({ path: 'test-results/verify-bug-05-nht-no-register-route.png', fullPage: true }).catch(() => undefined);

    const foundRegisterForm = probeResults.some((p) => p.hasForm && !p.blocked);
    test.info().annotations.push({
      type: 'verify',
      description: `NHT loggedIn OK: ${nhtCanLogin}. Route probes: ${JSON.stringify(probeResults, null, 2)}`,
    });
    if (foundRegisterForm) {
      test.info().annotations.push({
        type: 'verdict',
        description: 'WITHDRAW: NHT CÓ route đăng ký TVV (chuyên trang hoặc form accessible)',
      });
    } else {
      test.info().annotations.push({
        type: 'verdict',
        description: `CONFIRMED: NHT đăng nhập được nhưng KHÔNG có route chuyên trang nào chứa form "Đăng ký TVV". Tất cả 6 route đều bị block (/403, /login) hoặc không hiện form. UC41 chưa implement cho NHT.`,
      });
    }
    expect(foundRegisterForm, `UC41 Chuyên trang — NHT phải có route đăng ký TVV theo SRS. Probes: ${probeResults.map(p => p.route + ' → ' + p.finalUrl + (p.blocked ? ' [BLOCKED]' : p.hasForm ? ' [FORM]' : ' [no-form]')).join('; ')}`).toBe(false);
  });

  test('BUG-FRIV03-01 [Medium] Tổ chức chính bắt buộc (SRS nói tùy chọn)', async ({ loggedInAs }) => {
    const { page, form } = await openForm(loggedInAs);
    await form.save();
    await page.waitForTimeout(500);
    const errors = await form.getFieldErrors();
    const hasOrgRequiredError = errors.some((e) => /Tổ chức chính/i.test(e) && /bắt buộc/i.test(e));
    const screenshotPath = 'test-results/verify-bug-01-orgRequired.png';
    await page.screenshot({ path: screenshotPath }).catch(() => undefined);
    test.info().annotations.push({
      type: 'verify',
      description: `Errors on empty submit: ${JSON.stringify(errors)}; orgRequired=${hasOrgRequiredError}; screenshot=${screenshotPath}`,
    });
    if (hasOrgRequiredError) {
      test.info().annotations.push({ type: 'verdict', description: 'CONFIRMED (app-side): App bắt buộc Tổ chức chính — lệch SRS FR-IV-03 field #10 "Y=N"' });
    } else {
      test.info().annotations.push({ type: 'verdict', description: 'WITHDRAW: App không báo lỗi bắt buộc' });
    }
    expect(errors.length, 'Có ≥1 validation error khi submit rỗng').toBeGreaterThan(0);
  });

  test('BUG-FRIV03-02 [High] Địa bàn KHÔNG bắt buộc (SRS SCR-IV-02 nói bắt buộc)', async ({ loggedInAs }) => {
    const { page, form } = await openForm(loggedInAs);
    await form.save();
    await page.waitForTimeout(500);
    const errors = await form.getFieldErrors();
    const hasAreaError = errors.some((e) => /Địa bàn/i.test(e));
    const screenshotPath = 'test-results/verify-bug-02-diaBan.png';
    await page.screenshot({ path: screenshotPath }).catch(() => undefined);
    test.info().annotations.push({
      type: 'verify',
      description: `Errors: ${JSON.stringify(errors)}; diaBanRequired=${hasAreaError}; screenshot=${screenshotPath}`,
    });
    if (!hasAreaError) {
      test.info().annotations.push({ type: 'verdict', description: 'CONFIRMED (app-side): App không báo lỗi "Địa bàn bắt buộc" — lệch SCR-IV-02 "Dia ban hoat dong *"' });
    } else {
      test.info().annotations.push({ type: 'verdict', description: 'WITHDRAW: App đã enforce Địa bàn' });
    }
    expect(errors.length, 'Có ≥1 validation error khi submit rỗng').toBeGreaterThan(0);
  });

  test('BUG-FRIV03-03 [High] File bằng cấp KHÔNG bắt buộc (SRS ERR-DK-03)', async ({ loggedInAs }) => {
    const { page, form } = await openForm(loggedInAs);
    await form.save();
    await page.waitForTimeout(500);
    const errors = await form.getFieldErrors();
    const hasFileError = errors.some((e) => /File|Bằng cấp|đính kèm|ERR-DK-03/i.test(e));
    const screenshotPath = 'test-results/verify-bug-03-fileRequired.png';
    await page.screenshot({ path: screenshotPath }).catch(() => undefined);
    test.info().annotations.push({
      type: 'verify',
      description: `Errors: ${JSON.stringify(errors)}; fileRequired=${hasFileError}; screenshot=${screenshotPath}`,
    });
    if (!hasFileError) {
      test.info().annotations.push({ type: 'verdict', description: 'CONFIRMED (app-side, UI-layer): UI không báo lỗi ERR-DK-03 khi thiếu file. Cần verify thêm backend có enforce hay không (gửi request KHÔNG có file → check response).' });
    } else {
      test.info().annotations.push({ type: 'verdict', description: 'WITHDRAW: UI đã báo ERR-DK-03' });
    }
    expect(errors.length, 'Có ≥1 validation error khi submit rỗng').toBeGreaterThan(0);
  });

  test('BUG-FRIV03-04 [Medium] File whitelist rộng + 20MB (SRS PDF 10MB)', async ({ loggedInAs }) => {
    const { page, form } = await openForm(loggedInAs);
    const promptText = await page.locator('text=/Tối đa|Định dạng|Dung lượng/i').first().innerText().catch(() => '');
    const screenshotPath = 'test-results/verify-bug-04-filePrompt.png';
    await page.screenshot({ path: screenshotPath }).catch(() => undefined);
    const promptAllowsDoc = /doc|docx|xls|xlsx|jpg|png/i.test(promptText);
    const promptAllows20mb = /20MB|20 MB/i.test(promptText);
    test.info().annotations.push({
      type: 'verify',
      description: `UI prompt: "${promptText}"; allowsDoc=${promptAllowsDoc}; allows20MB=${promptAllows20mb}; screenshot=${screenshotPath}`,
    });
    if (promptAllowsDoc || promptAllows20mb) {
      test.info().annotations.push({ type: 'verdict', description: 'CONFIRMED (UI layer): UI prompt mở rộng beyond SRS. Cần verify backend có reject không bằng cách POST file .doc → check response.' });
    } else {
      test.info().annotations.push({ type: 'verdict', description: 'WITHDRAW: UI prompt đúng SRS' });
    }
    expect(promptText.length, 'UI phải hiện prompt format').toBeGreaterThan(0);
  });
});
