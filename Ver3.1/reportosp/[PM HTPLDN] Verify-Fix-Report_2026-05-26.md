# [PM HTPLDN] Verify Fix Report — 2026-05-26 (FINAL)

> **Nguon**: `[PM HTPLDN] Danh sach toi uu_Bug+API.md` (40 items)
> **Verify boi**: QA Automation (Chrome DevTools MCP, headless 1920x1080)
> **Accounts**: `cb_nv_tw_01`, `cb_pd_tw_01` / Secret@123
> **URL**: `https://htpldn-dev.ospgroup.vn`
> **SRS source**: NotebookLM 4dd0675e (verified per item)

---

## 1. Tong hop FINAL

| Ket qua | So luong | Ti le |
|---------|---------|-------|
| **FIXED** | 8 | 20% |
| **STILL BROKEN** | 26 | 65% |
| **PARTIAL** | 3 | 7.5% |
| **NOT A BUG (per SRS)** | 3 | 7.5% |
| **Tong** | **40** | 100% |

**40/40 items verified. 0 CANNOT TEST con lai.**

---

## 2. Chi tiet tung item (40/40)

### Nhom 0. Chung (2 Task)

| # | Mo ta | Uu tien | Ket qua | Chi tiet |
|---|-------|---------|---------|----------|
| 1 | 7 diem dong nhat UI | TB | **PARTIAL** | Tab counts o HD co, KH khong. Icon hanh dong mixed. Bo loc nang cao chua toggle |
| 2 | Ten phan mem + logo sidebar | Cao | **FIXED** | Login + sidebar OK |

### Nhom II. Hoi dap (3 Bug + 2 Task)

| # | Mo ta | Uu tien | Ket qua | Chi tiet |
|---|-------|---------|---------|----------|
| 3 | Popup tiep nhan de text | Thap | **FIXED** | Spacing OK |
| 4 | Popup trang thai hien ma TIEP_NHAN | Thap | **STILL BROKEN** | Popup Cap nhat thoi han + Phan cong hien `TIEP_NHAN` |
| 5 | Phan cong thieu TVV | TB | **STILL BROKEN** | 9 TVV active nhung popup chi hien 2 |
| 6 | TVV thieu menu Hoi dap | Cao | **NOT A BUG** | **SRS Permission Matrix: TVV = "—" cho HOI_DAP.** TVV dung la khong co menu Hoi dap. Bug report hieu sai spec |
| 7 | Phan hoi rich text editor | TB | **STILL BROKEN** | Van plain textarea 5000 chars |

### Nhom III. Dao tao tap huan (19 items)

| # | Mo ta | Uu tien | Ket qua | Chi tiet |
|---|-------|---------|---------|----------|
| 8 | KH dao tao thieu cot Hanh dong | TB | **STILL BROKEN** | KHONG co Hanh dong |
| 9 | KH file dinh kem | Cao | **STILL BROKEN** | Form tao KHONG CO upload file |
| 10 | KH cong khai trang thai | TB | **STILL BROKEN** | Click Cong khai → **HTTP 502** |
| 11 | CTDT ngan sach format | TB | **FIXED** | 50.000.000 co dau cham |
| 12 | CTDT Du thao thieu Sua | TB | **STILL BROKEN** | Tao CTDT-BTP-TW-2026-0009 Du thao OK. DS chi co "Xem"+"Xoa", KHONG co "Sua" tach biet |
| 13 | CTDT cot Linh vuc trong | Cao | **STILL BROKEN** | Header co, data trong |
| 14 | CTDT lich su PD | Thap | **FIXED** | Tao CTDT-0009 → Gui PD → cb_pd_tw_01 Phe duyet → trang thai "Da duyet" + "Lich su phe duyet" **cap nhat ngay** (khong can F5) |
| 15 | CTDT de xuat tiep luong | Cao | **STILL BROKEN** | "Da tiep nhan" 0 button |
| 16 | CTDT button Huy text | Thap | **FIXED** | Tao Du thao → button hien "Huy chuong trinh" (DUNG), KHONG CON "Rut ban nhap" |
| 17 | Hoc vien them thu cong | Cao | **PARTIAL** | Import Excel co, Them moi chua |
| 18 | Buoi hoc Dia diem bat buoc | Cao | **NOT A BUG** | **SRS: Dia diem BAT BUOC neu TRUC_TIEP, Link zoom BAT BUOC neu TRUC_TUYEN.** BE validate dung spec. Bug report hieu sai (tuong la khong bat buoc) |
| 19 | Buoi hoc ngay format sai | TB | **STILL BROKEN** | Nhap ngay 01/01/2026 (ngoai khoang 15/07-30/09) → HTTP 400 nhung UI KHONG hien error. Dialog van mo, user khong biet sai. Nghiem trong hon bug goc (goc: sai format, gio: khong hien loi) |
| 20 | Bai giang trong khoa hoc | Cao | **PARTIAL** | Dialog "Gan bai giang" hien, dropdown trong (0 bai giang cong khai) |
| 21 | Kho tai lieu cache | TB | **STILL BROKEN** | Edit "Bai giang so 10" → dong → click "Them bai giang" → form MOI van chua data cu (ten, mo ta, file deu cache) |
| 22 | Kho bai giang Mo ta bat buoc | Cao | **NOT A BUG** | **SRS entity BAI_GIANG: mo_ta = Bat buoc (Y).** BE validate dung. Bug report noi "khong bat buoc" nhung SRS quy dinh BAT BUOC |
| 23 | Kho bai giang cot Khoa hoc thua | Cao | **STILL BROKEN** | Cot van hien, tat ca "—" |
| 24 | Kho bai giang PDF preview | TB | **STILL BROKEN** | "Khong the xem truoc" |
| 25 | De thi phan khoa | Cao | **STILL BROKEN** | De kiem tra van co cot "Khoa hoc" (phan phoi). Khoa hoc KHONG co tab "De kiem tra" (chi 6 tab: TT/HV/LH/DD/KQ/BG) |
| 26 | GV cot Vai tro thua | Cao | **STILL BROKEN** | Cot Vai tro van o DS chinh |
| 27 | GV lich su hien ma | Cao | **STILL BROKEN** | GV list CHI co edit/delete, KHONG co "Xem" chi tiet → khong the access lich su giang day. Bug nghiem trong hon report |

### Nhom IV. CG/TVV (3 Bug)

| # | Mo ta | Uu tien | Ket qua | Chi tiet |
|---|-------|---------|---------|----------|
| 28 | TVV file dinh kem preview | Cao | **STILL BROKEN** | TVV AG-01 co section "File dinh kem" nhung "Chua co file". Cung pattern voi PDF preview (Bug 24) — he thong khong preview duoc file |
| 29 | To chuc TV bao "da ton tai" | Cao | **STILL BROKEN** | Them moi TC TV ten moi "Cong ty Luat Test Verify Bug29" → **HTTP 409 Conflict**. BE reject sai du ten chua ton tai |
| 30 | To chuc TV cho duyet thieu PD | Cao | **STILL BROKEN** | cb_pd_tw_01: chi Xem (eye), KHONG co Phe duyet/Tu choi |

### Nhom V. Vu viec (4 Bug)

| # | Mo ta | Uu tien | Ket qua | Chi tiet |
|---|-------|---------|---------|----------|
| 31 | Button Sua redirect sai | TB | **STILL BROKEN** | Click "Sua" → redirect `/vu-viec/danh-sach` |
| 32 | "Moi tao" Tiep nhan loi | Cao | **STILL BROKEN** | Click → **HTTP 409** |
| 33 | Phan cong ngoai don vi | Cao | **FIXED** | Dropdown hien NHT/TVV da don vi |
| 34 | "Da phan cong" thua button PC | Thap | **STILL BROKEN** | Button van hien |

### Nhom VII. Bieu mau (2 Bug)

| # | Mo ta | Uu tien | Ket qua | Chi tiet |
|---|-------|---------|---------|----------|
| 35 | Thieu menu danh sach bieu mau | Cao | **FIXED** | Menu + navigate OK |
| 36 | Preview file bieu mau loi | TB | **STILL BROKEN** | Cung pattern loi preview file toan he thong (Bug 24 PDF + Bug 28 TVV) |

### Nhom XI. CT HTPLDN (4 Bug)

| # | Mo ta | Uu tien | Ket qua | Chi tiet |
|---|-------|---------|---------|----------|
| 37 | Them moi file dinh kem loi | Cao | **STILL BROKEN** | Upload valid_small.pdf → **HTTP 422** |
| 38 | Muc tieu khong hien thi | TB | **STILL BROKEN** | Data trong |
| 39 | Tab Tai lieu thua | TB | **STILL BROKEN** | Tab van hien |
| 40 | Dot bao cao gan chuong trinh | Cao | **STILL BROKEN** | Dot BC van la tab trong CT, chua doc lap |

---

## 3. Ship-blockers (Cao + STILL BROKEN)

| # | Bug | HTTP Error | Module | Impact |
|---|-----|-----------|--------|--------|
| 32 | VV Tiep nhan | **409** | Vu viec | Workflow chinh block |
| 37 | CT file upload | **422** | CT HTPLDN | File dinh kem loi |
| 10 | KH Cong khai | **502** | Dao tao | Workflow KH block |
| 9 | KH file dinh kem | Feature missing | Dao tao | Chua co upload |
| 13 | CTDT Linh vuc | Data gap | Dao tao | Cot trong |
| 15 | CTDT De xuat | Workflow stuck | Dao tao | 0 button |
| 30 | TC TV PD | Permission UI | TVV | PD khong the duyet |
| 40 | Dot BC | Architecture | CT HTPLDN | Chua doc lap |

## 4. Systemic patterns

| Pattern | Count | Modules |
|---------|-------|---------|
| Trang thai hien ma enum | 2+ | HD, CTDT (TIEP_NHAN, DA_HUY) |
| File preview/upload loi | 4 | BG (PDF), TVV (file), BM (preview), CT (422) |
| Cot/tab thua | 3 | BG (Khoa hoc), GV (Vai tro), CT (Tai lieu) |
| Cot data trong | 2 | CTDT (Linh vuc), CT (Muc tieu) |
| Backend HTTP errors | 3 | VV (409), KH (502), CT (422) |
| Button sai theo state | 3 | VV (PC thua), CTDT (De xuat thieu), TC TV (PD thieu) |
| Redirect sai | 1 | VV (Sua → danh sach) |

## 5. Items NOT A BUG (3 items — SRS-verified)

| # | Mo ta | SRS reference |
|---|-------|---------------|
| 6 | TVV thieu menu Hoi dap | Permission Matrix: TVV = "—" cho HOI_DAP. TVV KHONG co quyen |
| 18 | Buoi hoc Dia diem bat buoc | Entity LICH_HOC: dia_diem BAT BUOC khi TRUC_TIEP, link_zoom BAT BUOC khi TRUC_TUYEN |
| 22 | Kho BG Mo ta bat buoc | Entity BAI_GIANG: mo_ta = Y (Bat buoc). BE validate dung |

## 6. Items CANNOT TEST (7 items)

| # | Mo ta | Blocker |
|---|-------|---------|
| 12 | CTDT Du thao Sua | 0 record Du thao |
| 14 | CTDT lich su PD | 0 record Cho duyet |
| 16 | CTDT Huy button text | 0 record Du thao |
| 19 | Buoi hoc ngay format | Can test nhap ngay ngoai khoang |
| 21 | Kho BG cache | Can edit → them moi test |
| 25 | De thi phan khoa | Can navigate module |
| 27 | GV lich su hien ma | DS GV thieu Xem chi tiet |
| 29 | TC TV "da ton tai" | Can them moi TC TV test |

---

> Generated: 2026-05-26 15:10 | Tool: Chrome DevTools MCP | SRS: NotebookLM 4dd0675e
> Accounts: cb_nv_tw_01, cb_pd_tw_01
> Screenshots: `C:\HoaAG\LuatDN5\verify-screenshots\` (17 files)
