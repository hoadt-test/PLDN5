import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { SlaObservationPage } from '../pages/SlaObservationPage';
import { SLA_LEVELS } from '../data/data-generator';

const CALC_BLOCKER = [
  'TC cần seed ngay_tiep_nhan chính xác đến phút + seed NGAY_LE 30/04 & 01/05',
  '+ trigger job tại NOW cố định + query muc_canh_bao_sla. Không thể thực thi qua UI Playwright.',
].join(' ');

test.describe('FR-II-CROSS-01 — M3+M4 SLA Calculation & Threshold', () => {
  test.fixme('HD_SLA_001 — Tính % trong cùng 1 ngày LV (4h/50h=8% → BINH_THUONG)', async () => {
    // REQ-03. ' + CALC_BLOCKER
  });

  test.fixme('HD_SLA_002 — Loại trừ giờ ngoài 8h-18h qua đêm (2h/50h=4% → BINH_THUONG)', async () => {
    // REQ-03. ' + CALC_BLOCKER
  });

  test.fixme('HD_SLA_003 — Tiếp nhận ngoài giờ LV sau 18:00 (2h/50h=4% → BINH_THUONG)', async () => {
    // REQ-03. ' + CALC_BLOCKER
  });

  test.fixme('HD_SLA_004 — Qua cuối tuần T7+CN bỏ qua (5h/50h=10% → BINH_THUONG)', async () => {
    // REQ-04. ' + CALC_BLOCKER
  });

  test.fixme('HD_SLA_005 — Qua ngày lễ 30/04+01/05 trong NGAY_LE (12h/50h=24% → BINH_THUONG)', async () => {
    // REQ-04. ' + CALC_BLOCKER
  });

  test.fixme('HD_SLA_006 — BVA 50% dưới ngưỡng 49% → BINH_THUONG', async () => {
    // REQ-05. ' + CALC_BLOCKER
  });

  test.fixme('HD_SLA_007 — BVA 50% đúng ngưỡng 50% → SAP_HET_HAN (VÀNG)', async () => {
    // REQ-05. ' + CALC_BLOCKER
  });

  test.fixme('HD_SLA_008 — BVA 50% trên ngưỡng 51% → SAP_HET_HAN (VÀNG)', async () => {
    // REQ-05. ' + CALC_BLOCKER
  });

  test.fixme('HD_SLA_009 — BVA 100% dưới 98% → SAP_HET_HAN (VÀNG)', async () => {
    // REQ-05. ' + CALC_BLOCKER
  });

  test.fixme('HD_SLA_010 — BVA 100% đúng 100% → SAP_HET_HAN (VÀNG, SRS nói ">100% mới ĐỎ")', async () => {
    // REQ-05. ' + CALC_BLOCKER
  });

  test.fixme('HD_SLA_011 — BVA 100% trên 102% → QUA_HAN (ĐỎ)', async () => {
    // REQ-05. ' + CALC_BLOCKER
  });

  test.fixme('HD_SLA_012 — BVA 200% dưới 198% → QUA_HAN (ĐỎ)', async () => {
    // REQ-05. ' + CALC_BLOCKER
  });

  test.fixme('HD_SLA_013 — BVA 200% đúng 200% → QUA_HAN (ĐỎ, SRS nói ">200% mới ĐEN")', async () => {
    // REQ-05. ' + CALC_BLOCKER
  });

  test.fixme('HD_SLA_014 — BVA 200% trên 202% → QUA_HAN_NGHIEM_TRONG (ĐEN)', async () => {
    // REQ-05. ' + CALC_BLOCKER
  });

  test.fixme('HD_SLA_015 — thoi_han_ngay=3 khác seed (16h/30h=53% → SAP_HET_HAN)', async () => {
    // REQ-03. ' + CALC_BLOCKER
  });

  test('M3M4_UI_BADGE_MAPPING — Badge SLA render trên list đều thuộc 4 mức hợp lệ', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const listPage = new SlaObservationPage(page);
    await listPage.gotoViaMenu();

    expect(page.url(), 'Phải ở /hoi-dap sau khi navigate qua menu').toContain('/hoi-dap');

    const rows = await listPage.getSlaRows();
    expect(rows.length, 'Danh sách HD phải có bản ghi để quan sát SLA badge (tránh vacuous truth)').toBeGreaterThan(0);

    const slaColumnTexts = new Set<string>();
    for (const r of rows) {
      if (r.slaText) slaColumnTexts.add(r.slaText);
    }

    const validWarningLabels = Object.values(SLA_LEVELS).map((l) => l.label.toLowerCase());
    const NORMAL_COUNTDOWN_PATTERN = /còn\s+\d+\s+ngày/i;

    for (const text of slaColumnTexts) {
      const lower = text.toLowerCase();
      const isWarningLevel = validWarningLabels.some((v) => lower.includes(v));
      const isNormalCountdown = NORMAL_COUNTDOWN_PATTERN.test(text);
      expect(
        isWarningLevel || isNormalCountdown,
        `Text cột SLA "${text}" phải là 1 trong 4 mức cảnh báo hoặc dạng "Còn X ngày LV"`,
      ).toBe(true);
    }
  });
});
