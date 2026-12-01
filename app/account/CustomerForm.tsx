"use client";
import { useState, type FormEvent } from "react";
import { LockKeyhole } from "lucide-react";
export default function CustomerForm({ logout = false }: { logout?: boolean }) {
	const [busy, setBusy] = useState(false),
		[error, setError] = useState("");
	async function submit(e: FormEvent<HTMLFormElement>) {
		e.preventDefault();
		if (busy) return;
		const data = new FormData(e.currentTarget);
		setBusy(true);
		setError("");
		try {
			const res = await fetch("/api/customer-session", {
				method: logout ? "DELETE" : "POST",
				headers: { "Content-Type": "application/json" },
				body: logout
					? undefined
					: JSON.stringify({
							customerCode: data.get("customerCode"),
							phone: data.get("phone"),
					  }),
			});
			if (!res.ok)
				throw new Error(
					(await res.json()).message || "Không thể xác minh khách hàng.",
				);
			window.location.reload();
		} catch (err) {
			setError(
				err instanceof Error ? err.message : "Chưa kết nối được hệ thống.",
			);
			setBusy(false);
		}
	}
	return (
		<form onSubmit={submit} className={logout ? "" : "shop-summary shop-login"}>
			{!logout && (
				<>
					<LockKeyhole size={25} />
					<h2>Xác minh khách hàng</h2>
					<p>
						Dùng mã khách hàng và số điện thoại đã đăng ký với Phúc Long. Phiên
						xác minh có hiệu lực trong 8 giờ trên trình duyệt này.
					</p>
					<label>
						Mã khách hàng
						<input
							name="customerCode"
							autoComplete="username"
							maxLength={100}
							required
						/>
					</label>
					<label>
						Số điện thoại đã đăng ký
						<input
							name="phone"
							type="tel"
							autoComplete="tel"
							maxLength={30}
							required
						/>
					</label>
				</>
			)}
			{error && (
				<p className="shop-error" role="alert">
					{error}
				</p>
			)}
			<button className="shop-primary" disabled={busy}>
				{busy ? "Đang xử lý…" : logout ? "Đăng xuất" : "Xác minh để tiếp tục"}
			</button>
		</form>
	);
}
