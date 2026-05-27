export interface TestAccount {
  username: string;
  email: string;
  password: string;
  role: string;
  donVi: string;
  cap: string;
}

export const ACCOUNTS: Record<string, TestAccount> = {
  canbo_tw: {
    username: 'canbo_tw',
    email: 'canbo_tw@htpldn.gov.vn',
    password: 'Test@1234',
    role: 'Cán bộ TW',
    donVi: 'Cục BTTP - Bộ Tư pháp',
    cap: 'TW',
  },
  canbo_bn: {
    username: 'canbo_bn',
    email: 'canbo_bn@htpldn.gov.vn',
    password: 'Test@1234',
    role: 'Cán bộ BN',
    donVi: 'Bộ Kế hoạch và Đầu tư',
    cap: 'BN',
  },
  canbo_tinh: {
    username: 'canbo_tinh',
    email: 'canbo_tinh@htpldn.gov.vn',
    password: 'Test@1234',
    role: 'Cán bộ Tỉnh',
    donVi: 'Sở Tư pháp Hà Nội',
    cap: 'DP',
  },
  lanhdao_tw: {
    username: 'lanhdao_tw',
    email: 'lanhdao_tw@htpldn.gov.vn',
    password: 'Test@1234',
    role: 'Lãnh đạo TW',
    donVi: 'Cục BTTP - Bộ Tư pháp',
    cap: 'TW',
  },
  tvv_user: {
    username: 'tvv_user',
    email: 'tvv@example.com',
    password: 'Test@1234',
    role: 'Tư vấn viên',
    donVi: '',
    cap: 'Portal',
  },
  qtht_tw: {
    username: 'qtht_tw',
    email: 'qtht_tw@htpldn.gov.vn',
    password: 'Test@1234',
    role: 'Quản trị hệ thống TW',
    donVi: 'Cục BTTP - Bộ Tư pháp',
    cap: 'TW',
  },
  qtht_bn: {
    username: 'qtht_bn',
    email: 'qtht_bn@htpldn.gov.vn',
    password: 'Test@1234',
    role: 'Quản trị hệ thống BN',
    donVi: 'Bộ Kế hoạch và Đầu tư',
    cap: 'BN',
  },
  qtht_dp: {
    username: 'qtht_dp',
    email: 'qtht_dp@htpldn.gov.vn',
    password: 'Test@1234',
    role: 'Quản trị hệ thống ĐP',
    donVi: 'Sở Tư pháp Hà Nội',
    cap: 'DP',
  },
  lanhdao_bn: {
    username: 'lanhdao_bn',
    email: 'lanhdao_bn@htpldn.gov.vn',
    password: 'Test@1234',
    role: 'Lãnh đạo BN',
    donVi: 'Bộ Kế hoạch và Đầu tư',
    cap: 'BN',
  },
  lanhdao_dp: {
    username: 'lanhdao_dp',
    email: 'lanhdao_dp@htpldn.gov.vn',
    password: 'Test@1234',
    role: 'Lãnh đạo ĐP',
    donVi: 'Sở Tư pháp Hà Nội',
    cap: 'DP',
  },
  dn_user: {
    username: 'dn_user',
    email: 'dn@example.com',
    password: 'Test@1234',
    role: 'Doanh nghiệp',
    donVi: '',
    cap: 'Portal',
  },
  nht_user: {
    username: 'nht_user',
    email: 'nht@example.com',
    password: 'Test@1234',
    role: 'Người hưởng thụ',
    donVi: '',
    cap: 'Portal',
  },
  chuyengia_user: {
    username: 'chuyengia_user',
    email: 'cg@example.com',
    password: 'Test@1234',
    role: 'Chuyên gia',
    donVi: '',
    cap: 'Portal',
  },
};

export type AccountKey = keyof typeof ACCOUNTS;

export function getAccount(key: keyof typeof ACCOUNTS): TestAccount {
  const a = ACCOUNTS[key];
  if (!a) throw new Error(`Account ${String(key)} không tồn tại trong fixture`);
  return a;
}
