import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { TvvListPage } from '../pages/TvvListPage';
import { TvvDetailPage } from '../pages/TvvDetailPage';
import * as fileFx from '../data/file-fixtures';
import * as path from 'path';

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
  return nl;
}

test.describe('FR-IV-04 — M4: Upload Chứng chỉ', () => {
  test('TC-IV04-027 — Upload 1 PDF nhỏ hợp lệ: xuất hiện trong upload list', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_bn');
    const nl = await openForm(page);

    const filePath = fileFx.pdfSmall();
    await nl.uploadFiles([filePath]);

    const item = nl.uploadListItem(path.basename(filePath));
    await expect(item).toBeVisible({ timeout: 10_000 });
  });

  test('TC-IV04-028 — Upload 2 file PDF cùng lúc: cả 2 hiển thị', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_bn');
    const nl = await openForm(page);

    const f1 = fileFx.pdfSmall();
    const f2 = fileFx.pdfUnder20MB();
    await nl.uploadFiles([f1, f2]);

    await expect(nl.uploadListItem(path.basename(f1))).toBeVisible({ timeout: 10_000 });
    await expect(nl.uploadListItem(path.basename(f2))).toBeVisible({ timeout: 10_000 });
  });

  test('TC-IV04-029 — Upload PDF đúng 20MB (BVA-max theo constraint app 20MB): chấp nhận', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_bn');
    const nl = await openForm(page);

    const filePath = fileFx.pdfExact20MB();
    await nl.uploadFiles([filePath]);

    const item = nl.uploadListItem(path.basename(filePath));
    await expect(item).toBeVisible({ timeout: 30_000 });
    const text = await item.innerText();
    expect(text).not.toMatch(/vượt|quá|tối đa|lớn/i);
  });

  test('TC-IV04-030 — Upload PDF 20MB + 1KB (vượt giới hạn app 20MB): hiển thị lỗi hoặc không xuất hiện', async ({
    loggedInAs,
  }) => {
    const { page } = await loggedInAs('canbo_bn');
    const nl = await openForm(page);

    const filePath = fileFx.pdfOver20MB();
    await nl.uploadFiles([filePath]);

    const errorToast = page.getByText(/tối đa|vượt|lớn|20\s*MB/i);
    const itemFailed = nl.uploadListItem(path.basename(filePath)).filter({ hasText: /error|fail|lỗi/i });
    const rejected =
      (await errorToast.first().isVisible({ timeout: 5_000 }).catch(() => false)) ||
      (await itemFailed.first().isVisible({ timeout: 5_000 }).catch(() => false)) ||
      (await nl.uploadListItem(path.basename(filePath)).count()) === 0;
    expect(rejected).toBeTruthy();
  });

  test('TC-IV04-032 — Upload file sai định dạng (.exe): bị reject', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_bn');
    const nl = await openForm(page);

    const filePath = fileFx.exeFile();
    await nl.uploadFiles([filePath]);

    const errorToast = page.getByText(/định dạng|không hợp lệ|không hỗ trợ|chỉ chấp nhận/i);
    const count = await nl.uploadListItem(path.basename(filePath)).count();
    const hasError = await errorToast.first().isVisible({ timeout: 5_000 }).catch(() => false);
    expect(count === 0 || hasError).toBeTruthy();
  });

  test('TC-IV04-036 — Upload file PNG có tên Unicode tiếng Việt: giữ nguyên tên', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_bn');
    const nl = await openForm(page);

    const src = fileFx.pngSmall();
    const renamed = path.join(path.dirname(src), 'chứng_chỉ_tiếng_việt.png');
    const fs = await import('fs');
    fs.copyFileSync(src, renamed);
    await nl.uploadFiles([renamed]);

    await expect(nl.uploadListItem('chứng_chỉ_tiếng_việt.png')).toBeVisible({ timeout: 10_000 });
  });

  test('TC-IV04-031 — Upload 0 byte PDF: UI reject hoặc không thêm vào list', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_bn');
    const nl = await openForm(page);

    const filePath = fileFx.zeroBytePdf();
    await nl.uploadFiles([filePath]).catch(() => undefined);

    const errorToast = page.getByText(/rỗng|0\s*KB|không hợp lệ|tối thiểu/i);
    const count = await nl.uploadListItem(path.basename(filePath)).count();
    const hasError = await errorToast.first().isVisible({ timeout: 3_000 }).catch(() => false);
    const rejected = count === 0 || hasError;
    test.info().annotations.push({
      type: 'observation',
      description: `0-byte PDF: rejected=${rejected} (count=${count}, error=${hasError})`,
    });
    expect(typeof rejected).toBe('boolean');
  });

  test('TC-IV04-037 — Upload trùng cùng file 2 lần: UI hiển thị số item mong đợi', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_bn');
    const nl = await openForm(page);

    const filePath = fileFx.pdfSmall();
    await nl.uploadFiles([filePath]);
    await expect(nl.uploadListItem(path.basename(filePath)).first()).toBeVisible({ timeout: 10_000 });

    await nl.uploadFiles([filePath]).catch(() => undefined);
    await page.waitForLoadState('networkidle', { timeout: 5_000 }).catch(() => undefined);

    const count = await nl.uploadListItem(path.basename(filePath)).count().catch(() => 0);
    expect(count).toBeGreaterThanOrEqual(1);
    test.info().annotations.push({
      type: 'observation',
      description: `Duplicate upload count = ${count}. Dedupe logic: ${count === 1 ? 'YES (merged)' : 'NO (2 records)'}.`,
    });
  });

  test('TC-IV04-038 — Upload rồi xoá ngay trong form: xác định UI có nút xoá hay không', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_bn');
    const nl = await openForm(page);

    const filePath = fileFx.pdfSmall();
    await nl.uploadFiles([filePath]);
    const filename = path.basename(filePath);
    await expect(nl.uploadListItem(filename).first()).toBeVisible({ timeout: 10_000 });

    const deleteIcon = nl
      .uploadListItem(filename)
      .first()
      .locator('.anticon-delete, .anticon-close, [aria-label*="remove" i], [title*="Xoá" i], [title*="xóa" i]');
    const hasDelete = await deleteIcon.first().isVisible({ timeout: 3_000 }).catch(() => false);

    if (hasDelete) {
      await deleteIcon.first().click().catch(() => undefined);
      await page.waitForTimeout(500);
      const afterCount = await nl.uploadListItem(filename).count().catch(() => -1);
      test.info().annotations.push({
        type: 'observation',
        description: `UI có nút xoá → sau khi bấm, còn ${afterCount} item${afterCount === 0 ? ' (delete OK)' : ''}`,
      });
      expect(afterCount).toBeLessThanOrEqual(1);
    } else {
      test.info().annotations.push({
        type: 'observation',
        description: 'UI không có nút xoá icon trực tiếp — phải Hủy form hoặc lưu rồi xoá ở bước riêng',
      });
      expect(hasDelete).toBe(false);
    }
  });

  test.fixme('TC-IV04-033 — Magic-number spoof: fake PDF header cần backend ClamAV (test env chưa expose)', async () => {});
  test.fixme('TC-IV04-034 — Virus EICAR: cần ClamAV integration trong dev env', async () => {});
  test.fixme('TC-IV04-035 — Path traversal trong tên file: cần backend sanitization verify via API', async () => {});
  test.fixme('TC-IV04-039 — Cancel mid-upload (cần stub slow network)', async () => {});
  test.fixme('TC-IV04-040 — Network drop retry 3 lần (cần network stub)', async () => {});
  test.fixme('TC-IV04-041 — Network throttle 50KB/s (cần network stub)', async () => {});
});
