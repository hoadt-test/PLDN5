# Gap Report — B1: Quản lý DS Hồ sơ Vụ việc

> **Run date:** 2026-05-10 · **TC file:** `01-TC-quan-ly-vu-viec-DS.md`
> **Total TC:** 25 — **DEFERRED:** 21 — **BLOCKED:** 1 — **Run:** 3 (PARTIAL)

## OBS — Observations từ env state

| OBS ID | Note |
|--------|------|
| OBS-VV-DS-01 | Pagination wording "1-17 / 17 mục" thay spec "Hiển thị 1-20 / N kết quả" — minor wording, không block |
| OBS-VV-DS-02 | Cột header "Deadline thời hạn" + "Cảnh báo thời hạn" thay spec "Deadline SLA" + "Cảnh báo SLA" — minor wording |
| OBS-VV-DS-03 | Tab có 2 lần render trong DOM (`role="tab"` count = 12, mỗi tab x2) — Antd internal duplicate, không phải bug |
| OBS-VV-DS-04 | Row đầu tiên trong tbody có "ghost row" với cells empty (skeleton/render artifact) — cần verify lại sau khi fix session stability |

## Data gaps (block test)

| Gap | TC bị block | Need seed |
|-----|-------------|-----------|
| 17 VV < 20 (precondition ≥20) | TC-VV-DS-101, TC-VV-DS-103, TC-VV-DS-105 | Seed ≥45 VV multi-state cho pagination |
| 0 VV mode TO_CHUC (loai_doi_tuong_xu_ly='TO_CHUC') | TC-VV-DS-UI-02 (3rd case) | Seed ≥1 VV phân công Tổ chức tư vấn |
| 0 VV ở 3 mức SLA (SAP_HET / QUA_HAN / QUA_HAN_NGHIEM_TRONG) | TC-VV-DS-UI-03 (3/4 mức badge) | Seed VV với deadline_sla được tính ngược (vd 2026-04-01 cho QUA_HAN, 2026-03-15 cho QUA_HAN_NGHIEM_TRONG) |
| 0 VV ở DA_DUYET state | TC-VV-DS-107 (Hoàn thành tab — sau khi fix BUG-004) | Seed ≥1 VV chuyển CHO_PHE_DUYET → DA_DUYET |
| 0 VV ở CHO_PHE_DUYET | TC-VV-DS-107 (Chờ phê duyệt tab) | Seed ≥1 VV chuyển DANG_XU_LY → CHO_PHE_DUYET |
| 0 VV ở CHO_TIEP_NHAN | TC-VV-DS-107 (Chờ tiếp nhận tab) | Seed ≥1 VV mới tạo chưa tiếp nhận |
| Không có user đơn vị BN/DP empty (tất cả user đơn vị đều có VV liên quan) | TC-VV-DS-301 (empty state CMS) | Tạo user mới đơn vị mới chưa có VV |

## Tool/env gaps

| Gap | Impact |
|-----|--------|
| **Session instability** — re-login mỗi 30-60s sau navigate cross-page (BE session check redirect /login) | Block toàn bộ TC cần navigate đa step (Negative + Edge). Mỗi re-login costs ~50s. |
| **NotebookLM MCP failed to reconnect** — chỉ có SRS local | Memory rule yêu cầu 2-source verify mỗi bug. Hiện chỉ verify được 1-source SRS local. Khi NotebookLM available cần re-verify 4 bug đã log. |
| **Không có endpoint mock BE 500** | Block TC-VV-DS-305 (BE 500 retry) |
| **Playwright MCP single browser context** — không simulate được 2 user concurrent | Block TC-VV-DS-304 (optimistic lock) |

## Recommend fix priority

1. **P0** — Fix session persistence (BE session token TTL + FE handle 401 graceful) → unblock 21 DEFERRED TC
2. **P0** — Reconnect NotebookLM MCP để 2-source verify 4 bug đã log
3. **P1** — Seed data đủ filter coverage (≥45 VV multi-state + 4 SLA badge mức + TO_CHUC mode + DA_DUYET state)
4. **P2** — Setup mock BE 500 endpoint cho retry test
