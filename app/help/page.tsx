import Link from "next/link";
import { Frame } from "../shop/Storefront";
import { SectionIntro } from "../components/SectionIntro";
export const metadata = {
	title: "Hướng dẫn đặt hàng",
	description:
		"Cách chọn phụ tùng, thêm vào giỏ, đặt hàng hoặc gửi yêu cầu báo giá cho Phúc Long.",
	alternates: { canonical: "/help" },
};
export default function Page() {
	return (
		<Frame>
			<SectionIntro
				label="Hỗ trợ"
				title="Hướng dẫn đặt hàng"
				description="Bạn có thể tự chọn sản phẩm trên website hoặc nhờ Phúc Long tư vấn theo dòng xe."
			/>
			<div className="shop-width shop-section shop-info-grid">
				<section className="shop-info-panel">
					<span className="shop-kicker">BƯỚC 01</span>
					<h2>Chọn đúng sản phẩm</h2>
					<p>
						Tìm theo tên, mã hoặc nhóm phụ tùng. Xem ảnh và thông số trước khi
						thêm vào giỏ.
					</p>
					<Link href="/product" className="shop-text-link">
						Mở catalogue →
					</Link>
				</section>
				<section className="shop-info-panel">
					<span className="shop-kicker">BƯỚC 02</span>
					<h2>Kiểm tra giỏ hàng</h2>
					<p>
						Điều chỉnh số lượng. Với sản phẩm đã niêm yết giá, nhập thông tin
						giao hàng và chọn thanh toán. Nếu có mục cần báo giá, gửi danh sách
						qua email.
					</p>
					<Link href="/cart" className="shop-text-link">
						Mở giỏ hàng →
					</Link>
				</section>
				<section className="shop-info-panel">
					<span className="shop-kicker">BƯỚC 03</span>
					<h2>Xác nhận với Phúc Long</h2>
					<p>
						Lưu mã đơn để tiện trao đổi. Khi liên hệ qua Zalo hoặc Facebook, gửi
						tên, điện thoại, địa chỉ nhận hàng, tên sản phẩm và số lượng.
					</p>
					<Link href="/contact" className="shop-text-link">
						Liên hệ cửa hàng →
					</Link>
				</section>
			</div>
		</Frame>
	);
}
