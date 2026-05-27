/**
 * VERIFY 4 BUGS — BUG-FR2-06-01 .. BUG-FR2-06-04
 * Chạy trên app thực http://103.172.236.130:3000 để xác minh bug còn tồn tại không.
 */
import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { HoiDapDetailPage } from '../pages/HoiDapDetailPage';
import { HoiDapListHelper } from '../pages/HoiDapListHelper';
import { PhanCongModal } from '../pages/PhanCongModal';
import * as fs from 'fs';
import * as path from 'path';

const OUT = path.join(__dirname, 'artifacts');
if (!fs.existsSync(OUT)) fs.mkdirSync(OUT, { recursive: true });

async function openModal(page: any) {
  const helper = new HoiDapListHelper(page);
  await helper.gotoList();
  await helper.selectTab('Tất cả');
  const row = await helper.findAndOpenRowByStatus(/Đang xử lý|Tiếp nhận/);
  expect(row).not.toBeNull();
  const detail = new HoiDapDetailPage(page);
  const modal = await detail.openPhanCongModal();
  return { modal, row: row! };
}

test.describe('VERIFY BUGS FR-II-06', () => {
  test.setTimeout(120_000);

  test('VERIFY BUG-FR2-06-01: bảng gợi ý thiếu cột Đơn vị + Lĩnh vực chuyên môn', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const { modal } = await openModal(page);

    const columns = await modal.getSuggestionColumns();
    const colsLc = columns.map((c) => c.toLowerCase().replace(/\s+/g, ' ').trim());
    const hasDonVi = colsLc.some((c) => c.includes('đơn vị') || c.includes('don vi'));
    const hasLinhVucCM = colsLc.some((c) => (c.includes('lĩnh vực') && c.includes('chuyên môn')) || c.includes('linh vuc chuyen mon'));
    const hasEmail = colsLc.some((c) => c.includes('email'));

    fs.writeFileSync(path.join(OUT, 'bug-01-columns.json'), JSON.stringify({ columns, hasDonVi, hasLinhVucCM, hasEmail }, null, 2));
    console.log(`[BUG-01] Cột hiện tại: ${JSON.stringify(columns)}`);
    console.log(`[BUG-01] hasĐơnVị=${hasDonVi}, hasLĩnhVựcChuyênMôn=${hasLinhVucCM}, hasEmail=${hasEmail}`);

    // Bug valid nếu: thiếu Đơn vị HOẶC thiếu Lĩnh vực chuyên môn
    const bugValid = !hasDonVi || !hasLinhVucCM;
    expect(bugValid, `BUG-01 ${bugValid ? 'VALID (bug còn)' : 'WITHDRAWN (app đã fix)'}: cols=${JSON.stringify(columns)}`).toBe(true);
  });

  test('VERIFY BUG-FR2-06-02: trạng thái hiển thị text thô enum', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const { modal } = await openModal(page);

    const trangThaiText = (await modal.trangThaiValue.innerText()).trim();
    const isRawEnum = /^(MOI|TIEP_NHAN|DANG_XU_LY|DA_PHAN_CONG|CHO_PHE_DUYET|DA_DUYET|CONG_KHAI|HOAN_THANH|HUY)$/i.test(trangThaiText);
    const isVnLabel = /^(Mới|Tiếp nhận|Đang xử lý|Đã phân công|Chờ phê duyệt|Đã duyệt|Công khai|Hoàn thành|Huỷ|Hủy)$/i.test(trangThaiText);

    fs.writeFileSync(path.join(OUT, 'bug-02-trangthai.json'), JSON.stringify({ trangThaiText, isRawEnum, isVnLabel }, null, 2));
    console.log(`[BUG-02] Trạng thái hiển thị = "${trangThaiText}", rawEnum=${isRawEnum}, vnLabel=${isVnLabel}`);

    // Bug valid nếu hiển thị raw enum
    expect(isRawEnum, `BUG-02 ${isRawEnum ? 'VALID' : 'WITHDRAWN'}: actual="${trangThaiText}"`).toBe(true);
  });

  test('VERIFY BUG-FR2-06-03: không có dropdown searchable Người xử lý', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const { modal } = await openModal(page);

    const selectCount = await modal.dialog.locator('.ant-select').count();
    const comboboxCount = await modal.dialog.locator('[role="combobox"]').count();
    const searchInputCount = await modal.dialog.locator('input[type="search"], input[role="combobox"]').count();

    // Đếm các select có placeholder/label liên quan "Người xử lý" / "Người phân công"
    const labeledSelect = await modal.dialog.locator(
      '.ant-select:has-text("Người xử lý"), .ant-select:has-text("Người phân công")'
    ).count();

    const modalHtml = await modal.dialog.evaluate((el) => el.outerHTML);
    fs.writeFileSync(path.join(OUT, 'bug-03-modal.html'), modalHtml);
    fs.writeFileSync(
      path.join(OUT, 'bug-03-selects.json'),
      JSON.stringify({ selectCount, comboboxCount, searchInputCount, labeledSelect }, null, 2)
    );
    console.log(`[BUG-03] selects=${selectCount}, comboboxes=${comboboxCount}, search=${searchInputCount}, labeledSelect=${labeledSelect}`);

    // Bug valid nếu KHÔNG có select/combobox cho người xử lý trong modal
    const bugValid = selectCount === 0 && comboboxCount === 0 && labeledSelect === 0;
    expect(
      bugValid,
      `BUG-03 ${bugValid ? 'VALID' : 'WITHDRAWN'}: select=${selectCount}, combobox=${comboboxCount}, labeledSelect=${labeledSelect}`
    ).toBe(true);
  });

  test('VERIFY BUG-FR2-06-04: accessible name nút Phân công không match getByRole', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const helper = new HoiDapListHelper(page);
    await helper.gotoList();
    await helper.selectTab('Tất cả');
    // Bắt buộc DANG_XU_LY để đảm bảo nút Phân công xuất hiện
    const row = await helper.findAndOpenRowByStatus(/Đang xử lý/);
    expect(row, 'Cần 1 hồ sơ DANG_XU_LY để verify BUG-04').not.toBeNull();

    // Đợi nút xuất hiện (detail page SPA có thể render trễ)
    const byHasSpan = page.locator('button.ant-btn:has(span:text-is("Phân công"))');
    await byHasSpan.first().waitFor({ state: 'attached', timeout: 10_000 }).catch(() => {});

    const byRoleExact = await page.getByRole('button', { name: 'Phân công', exact: true }).count();
    const byRoleLoose = await page.getByRole('button', { name: /Phân công/ }).count();
    const byHasSpanCount = await byHasSpan.count();
    const byHasText = await page.locator('button').filter({ hasText: /^Phân công$/ }).count();

    const btn = byHasSpan.first();
    const exists = byHasSpanCount > 0;
    const ariaLabel = exists ? await btn.getAttribute('aria-label').catch(() => null) : null;
    const ariaLabelledBy = exists ? await btn.getAttribute('aria-labelledby').catch(() => null) : null;
    const innerHTML = exists ? await btn.innerHTML().catch(() => '') : '';

    fs.writeFileSync(
      path.join(OUT, 'bug-04-button.json'),
      JSON.stringify({ byRoleExact, byRoleLoose, byHasSpan: byHasSpanCount, byHasText, ariaLabel, ariaLabelledBy, innerHTML }, null, 2)
    );
    console.log(`[BUG-04] Trạng thái hồ sơ = ${row!.trangThai}`);
    console.log(`[BUG-04] byRoleExact=${byRoleExact}, byRoleLoose=${byRoleLoose}, byHasSpan=${byHasSpanCount}`);
    console.log(`[BUG-04] aria-label=${ariaLabel}, aria-labelledby=${ariaLabelledBy}`);

    // Bug valid: button tồn tại (byHasSpan>0) NHƯNG role-based không match
    const bugValid = byHasSpanCount > 0 && byRoleExact === 0;
    expect(
      bugValid,
      `BUG-04 ${bugValid ? 'VALID' : 'needs review'}: byRoleExact=${byRoleExact}, byHasSpan=${byHasSpanCount} — cần cả 2 (button tồn tại + role miss)`
    ).toBe(true);
  });
});
