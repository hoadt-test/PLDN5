import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { MauPhanHoiConfigPage } from '../pages/MauPhanHoiConfigPage';
import { MauPhanHoiModal } from '../pages/MauPhanHoiModal';
import { makePayload, XSS_PAYLOADS, UNICODE_SAMPLE } from '../data/mau-phan-hoi-data';

test.describe('FR-II-NEW-02 · M9 — Bảo mật Rich-text (XSS/SEC-06)', () => {
  test.beforeEach(async ({ loggedInAs: _ }, testInfo) => {
    // Track window alerts — should never fire after XSS sanitization
    testInfo.annotations.push({ type: 'xss-guard', description: 'window.alert should never fire after XSS sanitize' });
  });

  async function setup(loggedInAs: any, tc: string) {
    const { page } = await loggedInAs('canbo_bn');
    const alerts: string[] = [];
    page.on('dialog', async (d: any) => {
      alerts.push(d.message());
      await d.dismiss();
    });
    const cfg = new MauPhanHoiConfigPage(page);
    const r = await cfg.tryGoto();
    expect(r.ok, r.reason).toBe(true);
    await cfg.assertLoaded();
    await cfg.clickAddNew();
    const modal = new MauPhanHoiModal(page);
    await modal.waitForOpen();
    return { page, cfg, modal, alerts };
  }

  test('TC-016 XSS — <script> tag bị sanitize', async ({ loggedInAs }) => {
    const { page, cfg, modal, alerts } = await setup(loggedInAs, 'tc016');
    const p = makePayload('tc016', { noiDungHtml: XSS_PAYLOADS.scriptTag });
    await modal.fillPayload(p);
    await modal.save();
    await page.waitForLoadState('networkidle').catch(() => {});
    await page.waitForTimeout(800);
    expect(alerts, 'Không được có alert() sau sanitize').toHaveLength(0);
    const row = await cfg.findRowByTenMau(p.tenMau);
    if (row) {
      await cfg.clickEditOn(row);
      await modal.waitForOpen();
      const rendered = await modal.editorContent.innerHTML().catch(() => '');
      expect(rendered.toLowerCase(), 'Render không được chứa <script>').not.toMatch(/<script/);
    }
  });

  test('TC-017 XSS — onerror handler bị strip', async ({ loggedInAs }) => {
    const { page, cfg, modal, alerts } = await setup(loggedInAs, 'tc017');
    const p = makePayload('tc017', { noiDungHtml: XSS_PAYLOADS.imgOnerror });
    await modal.fillPayload(p);
    await modal.save();
    await page.waitForLoadState('networkidle').catch(() => {});
    await page.waitForTimeout(800);
    expect(alerts).toHaveLength(0);
    const row = await cfg.findRowByTenMau(p.tenMau);
    if (row) {
      await cfg.clickEditOn(row);
      await modal.waitForOpen();
      const rendered = await modal.editorContent.innerHTML().catch(() => '');
      expect(rendered.toLowerCase(), 'Không được có onerror=').not.toMatch(/onerror\s*=/);
    }
  });

  test('TC-018 XSS — <iframe> bị strip', async ({ loggedInAs }) => {
    const { page, cfg, modal, alerts } = await setup(loggedInAs, 'tc018');
    const p = makePayload('tc018', { noiDungHtml: XSS_PAYLOADS.iframeEvil });
    await modal.fillPayload(p);
    await modal.save();
    await page.waitForLoadState('networkidle').catch(() => {});
    expect(alerts).toHaveLength(0);
    const row = await cfg.findRowByTenMau(p.tenMau);
    if (row) {
      await cfg.clickEditOn(row);
      await modal.waitForOpen();
      const rendered = await modal.editorContent.innerHTML().catch(() => '');
      expect(rendered.toLowerCase()).not.toMatch(/<iframe/);
    }
  });

  test('TC-019 SQL injection trong ô tìm kiếm', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_bn');
    const cfg = new MauPhanHoiConfigPage(page);
    const r = await cfg.tryGoto();
    expect(r.ok, r.reason).toBe(true);
    await cfg.assertLoaded();
    await cfg.searchByKeyword(XSS_PAYLOADS.sqlInjection);
    // Table vẫn render — không crash, không drop
    expect(await cfg.table.isVisible()).toBe(true);
    // Verify DB vẫn accessible
    await cfg.searchByKeyword('');
    expect(await cfg.table.isVisible()).toBe(true);
  });

  test('TC-057 javascript: href bị sanitize', async ({ loggedInAs }) => {
    const { page, cfg, modal, alerts } = await setup(loggedInAs, 'tc057');
    const p = makePayload('tc057', { noiDungHtml: XSS_PAYLOADS.javascriptHref });
    await modal.fillPayload(p);
    await modal.save();
    await page.waitForLoadState('networkidle').catch(() => {});
    const row = await cfg.findRowByTenMau(p.tenMau);
    if (row) {
      await cfg.clickEditOn(row);
      await modal.waitForOpen();
      const rendered = await modal.editorContent.innerHTML().catch(() => '');
      expect(rendered.toLowerCase()).not.toMatch(/href=["']javascript:/);
    }
    expect(alerts).toHaveLength(0);
  });

  test('TC-058 Unicode + emoji + ký tự VN được giữ nguyên', async ({ loggedInAs }) => {
    const { page, cfg, modal } = await setup(loggedInAs, 'tc058');
    const p = makePayload('tc058', { tenMau: UNICODE_SAMPLE.tenMau, noiDungHtml: UNICODE_SAMPLE.noiDung });
    await modal.fillPayload(p);
    await modal.save();
    await page.waitForLoadState('networkidle').catch(() => {});
    const row = await cfg.findRowByTenMau(UNICODE_SAMPLE.tenMau);
    expect(row, 'Row có Unicode + emoji phải hiển thị đúng').not.toBeNull();
  });
});
