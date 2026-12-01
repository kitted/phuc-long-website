import { Frame } from "../shop/Storefront";
import Checkout from "./Checkout";
import { currentCustomer } from "../shop/customer-session";
export const dynamic = "force-dynamic";
export const metadata = {
	title: "Giỏ hàng và đặt hàng",
	robots: { index: false, follow: false },
};
export default function Page() {
	return (
		<Frame>
			<div className="shop-width shop-section">
				<span className="shop-kicker">PHÚC LONG / ĐẶT HÀNG</span>
				<h1 className="shop-title">Giỏ hàng của bạn</h1>
				<Checkout profile={currentCustomer()} />
			</div>
		</Frame>
	);
}
