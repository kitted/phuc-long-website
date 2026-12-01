# Import dữ liệu tĩnh Phúc Long vào backend

Đây là **migration quản trị một lần**, không phải tác vụ khởi động của Next.js, công cụ đồng bộ hai chiều hay chức năng upload Excel của BO. Script chỉ **insert** vào model website. Bản ghi đã có được giữ nguyên kể cả khi giá, ảnh, trạng thái, tên hoặc liên kết kho đã được nhân viên sửa.

## 1. Kiểm tra offline

Chạy trong repo website với Node 20 và dependencies đã cài:

```sh
npm run seed:website
npm run test:website-seed
```

Mặc định chỉ đọc nguồn TypeScript dạng literal, không thực thi module dữ liệu và **không mở kết nối DB**. Nguồn gồm `app/data/listProducts.ts`, `news.ts`, `technique.ts`, `techniqueV2.ts`. Phạm vi: `all` (mặc định), `catalog`, `news` hoặc `technical`.

| Dữ liệu mới | Cách xử lý |
| --- | --- |
| Danh mục và sản phẩm website | Tạo ở trạng thái ẩn. Giá “Liên hệ” lưu 0 theo schema BE, không coi là giá bán. Ảnh chính, gallery, mô tả và bảng thông số lấy từ catalogue; không suy tồn kho, giá vốn, nhà cung cấp hoặc hàng hóa tương ứng. |
| Tin tức, bài kỹ thuật | Tạo CMS **DRAFT**. Bài kỹ thuật luôn có `requiresCustomerVerification: true`. Nội dung, ảnh, hashtag, tác giả/ngày/nguồn có sẵn được giữ trong các trường CMS hoặc nội dung bài. Không backdate ngày xuất bản. |
| Dữ liệu ngoài phạm vi | Không ghi cấu hình website, menu UI, layout landing, FAQ danh mục, biến thể không có trường riêng, giỏ hàng, khách, điểm, đơn, hóa đơn, tồn hoặc bất kỳ collection kho nào. Không chuyển lại frontend sang đọc CMS trong migration này. |

## 2. Preview trên staging trước

Chuẩn bị bản **build BE khớp với phiên bản đang triển khai** và dependencies của repo BE. Script mặc định tìm `../phuclong-BE`, hoặc truyền `--be-root /duong/dan/phuclong-BE`. Nó chỉ nạp bốn schema đã build và Mongoose của BE, **không boot ứng dụng Nest**, không chạy cron, migration CSV cũ hoặc API upsert.

Cấp `WEBSITE_SEED_MONGO_URI` qua biến môi trường/secret manager riêng của tiến trình. URI phải có tên database trong path; không truyền URI qua tham số CLI, không dùng biến `NEXT_PUBLIC_*`. Script không đọc `.env` của website/BE, không có DB mặc định. Dùng URI staging trước; không dùng tài khoản root. Cho preview chỉ cần quyền đọc website, xem metadata của collection và index. Cho apply, chỉ cấp thêm quyền **insert** trên đúng collection website, không cấp update, remove, tạo collection/index hoặc quyền trên kho BO. Cần replica set hoặc sharded cluster hỗ trợ transaction.

```sh
node scripts/import-static-website.cjs --plan --db phuclong_staging --scope all
```

Kết quả JSON gồm database, host, namespace/UUID thực tế, số lượng và quyết định cho từng slug:

- `insert`: không tìm thấy bản ghi trùng, sẽ thêm mới.
- `skip`: đã nhận diện đúng, không cập nhật **bất kỳ trường nào** và không đổi ObjectId.
- `conflict`: slug/code trỏ tới hai ID khác nhau, chỉ trùng tên, danh mục sai, khóa cũ mơ hồ, trùng với bản ghi đã xóa mềm, hoặc bài kỹ thuật hiện hữu không được khóa. **Không thực hiện một phần trong scope có conflict.** Preview trả exit code 2; lỗi kết nối/cấu hình trả 1. Xem `candidateIds` trong BO và xác minh nguồn với quản trị viên. Không xóa/đổi tên bản ghi để ép import qua.

Nhận diện sản phẩm bằng cặp **code + slug** và kiểm tra đúng danh mục, không tra bằng ID số cũ. Hai SKU TAIMAHA có cùng slug gốc dùng đúng hậu tố 14/16 của CSV migration trước. Các tin cũ có slug `tin-<id>` chỉ được nhận diện theo alias khi khớp cả tiêu đề và loại. Không dùng “lấy dòng cuối”, không tự map inventory, không hồi sinh bản ghi đã xóa.

Nếu DB thiếu collection, thiếu unique index thích hợp, hoặc tồn tại đồng thời hai tên collection website gây mơ hồ, script **dừng**. Tên vật lý lấy từ model BE và kiểm với allowlist, không mặc định rằng mọi bản BE đều dùng tên có dấu gạch dưới. DBA cần kiểm tra deployment, không tự tạo index/collection bằng script này.

## 3. Apply có xác nhận

Chỉ thực hiện sau khi đã lưu snapshot/backup theo quy trình của công ty và duyệt danh sách insert. Tạm dừng chỉnh sửa/import/xóa danh mục, sản phẩm website, CMS và thay đổi schema/index trong thời gian apply. `--writes-paused` là xác nhận của người vận hành, **không phải khóa BO**. Không cần dừng giao dịch hóa đơn hoặc kho độc lập.

```sh
node scripts/import-static-website.cjs --apply --db phuclong_staging --scope all \
  --writes-paused --confirm "$DIGEST_DA_DUYET"
```

Gán `DIGEST_DA_DUYET` bằng digest thật trước khi chạy. Digest ràng buộc nguồn, scope, database/host/UUID và quyết định preview. Script lập lại kế hoạch **trong cùng transaction** với các insert. Nếu digest đổi, có conflict, unique key trùng hoặc một insert lỗi, transaction không commit; không có fallback ghi từng dòng. Không có chế độ force, update, replace hay delete. Preview chỉ đọc trường nhận diện và dừng nếu một collection vượt 20.000 bản ghi, không dùng kết quả bị cắt để suy ra rằng SKU chưa tồn tại.

Sau commit, lưu JSON kết quả có `created` (loại, slug, ObjectId của từng bản ghi mới). Chạy lại **preview** cùng scope: phải không còn insert nếu không có thay đổi bên ngoài. Nếu mất kết nối lúc commit và chưa rõ kết quả, **preview lại trước**, không chạy lại mù. Duyệt dữ liệu trên BO rồi mới chủ động bật sản phẩm/xuất bản bài và map hàng hóa kho theo quy trình hiện hữu. Script không cung cấp rollback xóa tự động vì có thể đã phát sinh tham chiếu sau import.
