import Link from "next/link";
import { Frame } from "../shop/Storefront";
import { SectionIntro } from "../components/SectionIntro";
export const metadata = {
	title: "Hướng dẫn thanh toán đơn hàng",
	description:
		"Thông tin thanh toán khi nhận hàng và cách thử nghiệm VNPay trên website Phúc Long.",
	alternates: { canonical: "/payment" },
};
export default function Page() {
	return (
		<Frame>
			<SectionIntro
				label="Hỗ trợ"
				title="Hướng dẫn thanh toán"
				description="Kiểm tra mã đơn, danh sách sản phẩm và tổng tiền trước khi xác nhận."
			/>
			<div className="shop-width shop-section shop-info-grid">
				<section className="shop-info-panel">
					<h2>Thanh toán khi nhận hàng</h2>
					<p>
						Chọn COD khi tạo đơn. Lưu mã đơn mà website trả về để đối chiếu với
						Phúc Long.
					</p>
					<Link href="/cart" className="shop-text-link">
						Xem giỏ hàng →
					</Link>
				</section>
				<section className="shop-info-panel">
					<h2>VNPay thử nghiệm</h2>
					<p>
						Đây là giao dịch mô phỏng, không trừ tiền và không yêu cầu thông tin
						thẻ. Sau khi tạo đơn thử nghiệm, bạn có thể xác nhận trạng thái giả
						lập trong giỏ hàng.
					</p>
				</section>
				<section className="shop-info-panel">
					<h2>Cần chuyển khoản?</h2>
					<p>
						Liên hệ trực tiếp Phúc Long để xác nhận số tiền và thông tin tài
						khoản theo mã đơn trước khi chuyển.
					</p>
					<a href="tel:0939449861" className="shop-text-link">
						Gọi 0939 449 861 →
					</a>
				</section>
			</div>
		</Frame>
	);
}
