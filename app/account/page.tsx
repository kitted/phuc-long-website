import Link from "next/link";
import { Frame } from "../shop/Storefront";
import { SectionIntro } from "../components/SectionIntro";
import { currentCustomer } from "../shop/customer-session";
import CustomerForm from "./CustomerForm";
export const dynamic = "force-dynamic";
export const metadata = {
	title: "Thông tin khách hàng",
	robots: { index: false, follow: false },
};
export default function Page() {
	const profile = currentCustomer();
	return (
		<Frame>
			<SectionIntro
				label="Khách hàng"
				title="Thông tin khách hàng"
				description="Kiểm tra thông tin đăng ký, điểm tích lũy và truy cập thư viện kỹ thuật."
			/>
			<div className="shop-width shop-section">
				{profile ? (
					<section className="shop-info-panel">
						<span className="shop-kicker">ĐÃ XÁC MINH</span>
						<h2>{profile.customerName}</h2>
						<p>
							{profile.customerCode} · {profile.phone}
						</p>
						<p>
							Điểm tại thời điểm xác minh: {profile.invoicePoints} điểm hóa đơn
							· {profile.productPoints} điểm PlusEx.
						</p>
						<div className="shop-actions">
							<Link className="shop-text-link" href="/technique">
								Vào thư viện kỹ thuật →
							</Link>
							<CustomerForm logout />
						</div>
					</section>
				) : (
					<CustomerForm />
				)}
			</div>
		</Frame>
	);
}
