"use client";
import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { useCart } from "../shop/cart";
import { useRouter } from "next/navigation";
import type { Profile } from "../shop/customer-session";
import { itemUrl, lineKey, money, photo, validId } from "../shop/model";

type Order = {
	code: string;
	totalAmount: number;
	status: string;
	paymentMethod: string;
	paymentStatus: string;
};
type Receipt = { order: Order; token: string };
const receiptKey = "phuclong:order:current";
const statusNames: Record<string, string> = {
	PENDING: "Chờ xác nhận",
	CONFIRMED: "Đã xác nhận",
	ASSIGNED: "Đã phân công",
	PROCESSING: "Đang xử lý",
	SHIPPING: "Đang giao",
	COMPLETED: "Hoàn tất",
	CANCELLED: "Đã hủy",
};
async function request(
	path: string,
	method: string,
	body?: unknown,
	token?: string,
) {
	const res = await fetch(
		path === "customers/verify" ? "/api/customer-session" : "/api/shop/" + path,
		{
			method,
			cache: "no-store",
			headers: {
				"Content-Type": "application/json",
				...(token ? { "X-Order-Token": token } : {}),
			},
			body: body ? JSON.stringify(body) : undefined,
		},
	);
	const json = await res.json();
	if (!res.ok)
		throw new Error(
			[json.message || "Chưa thực hiện được yêu cầu."].flat().join(" "),
		);
	return json.data;
}
// Store only the fields needed for a receipt, not the delivery address or contact details.
function summary(o: Order): Order {
	return {
		code: o.code,
		totalAmount: o.totalAmount,
		status: o.status,
		paymentMethod: o.paymentMethod,
		paymentStatus: o.paymentStatus,
	};
}
export default function Checkout({ profile }: { profile: Profile | null }) {
	const router = useRouter();
	const { lines, ready, clear, change } = useCart();
	const [type, setType] = useState(profile ? "EXISTING" : "NEW"),
		[busy, setBusy] = useState(false),
		[error, setError] = useState("");
	const guard = useRef(false);
	const [receipt, setReceipt] = useState<Receipt | null>(null);
	const [verified, setVerified] = useState<{
		customerName: string;
		invoicePoints: number;
		productPoints: number;
	} | null>(profile);
	const [code, setCode] = useState(profile?.customerCode || ""),
		[phone, setPhone] = useState(profile?.phone || ""),
		[name, setName] = useState(profile?.customerName || "");
	function verify() {
		void run(async () => {
			const customer = await request("customers/verify", "POST", {
				customerCode: code.trim(),
				phone: phone.trim(),
			});
			setVerified(customer);
			setName(customer.customerName);
			router.refresh();
		});
	}
	useEffect(() => {
		try {
			const saved = JSON.parse(sessionStorage.getItem(receiptKey) || "null");
			if (saved?.order?.code && typeof saved.token === "string")
				setReceipt(saved);
		} catch {}
	}, []);
	function save(r: Receipt) {
		setReceipt(r);
		try {
			sessionStorage.setItem(receiptKey, JSON.stringify(r));
		} catch {}
	}
	async function run(fn: () => Promise<void>) {
		if (guard.current) return;
		guard.current = true;
		setBusy(true);
		setError("");
		try {
			await fn();
		} catch (e) {
			setError(
				e instanceof Error ? e.message : "Chưa kết nối được. Vui lòng thử lại.",
			);
		} finally {
			guard.current = false;
			setBusy(false);
		}
	}
	const allPriced =
		lines.length > 0 && lines.every((l) => validId(l.id) && l.price !== null);
	const total = lines.reduce((s, l) => s + (l.price || 0) * l.quantity, 0);
	function submit(e: FormEvent<HTMLFormElement>) {
		e.preventDefault();
		if (!allPriced) return;
		const data = new FormData(e.currentTarget);
		const field = (name: string) => String(data.get(name) || "").trim();
		void run(async () => {
			if (!field("name") || !field("address"))
				throw new Error("Vui lòng điền họ tên và địa chỉ nhận hàng.");
			if (!/^\+?\d{8,15}$/.test(field("phone").replace(/[\s().-]/g, "")))
				throw new Error("Vui lòng kiểm tra lại số điện thoại nhận hàng.");
			const note = [
				field("note"),
				type === "EXISTING" && verified && data.get("requestGift")
					? "Khách đề nghị tư vấn đổi điểm lấy quà."
					: "",
			]
				.filter(Boolean)
				.join("\n");
			const result = await request("orders", "POST", {
				customerType: type,
				...(type === "EXISTING" ? { customerCode: field("code") } : {}),
				customerName: field("name"),
				customerPhone: field("phone"),
				deliveryAddress: field("address"),
				customerNote: note,
				paymentMethod: field("payment"),
				items: lines.map((l) => ({ productId: l.id, quantity: l.quantity })),
			});
			if (!result?.order?.code || !result.accessToken)
				throw new Error(
					"Chưa nhận được mã đơn. Vui lòng liên hệ cửa hàng để kiểm tra.",
				);
			save({ order: summary(result.order), token: result.accessToken });
			clear();
		});
	}
	function refresh(simulate = false) {
		if (!receipt) return;
		const { order, token } = receipt;
		void run(async () => {
			const updated = await request(
				"orders/" +
					encodeURIComponent(order.code) +
					(simulate ? "/payments/simulate-success" : ""),
				simulate ? "POST" : "GET",
				undefined,
				token,
			);
			save({ order: summary(updated), token });
		});
	}
	const inquiry =
		"Xin Phúc Long tư vấn và báo giá:\n" +
		lines
			.map(
				(l) =>
					l.quantity +
					" × " +
					l.name +
					" — https://phutungdaunhot.com" +
					itemUrl(l),
			)
			.join("\n");
	return (
		<>
			{receipt && (
				<section className="shop-receipt">
					<span className="shop-kicker">ĐƠN GẦN NHẤT TRONG PHIÊN NÀY</span>
					<h2>Đơn {receipt.order.code}</h2>
					<p>
						{statusNames[receipt.order.status] || receipt.order.status} ·{" "}
						{money(receipt.order.totalAmount)} ·{" "}
						{receipt.order.paymentStatus === "PAID_SIMULATED"
							? "Đã thanh toán giả lập"
							: receipt.order.paymentMethod === "COD"
							? "Thanh toán khi nhận hàng"
							: "Chưa thanh toán giả lập"}
					</p>
					<div className="shop-actions">
						<button disabled={busy} onClick={() => refresh()}>
							Cập nhật trạng thái
						</button>
						{receipt.order.paymentMethod === "VNPAY_SIMULATED" &&
							receipt.order.paymentStatus !== "PAID_SIMULATED" &&
							receipt.order.status !== "CANCELLED" && (
								<button
									className="shop-primary"
									disabled={busy}
									onClick={() => refresh(true)}
								>
									Thử thanh toán VNPay (giả lập)
								</button>
							)}
					</div>
				</section>
			)}
			{error && (
				<p role="alert" className="shop-error">
					{error}
				</p>
			)}
			{!ready ? (
				<p className="shop-empty">Đang đọc giỏ hàng…</p>
			) : !lines.length ? (
				<div className="shop-empty">
					<ShoppingBag size={32} />
					<h2>Giỏ hàng đang trống</h2>
					<p>Chọn phụ tùng hoặc dầu nhớt trong catalogue để bắt đầu.</p>
					<Link href="/product" className="shop-primary">
						Đến cửa hàng
					</Link>
				</div>
			) : (
				<div className="shop-checkout">
					<section aria-label="Sản phẩm trong giỏ">
						{lines.map((l) => (
							<article className="shop-line" key={lineKey(l)}>
								{l.image ? (
									<img
										src={photo(l.image, 160)}
										alt=""
										width={76}
										height={76}
									/>
								) : (
									<ShoppingBag />
								)}
								<div>
									<Link href={itemUrl(l)}>{l.name}</Link>
									<p>{l.price !== null ? money(l.price) : "Cần báo giá"}</p>
									<div className="shop-stepper">
										<button
											aria-label={"Giảm số lượng " + l.name}
											disabled={busy || l.quantity <= 1}
											onClick={() => change(lineKey(l), l.quantity - 1)}
										>
											<Minus size={15} />
										</button>
										<span>{l.quantity}</span>
										<button
											aria-label={"Tăng số lượng " + l.name}
											disabled={busy || l.quantity >= 999}
											onClick={() => change(lineKey(l), l.quantity + 1)}
										>
											<Plus size={15} />
										</button>
									</div>
								</div>
								<button
									className="shop-remove"
									aria-label={"Xóa " + l.name}
									disabled={busy}
									onClick={() => change(lineKey(l), 0)}
								>
									<Trash2 size={17} />
								</button>
							</article>
						))}
						<Link className="shop-text-link" href="/product">
							← Tiếp tục chọn sản phẩm
						</Link>
					</section>
					<aside className="shop-summary">
						<h2>{allPriced ? "Thông tin đặt hàng" : "Yêu cầu báo giá"}</h2>
						{allPriced ? (
							<>
								<div className="shop-subtotal">
									<span>Tạm tính</span>
									<strong>{money(total)}</strong>
								</div>
								<form onSubmit={submit}>
									<fieldset disabled={busy}>
										<label>
											Loại khách hàng
											<select
												value={type}
												onChange={(e) => {
													setType(e.target.value);
													setVerified(null);
													setName("");
												}}
											>
												<option value="NEW">Khách mới</option>
												<option value="EXISTING">Đã có mã khách hàng</option>
											</select>
										</label>
										{type === "EXISTING" && (
											<label>
												Mã khách hàng
												<input
													name="code"
													value={code}
													onChange={(e) => {
														setCode(e.target.value);
														setVerified(null);
													}}
													maxLength={100}
													required
												/>
											</label>
										)}
										<label>
											Số điện thoại
											<input
												name="phone"
												type="tel"
												autoComplete="tel"
												value={phone}
												onChange={(e) => {
													setPhone(e.target.value);
													setVerified(null);
												}}
												required
												minLength={8}
												maxLength={20}
											/>
										</label>
										{type === "EXISTING" &&
											(!verified ? (
												<button
													type="button"
													className="shop-text-link"
													disabled={!code.trim() || !phone.trim()}
													onClick={verify}
												>
													Kiểm tra thông tin khách hàng
												</button>
											) : (
												<div role="status">
													<p>
														{verified.customerName} · Điểm hóa đơn:{" "}
														{verified.invoicePoints} · Điểm PlusEx:{" "}
														{verified.productPoints}
													</p>
													<label className="shop-check">
														<input type="checkbox" name="requestGift" />
														Nhờ Phúc Long tư vấn đổi điểm lấy quà
													</label>
												</div>
											))}
										<label>
											Họ tên
											<input
												name="name"
												value={name}
												onChange={(e) => setName(e.target.value)}
												autoComplete="name"
												maxLength={200}
												required
											/>
										</label>
										<label>
											Địa chỉ giao hàng
											<input
												name="address"
												autoComplete="street-address"
												maxLength={500}
												required
											/>
										</label>
										<label>
											Ghi chú (không bắt buộc)
											<textarea name="note" maxLength={900} rows={2} />
										</label>
										<label>
											Thanh toán
											<select name="payment">
												<option value="COD">Khi nhận hàng (COD)</option>
												<option value="VNPAY_SIMULATED">
													VNPay thử nghiệm · không chuyển tiền
												</option>
											</select>
										</label>
										<p>
											Giá cuối cùng do hệ thống Phúc Long xác nhận khi tạo đơn.
										</p>
										<button className="shop-primary">
											{busy ? "Đang xử lý…" : "Xác nhận đặt hàng"}
										</button>
									</fieldset>
								</form>
							</>
						) : (
							<>
								<p>
									Giỏ có sản phẩm chưa niêm yết giá hoặc chưa đồng bộ. Gửi danh
									sách để Phúc Long xác nhận giá và tư vấn trước khi mua.
								</p>
								<a
									className="shop-primary"
									href={
										"mailto:phuclonglink@gmail.com?subject=" +
										encodeURIComponent("Yêu cầu báo giá phụ tùng, dầu nhớt") +
										"&body=" +
										encodeURIComponent(inquiry)
									}
								>
									Soạn email báo giá
								</a>
								<a className="shop-text-link" href="tel:0939449861">
									Gọi 0939 449 861
								</a>
								<p>Email chỉ được gửi khi bạn xác nhận trong ứng dụng thư.</p>
							</>
						)}
					</aside>
				</div>
			)}
		</>
	);
}
