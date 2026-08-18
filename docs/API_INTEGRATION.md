# Phúc Long Website — API integration contract

Website gọi backend thật thông qua lớp BFF `/api/*`. Cấu hình địa chỉ backend bằng `BACKEND_API_URL` (mặc định local là `http://localhost:3000`). Catalog có fallback dữ liệu tĩnh khi BE chưa chạy; xác thực khách hàng và đơn hàng không giả lập fallback để tránh tạo dữ liệu sai.

## Endpoint đang có

- `GET /api/categories`: danh sách danh mục.
- `GET /api/products?category=&q=&slug=`: danh sách/tìm kiếm/chi tiết sản phẩm.
- `GET /api/news`: tin tức.
- `GET /api/techniques`: bài kỹ thuật.
- `POST /api/customers/lookup`: xác thực khách cũ bằng `code` + `phone`.
- `POST /api/orders`: tạo khách mới (nếu cần) và tạo đơn chờ BO xử lý.
- `GET /api/orders/:code`: tra cứu đơn bằng header `X-Order-Token`.
- `POST /api/payments/vnpay/mock`: chuyển tiếp thanh toán VNPAY giả lập bằng token do BE cấp.

## Trạng thái đơn hàng đề xuất cho BE/BO

1. `PENDING`: backend đã tiếp nhận.
2. `CONFIRMED`: BO xác nhận đơn.
3. `ASSIGNED`: đã phân công sale.
4. `PROCESSING`: đang chuẩn bị đơn.
5. `SHIPPING`: đang giao hàng.
6. `COMPLETED` hoặc `CANCELLED`.

## Quy tắc khách hàng

- Khách cũ: chỉ trả dữ liệu khi mã khách hàng và số điện thoại cùng khớp. Điểm chỉ được giữ chỗ khi tạo đơn; admin xác nhận quà và trừ điểm khi duyệt.
- Khách mới: BE sinh mã `KHMxxxxxx`, chuẩn hóa số điện thoại và chống trùng trước khi tạo hồ sơ.
- Website không tự trừ điểm và không tự quyết định giá. BO là nguồn sự thật cho giá, tồn kho, quà và trạng thái xử lý.

## Chuyển sang backend thật

Giữ nguyên response shape `{ data, total? }`, sau đó thay implementation trong các route `/app/api` bằng request đến BE hoặc chuyển client sang `NEXT_PUBLIC_API_BASE_URL`. Khóa VNPAY và chữ ký callback chỉ được đặt ở backend, không đưa xuống trình duyệt.
