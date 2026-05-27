import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { openFirstWithStatus, openSoanPhanHoi } from '../pages/helpers';
import { makeSmallPdf, makeFileOfSize } from '../data/sample.pdf.b64';

test.describe('FR-II-07 M5 — Upload file đính kèm', () => {
  test('TC-024 Upload file PDF hợp lệ — xuất hiện trong danh sách file', async ({ loggedInAs }) => {
    const { page, account } = await loggedInAs('canbo_tinh');
    const { detail } = await openFirstWithStatus(page, 'DANG_XU_LY', account);
    await openSoanPhanHoi(detail);

    const uploadInput = detail.fileUploadInput;
    const hasUpload = await uploadInput.count().catch(() => 0);
    if (!hasUpload) {
      test.skip(true, 'File upload input không có trong form phản hồi — FE có thể chưa impl');
      return;
    }

    const fp = makeSmallPdf('tc024');
    await detail.attachFile(fp);
    await page.waitForLoadState('networkidle');

    const names = await detail.getUploadedFileNames();
    expect(names.length, `Phải có ít nhất 1 file trong danh sách sau upload. Names: ${names.join(',')}`).toBeGreaterThan(
      0
    );
    expect(
      names.some((n) => /\.pdf/i.test(n)),
      `File PDF vừa upload phải xuất hiện trong danh sách. Names: ${names.join(',')}`
    ).toBe(true);
  });

  test('TC-027 Upload file 20MB+1 byte → FE reject', async ({ loggedInAs }) => {
    const { page, account } = await loggedInAs('canbo_tinh');
    const { detail } = await openFirstWithStatus(page, 'DANG_XU_LY', account);
    await openSoanPhanHoi(detail);

    const hasUpload = await detail.fileUploadInput.count().catch(() => 0);
    if (!hasUpload) {
      test.skip(true, 'File upload input không có');
      return;
    }

    const fp = makeFileOfSize('tc027', 'pdf', 20 * 1024 * 1024 + 1);
    await detail.attachFile(fp);
    await page.waitForTimeout(1500); // chờ FE validate

    const toasts = await detail.getToastTextsFiltered();
    const errorMsgs = [...toasts.error].join(' | ');
    const names = await detail.getUploadedFileNames();

    // Rule SF: Spec nói FE reject 20MB+1. Nếu file vẫn lên được → bug app, test FAIL.
    const rejectedBy = names.length === 0 || /20MB|dung lượng|size/i.test(errorMsgs);
    expect(
      rejectedBy,
      `File 20MB+1 phải bị reject. Names=${names.join(',')} | Errors=${errorMsgs}`
    ).toBe(true);
  });

  test('TC-028 Upload file .exe → FE reject (ngoài whitelist)', async ({ loggedInAs }) => {
    const { page, account } = await loggedInAs('canbo_tinh');
    const { detail } = await openFirstWithStatus(page, 'DANG_XU_LY', account);
    await openSoanPhanHoi(detail);

    const hasUpload = await detail.fileUploadInput.count().catch(() => 0);
    if (!hasUpload) {
      test.skip(true, 'File upload input không có');
      return;
    }

    const fp = makeFileOfSize('tc028', 'exe', 1024);
    await detail.attachFile(fp);
    await page.waitForTimeout(1500);

    const toasts = await detail.getToastTextsFiltered();
    const names = await detail.getUploadedFileNames();
    const errorMsgs = toasts.error.join(' | ');

    const rejected =
      names.length === 0 || /định dạng|doc|docx|pdf|không hỗ trợ|invalid|không đúng/i.test(errorMsgs);
    expect(
      rejected,
      `File .exe phải bị reject. Names=${names.join(',')} | Errors=${errorMsgs}`
    ).toBe(true);
  });
});
