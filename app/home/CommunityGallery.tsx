"use client";

import { photo } from "../shop/model";
import { RotationControls, useRotation } from "./Rotation";

const groups = [
	{ title: "Hoạt động kinh doanh", images: [
		"https://res.cloudinary.com/dkxb7klnn/image/upload/q_auto/f_auto/v1775372890/z7684861214067_c1ac53bc4e1ec24e00e7b94ef59ebcd6_pqihsi.jpg",
		"https://res.cloudinary.com/dkxb7klnn/image/upload/q_auto/f_auto/v1775372890/z7684875337358_bf052fff408f984eab53456b0f3f3e9a_mxcmtc.jpg",
		"https://res.cloudinary.com/dkxb7klnn/image/upload/q_auto/f_auto/v1775372890/z7684854006819_f0926dfaf952d9013cfda2fee1476284_vswvng.jpg",
		"https://res.cloudinary.com/dkxb7klnn/image/upload/q_auto/f_auto/v1775372890/z7684835101532_43a2c2ea26ded2b2f8a584ab23a92a8b_zaijn5.jpg",
		"https://res.cloudinary.com/dkxb7klnn/image/upload/q_auto/f_auto/v1775372890/z7684875746878_846337fc61f74d26454c15bae649b046_tkrcrf.jpg",
		"https://res.cloudinary.com/dkxb7klnn/image/upload/q_auto/f_auto/v1775372891/z7684834183735_a0ea088a071caf28293f87c1a4b4611e_elvjic.jpg",
		"https://res.cloudinary.com/dkxb7klnn/image/upload/q_auto/f_auto/v1775372892/z7684875904934_7ba9ac846b6162af76c2794eb1e3889e_jmqyio.jpg",
		"https://res.cloudinary.com/dkxb7klnn/image/upload/v1766311878/z7267792322408_04276dd02ddc15fdbcb4c8b3a1f8ec84_vjrxp3.jpg",
	] },
	{ title: "Cửa hàng đối tác", images: [
		"/store/1.png", "/store/2.png", "/store/3.png", "/store/4.png", "/store/5.png",
		"https://res.cloudinary.com/dkxb7klnn/image/upload/v1766311863/z7171592044751_77e0c2a17f2a22974a8085080f4801ad_uvmqiv.jpg",
		"https://res.cloudinary.com/dkxb7klnn/image/upload/v1766311877/z7311868087332_fcb1bb04292e83516ccdd484cd0718ba_ycyv5y.jpg",
		"https://res.cloudinary.com/dkxb7klnn/image/upload/v1766311878/z7304167677754_ce90af5cef9cfe20214f4586c6c605bf_hd4fc2.jpg",
		"https://res.cloudinary.com/dkxb7klnn/image/upload/v1766311878/z7267792322408_04276dd02ddc15fdbcb4c8b3a1f8ec84_vjrxp3.jpg",
		"https://res.cloudinary.com/dkxb7klnn/image/upload/v1766311880/z7267789874402_a926dcbc8ae1de8c7561932ebf810957_gb31fz.jpg",
	] },
];

export default function CommunityGallery() {
	// Move a row at a time so even the eight-photo collection keeps rotating.
	const stride = 4;
	// Step through both collections together, wrapping each at its own length.
	const count = groups.reduce((period, { images }) => {
		const gcd = (a: number, b: number): number => b ? gcd(b, a % b) : a;
		const pages = images.length / gcd(images.length, stride);
		return period * pages / gcd(period, pages);
	}, 1);
	const rotation = useRotation(count);
	return <div ref={rotation.ref} className="home-gallery">
		{groups.map(({ title, images }) => <section key={title}>
			<h3>{title}</h3>
			<div className="home-gallery-grid" key={rotation.index}>
				{Array.from({ length: Math.min(8, images.length) }, (_, i) => {
					const pos = (rotation.index * stride + i) % images.length;
					return <img key={pos} src={photo(images[pos], 480)} alt={title + " Phúc Long · ảnh " + (pos + 1)} loading="lazy" decoding="async" width={400} height={300}/>;
				})}
			</div>
		</section>)}
		<RotationControls label="Ảnh hoạt động và cửa hàng" rotation={rotation} count={count}/>
	</div>;
}
