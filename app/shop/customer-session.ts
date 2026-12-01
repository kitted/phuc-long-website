import { createCipheriv, createDecipheriv, randomBytes } from "node:crypto";
import { cookies } from "next/headers";

export type Profile = {
	customerCode: string;
	customerName: string;
	phone: string;
	invoicePoints: number;
	productPoints: number;
};
export const cookieName = "pl_verified_customer";
export const ttl = 8 * 60 * 60;
function secret() {
	const key = process.env.WEBSITE_SESSION_SECRET;
	if (key && /^[a-f\d]{64}$/i.test(key)) return Buffer.from(key, "hex");
	if (process.env.NODE_ENV === "production")
		throw new Error("Website session key not configured");
	const memory = globalThis as typeof globalThis & { __plSessionKey?: Buffer };
	return (memory.__plSessionKey ||= randomBytes(32));
}
export function seal(profile: Profile) {
	const iv = randomBytes(12),
		cipher = createCipheriv("aes-256-gcm", secret(), iv);
	const data = Buffer.concat([
		cipher.update(
			JSON.stringify({ profile, exp: Date.now() + ttl * 1000 }),
			"utf8",
		),
		cipher.final(),
	]);
	return [iv, cipher.getAuthTag(), data]
		.map((v) => v.toString("base64url"))
		.join(".");
}
export function currentCustomer(): Profile | null {
	const token = cookies().get(cookieName)?.value;
	if (!token) return null;
	try {
		const parts = token.split(".");
		if (parts.length !== 3) return null;
		const [iv, tag, data] = parts.map((v) => Buffer.from(v, "base64url"));
		if (iv.length !== 12 || tag.length !== 16) return null;
		const cipher = createDecipheriv("aes-256-gcm", secret(), iv);
		cipher.setAuthTag(tag);
		const payload = JSON.parse(
			Buffer.concat([cipher.update(data), cipher.final()]).toString("utf8"),
		);
		return payload.exp > Date.now() &&
			typeof payload.profile?.customerCode === "string"
			? payload.profile
			: null;
	} catch {
		return null;
	}
}
