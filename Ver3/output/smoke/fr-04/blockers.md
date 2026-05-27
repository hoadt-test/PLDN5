# Blockers — Smoke FR-04 (2026-04-24)

## B1 [CRITICAL, retest 2026-04-25: STILL FAIL] FR-IV-07 Phê duyệt TVV — role naming mismatch

**Retest 2026-04-25:** dev báo fix nhưng vẫn không render. Root cause: `chi-tiet/index.tsx:135` `isCbPd = userRoles.some(r => r.startsWith("LANH_DAO_") || r === "QTHT")` không khớp seed data có `vaiTro = ["CB_PD_DP"]` / `["CB_PD_TW"]`. Recommended fix: thêm `r.startsWith("CB_PD_")` vào check. Chi tiết: `B1-retest-2026-04-25.md`.

---

## B1 [CRITICAL, feature-gap, sơ bộ 2026-04-24] FR-IV-07 Phê duyệt TVV — thiếu UI

**Role impact:** CB PD (TW/BN/ĐP)
**Screen:** SCR-IV-03 header + SCR-IV-01 tab "Chờ phê duyệt"
**Repro:**
1. Login cb_pd_dp_01 / Secret@123 / OTP 666666.
2. Mở TVV bất kỳ trong trạng thái CHO_PHE_DUYET (vd `/chuyen-gia-tvv/{id}`).
3. Quan sát header — không có button "Phê duyệt", không có "Từ chối".
4. Chuyển tab Thẩm định — chỉ hiển thị read-only kết quả, không có action panel.
5. Vào SCR-IV-01 tab "Chờ phê duyệt" — Select-all checkbox disabled, không có batch approve.

**Expected (SRS SCR-IV-03):**
- Nút primary "Phê duyệt" khi CHO_PHE_DUYET + CB PD cùng cấp.
- Nút danger "Từ chối" mở modal lý do ≥10 ký tự.
- Tab "Chờ phê duyệt" SCR-IV-01: batch approve support.

**Cascade:** Chặn S4 Công khai, S5 Đánh giá DN, S6 Tạm dừng, S7 Khôi phục — toàn bộ lifecycle sau CHO_PHE_DUYET không smoke được. Toàn hệ thống 0 TVV ở DANG_HOAT_DONG.

**Evidence:** S3-cbpd-detail-view.png, S3-cbpd-detail-no-approve-btn.png, S3-cbpd-cho-phe-duyet-tab.png

---

## B2 [CRITICAL, feature-gap] FR-IV-03 NHT đăng ký mạng lưới — thiếu chuyên trang

**Role impact:** NHT
**Screen:** SCR-IV-02 (chuyên trang)
**Repro:**
1. Login nht_01 / Secret@123 / OTP 666666.
2. Landing trả /403.
3. Menu sidebar chỉ có Đào tạo, Vụ việc, Doanh nghiệp, Tư vấn chuyên sâu.
4. /profile → 404.
5. Không có link "Đăng ký TVV" / "Hồ sơ TVV của tôi" anywhere.

**Expected:** NHT có đường vào form SCR-IV-02 để đăng ký tham gia mạng lưới, submit → MOI_DANG_KY + thông báo CB NV.

**Evidence:** S0-after-otp-nht01.png, S0-nht-profile.png

---

## B3 [HIGH, auth] Tài khoản DN không login được

**Role impact:** DN (tất cả tài khoản dn_0x)
**Screen:** /login
**Repro:**
1. Mở /login, nhập dn_01 / Secret@123.
2. Click Đăng nhập.
3. Quan sát: không chuyển qua OTP screen; console trả 403 từ /api.
4. Các role khác (NHT, CB NV, CB PD, QTHT) login OK cùng format.

**Recommendation:** Verify (1) DN có portal riêng URL khác (vd `/portal/dn`), (2) seed permission, (3) backend dispatch auth theo loai_tai_khoan.

**Evidence:** S0-dn01-login-error.png

---

## B4 [LOW, noise] Console errors/warnings trong phiên CB NV

- 401 Unauthorized cho vài /api/... resource (non-blocking render).
- Antd deprecation warnings: `tip`, `wrapperStyle`, `visible`, `onVisibleChange`, `Notification.message`.
- `src=""` empty attribute warning.

**Recommendation:** Audit API call flow (tại sao 401 sau login thành công?) + migrate antd props theo warning.

---

## Retest plan khi B1 fix

1. Mở `TVV-STP-AG-0001` (đang mắc kẹt CHO_PHE_DUYET từ smoke này).
2. Login cb_pd_dp_01 → click "Phê duyệt" → verify DANG_HOAT_DONG + ngay_cong_nhan.
3. Tiếp tục S4→S7 theo kịch bản gốc, không cần tạo record mới.
