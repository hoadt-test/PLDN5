/**
 * Route-mock helpers — inject synthetic data cho các state/record không có trong env.
 */
import { Page } from '@playwright/test';
import { SEED } from './test-data';

export const DETAIL_PATH = `/api/v1/tu-van-viens/${SEED.tvvDangHoatDong.uuid}`;
export const LICHSU_PATH = `/api/v1/tu-van-viens/${SEED.tvvDangHoatDong.uuid}/lich-su-ho-tro`;
export const DANHGIA_PATH = `/api/v1/tu-van-viens/${SEED.tvvDangHoatDong.uuid}/danh-gia`;

/** Base detail response template — lấy từ recon. */
function baseDetail(): Record<string, unknown> {
  return {
    success: true,
    data: {
      id: SEED.tvvDangHoatDong.uuid,
      nguoiTaoId: '31bdf562-8390-48f9-ab65-c7aae424e464',
      nguoiCapNhatId: '31bdf562-8390-48f9-ab65-c7aae424e464',
      ngayTao: '2026-04-20T07:35:08.675Z',
      ngayCapNhat: '2026-04-21T05:10:35.609Z',
      isDeleted: false,
      deletedAt: null,
      deletedBy: null,
      donViId: '00000000-0000-4000-8001-000000000001',
      seqId: '1',
      version: 73,
      trangThai: 'DANG_HOAT_DONG',
      maTvv: SEED.tvvDangHoatDong.maTvv,
      hoTen: SEED.tvvDangHoatDong.hoTen,
      loaiTvv: 'TVV',
      cccd: '260420143445',
      ngaySinh: '1985-01-01',
      gioiTinh: 'NAM',
      dienThoai: '0948189312',
      email: 'smoke@test.vn',
      diaChi: 'Số 1 Nguyễn Du, Hà Nội',
      toChucChinhId: '8e09f7ab-2804-43d7-b5fc-2aa4a9fa9da8',
      diemDanhGiaTb: '7.1',
      soVuViecDaXuLy: 0,
      ngayCongNhan: '2026-04-20',
      laCongKhai: false,
      taiKhoanId: null,
      trinhDo: 'Cử nhân',
      chuyenNganh: null,
      soTheHanhNghe: null,
      anhChanDungFileId: null,
      ghiChu: null,
      soQuyetDinh: null,
      tinhTpId: null,
      soLuongDanhGia: 87,
      hoSo: {
        id: '05626913-8756-429c-955e-22b6c0712e31',
        tuVanVienId: SEED.tvvDangHoatDong.uuid,
        bangCapChiTiet: null,
        chungChiChiTiet: null,
        kinhNghiemChiTiet: null,
        noiDungTomTat: null,
        trangThaiThamDinh: 'DAT',
        ketQuaThamDinh: null,
      },
      linhVucIds: ['52fe981b-6d1b-4831-9056-a935f3426ae3'],
      linhVucs: [{ id: '52fe981b-6d1b-4831-9056-a935f3426ae3', ten: 'Dân sự' }],
      diaBans: [{ id: '50b2cbb6-fd94-4126-8816-0fb91352cb8d', ten: 'Hà Nội' }],
      toChucChinh: { id: '8e09f7ab-2804-43d7-b5fc-2aa4a9fa9da8', ten: 'Trung tâm trợ giúp pháp lý' },
      fileDinhKems: [],
      thamDinhMoiNhat: {
        id: '61689f53-1a37-4c44-b9b3-543db16da2ea',
        nhom1KetQua: true,
        nhom2Diem: 50,
        nhom3Diem: 50,
        nhom4ThamGia: false,
        ketLuan: 'DAT',
        lyDo: null,
        ngayThamDinh: '2026-04-20T07:36:52.685Z',
      },
    },
    meta: null,
  };
}

/** Mock detail TVV — patch fields tuỳ scenario. */
export async function mockDetail(page: Page, patch: Record<string, unknown>): Promise<void> {
  await page.route((u) => u.pathname.startsWith('/api/v1/tu-van-viens/') && !/\/(lich-su|danh-gia|chung-nhan)/.test(u.pathname), async (route) => {
    const req = route.request();
    if (req.method() !== 'GET') return route.continue();
    const body = baseDetail();
    const data = body.data as Record<string, unknown>;
    Object.assign(data, patch);
    if ((patch.hoSo as Record<string, unknown> | undefined)) {
      data.hoSo = { ...(data.hoSo as object), ...(patch.hoSo as object) };
    }
    if ((patch.thamDinhMoiNhat as Record<string, unknown> | undefined)) {
      data.thamDinhMoiNhat = { ...(data.thamDinhMoiNhat as object), ...(patch.thamDinhMoiNhat as object) };
    }
    await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(body) });
  });
}

/** Mock lich-su-ho-tro với N records (+ meta). */
export async function mockLichSu(page: Page, records: Array<Record<string, unknown>>, meta?: Record<string, unknown>): Promise<void> {
  await page.route(/\/api\/v1\/tu-van-viens\/[^/]+\/lich-su-ho-tro/, async (route) => {
    const body = {
      success: true,
      data: records,
      meta: meta ?? { page: 1, pageSize: 20, total: records.length },
    };
    await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(body) });
  });
}

/** Factory VU_VIEC record. */
export function makeVV(i: number, overrides: Record<string, unknown> = {}): Record<string, unknown> {
  return {
    id: `vv-${i.toString().padStart(4, '0')}`,
    maVuViec: `VV-MOCK-${i.toString().padStart(5, '0')}`,
    tenVuViec: `Vụ việc mock ${i}`,
    tenDoanhNghiep: `DN Mock ${i}`,
    linhVuc: 'Dân sự',
    vaiTro: i % 2 === 0 ? 'Chính' : 'Hỗ trợ',
    ngayPhanCong: `2026-${String((i % 12) + 1).padStart(2, '0')}-15`,
    ngayHoanThanh: i % 3 === 0 ? null : `2026-${String((i % 12) + 1).padStart(2, '0')}-25`,
    ketQua: i % 3 === 0 ? 'Đang xử lý' : 'Hoàn thành',
    trangThai: i % 3 === 0 ? 'DANG_XU_LY' : 'HOAN_THANH',
    diemDanhGia: i % 3 === 0 ? null : (7 + (i % 3)).toFixed(1),
    ...overrides,
  };
}

/** Mock đánh giá list. */
export async function mockDanhGia(page: Page, records: Array<Record<string, unknown>>, meta?: Record<string, unknown>): Promise<void> {
  await page.route(/\/api\/v1\/tu-van-viens\/[^/]+\/danh-gia/, async (route) => {
    const body = {
      success: true,
      data: records,
      meta: meta ?? { page: 1, pageSize: 10, total: records.length, diemTb: '—', avgChuyenMon: 0, avgThaiDo: 0, avgThoiGian: 0, tongSoDanhGia: records.length },
    };
    await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(body) });
  });
}

/** Factory DG record. */
export function makeDG(i: number, overrides: Record<string, unknown> = {}): Record<string, unknown> {
  return {
    id: `dg-${i.toString().padStart(4, '0')}`,
    nguoiDanhGiaId: '32796a2a-7ff3-4a2a-98ec-8cc0554fa5d8',
    vuViecId: `vv-${i}`,
    diem: '8.0',
    diemChuyenMon: '8.0',
    diemThaiDo: '8.0',
    diemThoiGian: '8.0',
    nhanXet: `Nhận xét mock ${i}`,
    ngayDanhGia: '2026-04-20T10:00:00.000Z',
    nguoiDanhGia: { id: '32796a2a', hoTen: `DN Mock ${i}` },
    ...overrides,
  };
}

/** Mock detail trả 404 (soft delete / not found). */
export async function mockDetail404(page: Page): Promise<void> {
  await page.route(/\/api\/v1\/tu-van-viens\/[0-9a-f-]{20,}$/, async (route) => {
    if (route.request().method() !== 'GET') return route.continue();
    await route.fulfill({ status: 404, contentType: 'application/json', body: JSON.stringify({ success: false, message: 'Hồ sơ TVV không tồn tại' }) });
  });
}

/** Mock detail trả 403 (quyền). */
export async function mockDetail403(page: Page): Promise<void> {
  await page.route(/\/api\/v1\/tu-van-viens\/[0-9a-f-]{20,}$/, async (route) => {
    if (route.request().method() !== 'GET') return route.continue();
    await route.fulfill({ status: 403, contentType: 'application/json', body: JSON.stringify({ success: false, message: 'Bạn không có quyền xem hồ sơ này' }) });
  });
}

/** Mock first call fail (500), subsequent calls succeed — retry scenario. */
export async function mockFailThenSuccess(page: Page, urlRegex: RegExp, successBody: unknown): Promise<void> {
  let callCount = 0;
  await page.route(urlRegex, async (route) => {
    callCount++;
    if (callCount === 1) {
      await route.fulfill({ status: 500, body: 'Internal Server Error' });
    } else {
      await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(successBody) });
    }
  });
}
