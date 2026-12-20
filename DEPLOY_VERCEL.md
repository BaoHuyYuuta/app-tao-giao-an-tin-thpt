# Hướng dẫn đưa ứng dụng lên GitHub & Vercel

Ứng dụng đã được cấu hình sẵn file `vercel.json` và `api/index.ts` để Vercel chạy đồng thời cả **giao diện React (Vite)** lẫn **máy chủ API AI (`/api/*`)**.

## Bước 1: Đưa mã nguồn lên GitHub và Import vào Vercel
1. Đẩy toàn bộ dự án lên kho GitHub của bạn (nhớ **không** commit file `.env` chứa khóa thật).
2. Vào [Vercel](https://vercel.com) → **Add New…** → **Project** → chọn repository GitHub vừa tạo.
3. Giữ nguyên cấu hình mặc định (Vercel tự đọc `vercel.json`: Build Command `npm run build`, Output Directory `dist`).

## Bước 2: Khai báo biến môi trường AI trên Vercel
Trong Vercel → **Settings** → **Environment Variables**, thêm các biến sau:

| Tên biến | Giá trị | Bắt buộc |
| --- | --- | --- |
| `GEMINI_API_KEY` | Khóa Gemini API cá nhân lấy tại [Google AI Studio API Keys](https://aistudio.google.com/apikey) | **Có** (để dùng AI soạn bài, chỉnh sửa, chat & đọc ảnh SGK) |
| `GEMINI_MODEL` | Ví dụ: `gemini-2.5-flash` (dùng khi key cá nhân không hỗ trợ tên model mặc định) | Tùy chọn |
| `GEMINI_ANALYZE_MODEL` | Ví dụ: `gemini-2.5-flash` | Tùy chọn |

Sau khi thêm hoặc sửa biến môi trường, bấm **Redeploy** ở tab **Deployments**.

## Bước 3: Thêm tên miền Vercel vào Firebase (để đăng nhập Google hoạt động)
1. Mở [Firebase Console](https://console.firebase.google.com/project/soy-helper-zskhn/authentication/settings).
2. Vào **Authentication** → **Settings** → **Authorized domains** → **Add domain**.
3. Thêm tên miền Vercel của bạn (ví dụ: `ten-du-an.vercel.app`, không kèm `https://`).

## Chạy thử cục bộ (máy tính cá nhân)
- Tạo file `.env` từ `.env.example` và điền `GEMINI_API_KEY`.
- Cài gói: `npm install`
- Chạy phát triển: `npm run dev`
- Chạy bản production cục bộ: `npm run build && npm run start:node`
