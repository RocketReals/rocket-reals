# Hướng dẫn tích hợp Google Sheets

Form data từ **Book Your Call** và **Newsletter** sẽ được lưu tự động vào Google Sheets.

---

## Bước 1 — Tạo Google Sheet

1. Mở [Google Sheets](https://sheets.google.com) → tạo Spreadsheet mới
2. Đặt tên: `Rocket Reals - Leads`
3. Tạo **2 tab** (sheet) với tên chính xác:

### Tab `BookCall` — headers hàng đầu tiên:
| A | B | C | D | E | F |
|---|---|---|---|---|---|
| Timestamp | First Name | Last Name | Email | Company | Message |

### Tab `Newsletter` — headers hàng đầu tiên:
| A | B | C |
|---|---|---|
| Timestamp | Email | Source |

> **Lưu ý:** Tên tab phân biệt hoa thường — phải là `BookCall` và `Newsletter` (không phải `book call` hay `newsletter`).

4. Copy **Sheet ID** từ URL:
   ```
   https://docs.google.com/spreadsheets/d/SHEET_ID_LÀ_ĐOẠN_NÀY/edit
   ```

---

## Bước 2 — Tạo Google Cloud Project & Service Account

1. Vào [Google Cloud Console](https://console.cloud.google.com/)
2. Tạo project mới (hoặc dùng project có sẵn)
3. **Enable APIs:**
   - Tìm "Google Sheets API" → Enable
4. **Tạo Service Account:**
   - IAM & Admin → Service Accounts → **Create Service Account**
   - Tên: `rocket-reels-sheets` (tuỳ ý)
   - Không cần grant role gì ở bước này
   - Click Done
5. **Tạo Key:**
   - Click vào Service Account vừa tạo
   - Tab **Keys** → Add Key → Create New Key → **JSON**
   - File JSON sẽ được tải về máy — **giữ bí mật, không commit lên git**

---

## Bước 3 — Share Sheet với Service Account

1. Mở file JSON vừa tải, tìm trường `"client_email"`:
   ```json
   "client_email": "rocket-reels-sheets@your-project.iam.gserviceaccount.com"
   ```
2. Mở Google Sheet → nút **Share**
3. Paste email đó vào, đặt quyền **Editor** → Send

---

## Bước 4 — Điền vào `.env.local`

Mở file `.env.local` ở thư mục gốc dự án và điền:

```bash
# ID của Google Sheet (từ bước 1)
GOOGLE_SHEET_ID=1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgVE2upms

# Email của Service Account (từ file JSON)
GOOGLE_SERVICE_ACCOUNT_EMAIL=rocket-reels-sheets@your-project.iam.gserviceaccount.com

# Private key từ file JSON (copy nguyên chuỗi, giữ \n)
GOOGLE_PRIVATE_KEY="-----BEGIN RSA PRIVATE KEY-----\nMIIEowIBAA...\n-----END RSA PRIVATE KEY-----\n"
```

> **Quan trọng:** Giá trị `GOOGLE_PRIVATE_KEY` phải được bọc bởi dấu ngoặc kép `"..."`.
> Các ký tự xuống dòng trong key phải là `\n` (không phải newline thật).

---

## Bước 5 — Test

1. Restart dev server: `pnpm dev`
2. Mở trang web, điền form **Book Your Call** → Submit
3. Kiểm tra tab `BookCall` trong Google Sheet — hàng mới sẽ xuất hiện trong vài giây

---

## Cấu trúc file đã tạo

```
app/
  api/
    submit-form/route.ts   ← API nhận BookCallForm data → ghi vào sheet "BookCall"
    subscribe/route.ts     ← API nhận Newsletter data   → ghi vào sheet "Newsletter"
lib/
  google-sheets.ts         ← Helper kết nối Google Sheets API
```

---

## Xử lý lỗi thường gặp

| Lỗi | Nguyên nhân | Giải pháp |
|-----|-------------|-----------|
| `403 Forbidden` | Sheet chưa share cho Service Account | Thực hiện lại Bước 3 |
| `404 Not Found` | Sai Sheet ID hoặc tên tab | Kiểm tra `GOOGLE_SHEET_ID` và tên tab |
| `invalid_grant` | Private key bị sai format | Copy lại key, đảm bảo có `"..."` và `\n` |
| `The caller does not have permission` | API chưa được enable | Enable "Google Sheets API" trên Cloud Console |
