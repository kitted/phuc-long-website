# Cửa hàng PlusEx Phúc Long

Migration dữ liệu tĩnh (mặc định offline, chỉ insert vào website, không cập nhật hàng hóa BO): xem [hướng dẫn preview và apply](scripts/website-seed/README.md).

Chạy `yarn dev` và mở `http://localhost:4000/home`. Cấu hình `BACKEND_API_URL` trong môi trường server (ví dụ `http://localhost:3000`, không thêm `/public/website`). Dev dùng `.next-dev`, production dùng `.next`.

- Catalogue ưu tiên API website. Giá dương và ID do API cấp mới cho phép đặt đơn. Dữ liệu biên tập sẵn trong dự án dùng để tra cứu khi mất kết nối; không ánh xạ ID số cũ vào kho.
- Giỏ có sản phẩm chưa niêm yết giá sẽ tạo bản nháp email báo giá, không tạo đơn hoặc ghi nhận thanh toán.
- Giỏ hàng lưu theo trình duyệt. Phiếu xác nhận gần nhất và token chỉ lưu trong phiên tab; website không lưu thông tin giao hàng vào giỏ. Tổng tiền đơn lấy từ backend.
- COD và VNPay giả lập là hai phương thức riêng. Mô phỏng VNPay không thu tiền. Đề nghị đổi điểm được lưu dưới dạng ghi chú để nhân viên xử lý, không tự trừ điểm.
- Trang chủ, danh mục và chi tiết sản phẩm trả HTML từ server. `/sitemap.xml` liệt kê nội dung công khai; giỏ hàng không cho lập chỉ mục. Hai landing page giữ layout độc lập.

## Kiểm tra cục bộ

Để dùng phiên khách hàng khi chạy production, đặt `WEBSITE_SESSION_SECRET` là chuỗi hex ngẫu nhiên 64 ký tự trong môi trường **server**, dùng chung giữa các instance và không commit vào repo. Có thể tạo bằng `openssl rand -hex 32`. Cookie phiên được mã hóa, có HttpOnly, SameSite=Lax, Secure khi production và hết hạn sau 8 giờ. Khi đổi secret, các phiên cũ hết hiệu lực. Trang kỹ thuật và các URL bài viết chỉ render dữ liệu cho phiên hợp lệ; nếu không có secret production hoặc backend chưa xác minh thì không cấp phiên.

Chạy `npm run build`, sau đó `node scripts/check-storefront.cjs`. Kiểm tra tích hợp này mở hai cổng loopback tạm thời cho website và API giả, kiểm tra đường dẫn sản phẩm, sitemap, tạo đơn và xác nhận thanh toán có token. Không gửi đơn lên backend thật.
