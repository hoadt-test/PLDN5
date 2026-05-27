# Seed Report — 04 Chọn VV + Chấm điểm

**Date:** 2026-05-11

## Cần seed (round 2)

- Đợt state ≥ THUC_HIEN (qua chain: tạo đợt + tiêu chí 100% + phân công ≥1 TRUONG_NHOM + Trình PC + Duyệt PC)
- ≥1 VV state HOAN_THANH thuộc đối tượng VU_VIEC, scope TW, trong range tu_ngay/den_ngay đợt
- Cần multi-evaluator setup (≥2 người ĐG) cho TC chấm điểm tập thể (BR-CALC-04 normalized)
- Account cb_nv_tw_01 cho lập KH + cb_pd_tw_01 cho duyệt PC chain

## Data hiện có

Đợt DG-20260509-0001 state Thực hiện với 1 VV gắn — có thể test partial UC87. Đợt DG-20260511-0001 state Phân công — chưa qua Duyệt PC.

## Block W3.2 VV HOAN_THANH

Per todo.md Phase B blockers + memory `fr08_w44_phase_a_done.md`: W3.2 cần 18 VV HOAN_THANH sẵn (recon 2026-05-03 confirm). BUG-VUVIEC-001 Open R8 (todo.md Risk R2) — defer Phase B B4 cho FR-08.
