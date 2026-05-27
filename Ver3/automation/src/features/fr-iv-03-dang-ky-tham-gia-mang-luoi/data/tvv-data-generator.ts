import { ts } from '../../../shared/utils/data-generator';
import type { TvvFormData } from '../pages/TvvFormPage';

export function uniqCccd(): string {
  const stamp = String(ts()).slice(-9);
  return `001${stamp}`.slice(0, 12);
}

export function uniqTvvEmail(testName: string): string {
  const slug = testName.replace(/[^a-zA-Z0-9]+/g, '_').toLowerCase().slice(0, 30);
  return `auto_tvv_${slug}_${ts()}@test.com`;
}

export function uniqHoTen(testName: string): string {
  const slug = testName.replace(/[^a-zA-Z0-9]+/g, '').slice(0, 10);
  return `Auto TVV ${slug} ${ts()}`;
}

export function buildHappyPathData(testName: string): Required<Pick<TvvFormData, 'hoTen' | 'ngaySinh' | 'gioiTinh' | 'cccd' | 'email' | 'sdt' | 'diaChi' | 'trinhDo' | 'kinhNghiem' | 'toChucChinh' | 'linhVuc'>> & TvvFormData {
  return {
    hoTen: uniqHoTen(testName),
    ngaySinh: '12/05/1985',
    gioiTinh: 'Nữ',
    cccd: uniqCccd(),
    email: uniqTvvEmail(testName),
    sdt: '0912345678',
    diaChi: '18 Lê Lợi, Hoàn Kiếm, Hà Nội',
    trinhDo: 'Thạc sĩ',
    kinhNghiem: 'Kinh nghiệm 12 năm tư vấn pháp lý doanh nghiệp — test tự động.',
    toChucChinh: 'Trung tâm',
    linhVuc: ['Dân sự'],
  };
}

export function strOfLength(n: number, filler = 'a'): string {
  return filler.repeat(n);
}

export function vietnameseStr(n: number): string {
  const base = 'Nguyễn Văn An Bình ';
  const padding = 'a'.repeat(Math.max(0, n - base.length));
  return (base + padding).slice(0, n);
}
