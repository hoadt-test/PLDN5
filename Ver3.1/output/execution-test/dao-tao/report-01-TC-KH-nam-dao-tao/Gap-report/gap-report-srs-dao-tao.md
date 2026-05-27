# Gap Report — Phase B1 (01-TC-KH-nam-dao-tao)

## TC bị loại / cần BA clarify

| ID | Loại | Lý do |
|----|------|-------|
| TC-KH-NAM-N-009 | LOẠI | TC viết "ctdt_id="CTDT-INVALID-999" FK fail". SRS v3.5 line 999 Mô hình A đảo chiều — KH năm KHÔNG có FK ctdt_id. TC outdated. |
| TC-KH-NAM-H-001 filter CTĐT | LOẠI | Spec TC list expect filter "CTĐT". Mô hình A đảo chiều — KH năm không link CTĐT (FK ngược chiều). UI đúng. |

## SPEC-CLARIFY mới

| ID | Câu hỏi | Status |
|----|---------|--------|
| SPEC-CLARIFY-DT-NAM-01 | UI list KH năm có cần cột `so_ctdt` (COUNT CTDT) per SRS Outputs số 6 line 1075 không? Hay chỉ hiển thị trên detail? | pending BA |
| SPEC-CLARIFY-DT-NAM-02 | Spinbutton "Ngân sách dự kiến" trong form Tạo KH năm có `valuemax=0 valuemin=0` (invalid attrs). Có nên fallback `valuemax=Number.MAX_SAFE_INTEGER` không? | pending BA |
| SPEC-CLARIFY-DT-NAM-03 | TC file viết Tạo KH thành công toast "Lập kế hoạch thành công" — SRS không có nguyên văn message thành công. | pending BA |
| SPEC-CLARIFY-DT-NAM-04 | Endpoint UPDATE: TC file dùng PUT, backend OpenAPI dùng PATCH. SRS không quy định method. | resolved (PATCH theo backend impl) |
| SPEC-CLARIFY-DT-NAM-05 | TC-KH-NAM-N-022 ERR-DKDT-01 nguyên văn — backend dùng ERR-STATE-III-14-{ACTION}-01 + ERR-BIZ-III-14-02. Có thống nhất 1 code không? | resolved (BE dùng prefix ERR-STATE-* + ERR-BIZ-*) |

## 2-source verify decisions

| BUG | NotebookLM | SRS local | Decision |
|-----|-----------|-----------|----------|
| BUG-KH-NAM-001 tên rỗng | (không query, SRS rõ) | line 989 "Không rỗng" | VALID |
| BUG-KH-NAM-002 thiếu file_dinh_kem | (không query, SRS rõ) | line 997 mục 9 yêu cầu | VALID |
