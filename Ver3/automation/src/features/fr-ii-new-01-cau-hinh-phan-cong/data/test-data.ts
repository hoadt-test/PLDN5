/**
 * Test data cho FR-II-NEW-01 — danh sách Lĩnh vực và Người xử lý lấy từ recon thực tế.
 * Dùng để pick combo (lĩnh vực + người xử lý) unique, tránh đụng bản ghi seed của DB.
 */

export const LINH_VUC_OPTIONS = [
  'Dân sự',
  'Hình sự',
  'Hành chính',
  'Lao động',
  'Đất đai',
  'Hôn nhân gia đình',
  'Kinh doanh thương mại',
  'Khiếu nại tố cáo',
  'Thuế',
  'Sở hữu trí tuệ',
] as const;

export const NGUOI_XU_LY_OPTIONS = [
  'Lãnh đạo TW',
  'QT Hệ thống BN',
  'QT Hệ thống ĐP',
  'Phạm Văn GV',
  'QT Hệ thống TW',
  'Cán bộ BN',
  'Nguyễn Văn NHT',
  'Cán bộ Tỉnh',
  'Trần Văn TVV',
  'Lê Văn CG',
] as const;

/** Seed bản ghi đã tồn tại trên DB tại thời điểm recon (2026-04-19) — KHÔNG xóa */
export const SEED_MAPPINGS = [
  { linhVuc: 'Đất đai', nguoiXuLy: 'Nguyễn Thành Công' },
];

export interface MappingData {
  linhVuc: string;
  nguoiXuLy: string;
  uuTien?: string;
}

/**
 * Combos đã được phân bổ cho các TC — mỗi TC dùng 1 combo độc lập để tránh trùng UNIQUE.
 * Format: [lĩnh vực, người xử lý]
 */
export const TC_DATA = {
  M3_001: { linhVuc: 'Hình sự', nguoiXuLy: 'Lê Văn CG', uuTien: '5' },
  M3_002: { linhVuc: 'Lao động', nguoiXuLy: 'Trần Văn TVV', uuTien: '2' },
  M3_004: { linhVuc: 'Hành chính', nguoiXuLy: 'QT Hệ thống BN', uuTien: '3' },
  M4_001: { linhVuc: 'Khiếu nại tố cáo', nguoiXuLy: 'Lãnh đạo TW', uuTien: '1' },
  M4_001_new_uu_tien: '3',
  M4_002: { linhVuc: 'Thuế', nguoiXuLy: 'Phạm Văn GV', uuTien: '1' },
  M4_002_new_nguoi_xu_ly: 'Nguyễn Văn NHT',
  M4_003_A: { linhVuc: 'Sở hữu trí tuệ', nguoiXuLy: 'QT Hệ thống TW', uuTien: '1' },
  M4_003_B: { linhVuc: 'Kinh doanh thương mại', nguoiXuLy: 'QT Hệ thống TW', uuTien: '2' },
  M5_001: { linhVuc: 'Hôn nhân gia đình', nguoiXuLy: 'Nguyễn Văn NHT', uuTien: '1' },
  M5_002: { linhVuc: 'Dân sự', nguoiXuLy: 'Cán bộ Tỉnh', uuTien: '1' },
  M5_003: { linhVuc: 'Hình sự', nguoiXuLy: 'Cán bộ BN', uuTien: '1' },
  M6_001_first: { linhVuc: 'Lao động', nguoiXuLy: 'Cán bộ BN', uuTien: '1' },
  // M6_001_second trùng với M6_001_first → expected ERR-CH-01
  M6_validation: { linhVuc: 'Thuế', nguoiXuLy: 'Cán bộ BN', uuTien: '1' },
} satisfies Record<string, MappingData | string>;
