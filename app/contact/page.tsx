import { Frame } from "../shop/Storefront";
import { SectionIntro } from "../components/SectionIntro";
import TourMapContact from "../components/tourMapContact";
import ContactForm from "../components/contactForm";
export const metadata = {
	title: "Liên hệ nhà phân phối Phúc Long tại Cần Thơ",
	description:
		"Địa chỉ, hotline, Zalo và email tư vấn phụ tùng, dầu nhớt của Phúc Long.",
	alternates: { canonical: "/contact" },
};
export default function Page() {
	return (
		<Frame>
			<SectionIntro
				label="Liên hệ"
				title="Liên hệ Phúc Long"
				description="Cần chọn phụ tùng, hỏi giá đại lý hoặc kiểm tra đơn? Gửi tên sản phẩm và dòng xe để đội ngũ Phúc Long tư vấn."
			/>
			<div className="shop-width shop-section shop-info-grid">
				<section className="shop-info-panel">
					<h2>Nhà phân phối Phúc Long</h2>
					<p>B1/19 Lê Hồng Phong, khu vực 2, phường Bình Thủy, Cần Thơ.</p>
					<div className="shop-contact-links">
						<a href="tel:0939449861">0939 449 861</a>
						<a href="tel:0939869861">0939 869 861</a>
						<a href="mailto:phuclonglink@gmail.com">phuclonglink@gmail.com</a>
						<a href="https://zalo.me/0939449861">Nhắn Zalo</a>
						<a href="https://www.facebook.com/daunhotphutungPHUCLONG">
							Facebook Phúc Long
						</a>
					</div>
					<TourMapContact
						locations={[
							{ name: "Phúc Long, Bình Thủy", lat: 10.08261, lon: 105.73968 },
						]}
					/>
				</section>
				<ContactForm />
			</div>
		</Frame>
	);
}
