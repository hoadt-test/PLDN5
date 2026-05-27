/**
 * Test data cho FR-IV-06 — Thẩm định hồ sơ TVV.
 * Data unique + traceable format theo quy ước dự án.
 */
import { ts, uniqText } from '../../../shared/utils/data-generator';

export const ThamDinhData = {
  LY_DO_HOP_LE: (tcId: string) =>
    `Thiếu CCCD va GCN hanh nghe - ${tcId} - ${ts()}`,
  LY_DO_QUA_NGAN: 'Thieu CCCD', // 9 ký tự — bị reject nếu min=10
  LY_DO_TOI_THIEU: 'Thieu CCCD', // 10 ký tự
  LY_DO_UNICODE: (tcId: string) =>
    `Thiếu Giấy CN hành nghề & đơn đề nghị (v.2026) - ${tcId}`,
  LY_DO_XSS_PAYLOAD: `<script>alert(1)</script>thieu CCCD ${uniqText('xss')}`,
  LY_DO_SQLI_PAYLOAD: `'; DROP TABLE THAM_DINH_TVV; -- ${uniqText('sqli')}`,
  LY_DO_MAX_PLUS_ONE: 'A'.repeat(1001),

  DIEM_BIEN_DUOI: 0,
  DIEM_BIEN_TREN: 100,
  DIEM_HOP_LE: 85,
  DIEM_HOP_LE_2: 90,
  DIEM_AM: -1,
  DIEM_VUOT_TRAN: 101,
  DIEM_THAPHAN: 85.5,
  DIEM_CHU: 'abc',
};
