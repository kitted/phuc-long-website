import { Frame } from "../shop/Storefront";
import { SectionIntro } from "../components/SectionIntro";
import CustomerForm from "../account/CustomerForm";
export default function MemberGate() {
	return (
		<Frame>
			<SectionIntro
				label="Kỹ thuật"
				title="Thư viện kỹ thuật"
				description="Tài liệu dành riêng cho khách hàng hiện hữu của Phúc Long. Xác minh để đọc hướng dẫn và tra cứu bài viết."
			/>
			<div className="shop-width shop-section">
				<CustomerForm />
			</div>
		</Frame>
	);
}
