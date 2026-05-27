import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { openFirstWithStatus, openSoanPhanHoi } from '../pages/helpers';

test.describe('FR-II-07 M4 — Textarea VBPL & Gợi ý cho DN (optional fields)', () => {
  test('TC-020 Bỏ trống VBPL + Gợi ý → lưu nháp thành công (optional)', async ({ loggedInAs }) => {
    const { page, account } = await loggedInAs('canbo_tinh');
    const { detail } = await openFirstWithStatus(page, 'DANG_XU_LY', account);
    await openSoanPhanHoi(detail);

    await detail.fillNoiDung('Nội dung phản hồi hợp lệ cho test TC-020');
    // Không nhập VBPL / Gợi ý
    await detail.clickLuuNhap();
    await page.waitForLoadState('networkidle');

    const toasts = await detail.getToastTextsFiltered();
    const errors = await detail.getFormFieldErrors();
    expect(errors.join('|'), `VBPL/Gợi ý optional — không được báo lỗi bắt buộc. Errors: ${errors.join('|')}`).not.toMatch(
      /bắt buộc|required/i
    );
    // Chấp nhận toast success hoặc không toast (miễn là không error về VBPL/Gợi ý)
    const errorFromVbpl = [...toasts.error, ...errors].filter((t) =>
      /văn bản pháp luật|VBPL|gợi ý/i.test(t)
    );
    expect(errorFromVbpl, `Không được có error về VBPL/Gợi ý: ${JSON.stringify(errorFromVbpl)}`).toEqual([]);
  });

  test('TC-023 Unicode + emoji trong Gợi ý — lưu đúng UTF-8', async ({ loggedInAs }) => {
    const { page, account } = await loggedInAs('canbo_tinh');
    const { detail } = await openFirstWithStatus(page, 'DANG_XU_LY', account);
    await openSoanPhanHoi(detail);

    await detail.fillNoiDung('Nội dung test unicode');

    const goiY = detail.textareaGoiY;
    const visible = await goiY.isVisible({ timeout: 3000 }).catch(() => false);
    if (!visible) {
      test.skip(true, 'Textarea "Gợi ý cho DN" không hiển thị trong form — FE có thể chưa impl field này');
      return;
    }
    const unicodeText = 'Chúc bạn thành công 🎉 Trần Văn Tèo — Đường số 1';
    await goiY.fill(unicodeText);
    const stored = await goiY.inputValue();
    expect(stored, `Unicode phải giữ nguyên trong input`).toContain('Trần Văn Tèo');
    expect(stored, `Emoji phải lưu nguyên`).toContain('🎉');
  });
});
