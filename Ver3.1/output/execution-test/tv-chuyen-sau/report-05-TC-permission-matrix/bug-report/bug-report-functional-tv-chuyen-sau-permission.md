# Bug Report — B5 Permission Matrix

**Ngày:** 2026-05-11
**Status:** **0 BUG VALID** trong scope TW

## Summary

Permission cho cb_nv_tw_01 (TW role) hoạt động đúng:
- BR-AUTH-01 Read all (TW cấp cross-tenant) ✅
- IDOR direct access có owner check ✅
- ERR-VAL-VII-02-01 cho UUID not found ✅
- Invalid UUID format → 404 ✅

10 TC còn lại BLOCKED do cần role switch (cb_pd_tw_01, cb_nv_dp_01, nht_01, tvv_01, dn_01, public).

→ Resume B5 round 2 với role rotation session.
