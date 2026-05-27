# Gap Report — Phase B2 (02-TC-CTDT-quan-ly)

## 2-source verify decisions

| Finding | NotebookLM | SRS local | Decision |
|---------|-----------|-----------|----------|
| BUG-CTDT-001 (KH năm vs CTĐT SoD inconsistency) | Pending query: BR-AUTH-05 có yêu cầu submitter ≠ approver không? | srs-v3.5 line 5296: BR-AUTH-05 chỉ nói "cùng cấp" — KHÔNG quote SoD. Kiểm chứng implies different person | **GAP — chờ BA clarify**. Log vào aggregate. |
| OBS-CTDT-001 XSS BE storage | (defer) | (defer) | Pending UI render verify |
| OBS-CTDT-002 DA_HUY state | (defer) | srs-v3.5 SM-CTDT có DA_HUY? cần check | TC file gap — bổ sung. |

## TC bị loại / N/A

| TC | Lý do |
|----|-------|
| TC-CTDT-X-013 | "Hình thức ở CTĐT-level" — SRS v3.5 cho Hình thức là field của KHOA_HOC con. TC outdated. |
