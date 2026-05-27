# Bug Report — FR-II-08 Quản lý công khai phản hồi

| Key | Value |
|---|---|
| FR ID | FR-II-08 |
| Run date | 2026-04-19 |
| Run v | v1.0 baseline |
| Environment | `http://103.172.236.130:3000` |
| Actor | `lanhdao_dp` (Sở Tư pháp Hà Nội, CB PD cấp ĐP) |

## Bugs detected

_Chưa có bug confirm — test được thiết kế tolerant với empty tabs + mock API fail. Rule SF assert đúng spec._

### Known environment issues (pre-existing, non-FR-II-08-specific)

- **BUG-CROSS01-02 (shared)** — OTP bypass không set `userInfo.username` → AuthGuard drop session khi navigate. **Mitigated** trong `auth-fixture.ts` bằng `patchAuthStoreUsername` + `installAuthStorePersistPatch` addInitScript.

### App-behavior observed (not a bug — consistent with spec)

- Khi ở tab không có record, toolbar batch button không hiển thị — đúng spec (nút batch chỉ visible khi có row ticked).
- Detail page state `DA_DUYET` hiển thị nút **"Công khai lên Cổng PLQG"** (label dài hơn spec text "Công khai") — OK, tests regex-match đúng.
- C12 confirm dialog dùng pattern AntD `role="dialog"` với title "Công khai lên Cổng PLQG?", nội dung nhắc đến Cổng PLQG — phù hợp SRS UC17 Processing step 3.

## Environment data gap (không phải bug, là test data requirement)

Để chạy FULL M04/M05/M06/M08, cần CĐT seed:
- ≥ 5 HĐ state `CHO_PHE_DUYET` cho Sở TP HN để test PD/Từ chối đơn
- ≥ 5 HĐ state `DA_DUYET` cho Sở TP HN để test Công khai đơn + batch
- ≥ 2 HĐ state `CONG_KHAI` cho Sở TP HN để test Hủy CK
- ≥ 101 HĐ CHO_PHE_DUYET để test BVA 100 boundary (BR-EC-19)
- ≥ 10 HĐ với 3 record khác cấp để test BR-AUTH-05 vi phạm trong batch
- Admin tool reset SMTP queue / observe AUDIT_LOG để test TC-059..065

## Notes cho CĐT

1. **SRS không đặc tả HTTP status** cho ERR-PD-01..05 (chỉ có message + severity). Tests dùng route-mock `500/401/abort` để simulate EC-04 cho Công khai — assume BE-FE tuân EC-04 "KHÔNG set CONG_KHAI nếu API fail".
2. **SRS không đặc tả max ký tự reason từ chối**. Test giả định 1000 (đồng bộ other "lý do" fields). Khi CĐT chốt, cập nhật `SRS.REASON_MAX` trong `data/fr-ii-08-data.ts`.
3. **Escalate 3 NLV** (EC-01) cần scheduler trigger thủ công để test — TC-052/053 skip.
