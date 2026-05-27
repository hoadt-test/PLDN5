/**
 * FR-IV-05 test data — chủ yếu là references tới seed data có sẵn.
 * FR-IV-05 là view-only nên không cần generate record mới; data uniqueness được trace qua
 * TVV UUID và tên TVV đã seed.
 */

export const SEED = {
  tvvDangHoatDong: {
    uuid: '268fa2bc-a8b2-4e91-9d41-01002c3924c6',
    maTvv: 'TVV-BKH-0001',
    hoTen: 'Smoke V2 TVV',
    trangThai: 'Đang hoạt động',
    toChuc: 'Trung tâm trợ giúp pháp lý',
    linhVuc: 'Dân sự',
    diaBan: 'Hà Nội',
    ngayCongNhan: '20/04/2026',
    scoreText: '8.0/10',
  },
};

export const NON_EXISTENT_TVV_UUID = '00000000-0000-0000-0000-000000000000';

export const FAKE_UUID_FORMATTED = 'deadbeef-1234-5678-9abc-def012345678';

export const NFR = {
  tabLoadMaxMs: 3000,
  retryTimeoutMs: 30_000,
};

export const XSS_PAYLOAD = '<script>alert("xss-fr-iv-05")</script>';

export const SPECIAL_NAME_CHARS = `Lê Thị <>&'"`;
