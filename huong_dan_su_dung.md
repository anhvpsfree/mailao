# Hướng Dẫn Sử Dụng Hệ Thống Mail Ảo (Local)

Dây là file hướng dẫn chi tiết để anh có thể tự bật tắt và vọc vạch hệ thống mail ảo này bất cứ lúc nào nhé!

## 1. Khởi động hệ thống (Cần bật cả 2 phần)

Hệ thống được chia làm 2 mảnh: **Backend** (Máy chủ nhận mail) và **Frontend** (Giao diện web). Anh cần mở 2 cửa sổ Terminal (dòng lệnh) để chạy song song 2 thằng này.

### Bật Backend (Máy chủ hứng mail)
1. Mở Terminal, di chuyển vào thư mục `backend`:
   ```bash
   cd backend
   ```
2. Chạy lệnh sau để bật máy chủ:
   ```bash
   node server.js
   ```
   *(Nếu thấy báo "Ready to catch all emails" ở cổng 2525 là thành công).*

### Bật Frontend (Giao diện web lấp lánh)
1. Mở một cửa sổ Terminal **mới**, di chuyển vào thư mục `frontend`:
   ```bash
   cd frontend
   ```
2. Chạy lệnh sau để bật web:
   ```bash
   npm run dev
   ```
3. Mở trình duyệt và truy cập vào: [http://localhost:5173](http://localhost:5173)

---

## 2. Cách Test (Gửi thử một email ảo)

Vì hệ thống đang chạy trên máy tính cá nhân (không nối ra Internet bằng tên miền thật), nên anh không thể dùng Gmail thật gửi vào được. Thay vào đó, em đã viết sẵn một công cụ để anh "bắn" thư giả lập.

1. Lên giao diện web, **copy cái địa chỉ email** đang hiển thị (Ví dụ: `x8k9a@gmail.com.vxx`).
2. Mở thêm một Terminal mới, di chuyển vào thư mục `backend`:
   ```bash
   cd backend
   ```
3. Chạy lệnh gửi thư kèm theo địa chỉ anh vừa copy:
   ```bash
   node test-send.js x8k9a@gmail.com.vxx
   ```
   *(Nhớ thay `x8k9a@gmail.com.vxx` bằng địa chỉ thực tế của anh trên web).*
4. Quay lại màn hình web, thư sẽ nổ "ting ting" hiện ra ngay lập tức!

---

## 3. Kiến thức mở rộng (Nếu muốn đưa lên Internet thật)

Nếu một ngày đẹp trời bạn muốn biến cái này thành dịch vụ thật cho mọi người dùng:
1. Mua một Tên Miền (Domain) thật (ví dụ: `tristmpmail.com`).
2. Mua một máy chủ VPS (Cloud Server) rẻ rẻ.
3. Đem toàn bộ thư mục `backend` và `frontend` này lên máy chủ đó.
4. Ở file `backend/server.js`, đổi `SMTP_PORT` từ `2525` thành `25` (Cổng 25 là cổng bắt buộc để nhận mail từ Internet).
5. Vào chỗ quản lý tên miền, trỏ **MX Record** về địa chỉ IP của VPS đó.
6. Hưởng thụ thành quả: Bất kỳ ai gửi vào `@tristmpmail.com` đều sẽ bay thẳng vào hệ thống của anh.

