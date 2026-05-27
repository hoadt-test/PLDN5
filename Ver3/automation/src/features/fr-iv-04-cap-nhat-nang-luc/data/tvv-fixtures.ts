/**
 * TVV fixture records đã được verify thực tế trên môi trường test (2026-04-20).
 * Nếu DB reset hoặc TVV bị soft-delete, chạy lại M1-recon để refresh.
 */
export const TVV_ACTIVE = {
  id: '268fa2bc-a8b2-4e91-9d41-01002c3924c6',
  maTvv: 'TVV-BKH-0001',
  hoTen: 'Smoke V2 TVV',
  trangThai: 'Đang hoạt động',
  toChuc: 'Trung tâm trợ giúp pháp lý',
  linhVuc: ['Dân sự'],
  ngayCongNhan: '20/04/2026',
  donViCode: 'BKH',
};

export const TVV_LIST_URL = '/chuyen-gia-tvv/danh-sach';
export const tvvDetailUrl = (id: string): string => `/chuyen-gia-tvv/${id}`;
export const tvvEditUrl = (id: string): string => `/chuyen-gia-tvv/${id}/chinh-sua`;
