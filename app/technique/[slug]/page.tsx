import { notFound } from "next/navigation";
import { currentCustomer } from "../../shop/customer-session";
import MemberGate from "../MemberGate";
import Footer from "@/app/components/footer";
import TechniqueHeaderDetail from "@/app/components/technique/detail/techniqueHeaderDetail";
import TechniqueContentDetail from "@/app/components/technique/detail/techniqueContentDetail";
import TechniqueInterestedPostsDetail from "@/app/components/technique/detail/techniqueInterestedPostsDetail";
import SubLayout from "@/app/subLayout";
import React from "react";
import { technique } from "@/app/data/technique";
import { techniqueV2 } from "@/app/data/techniqueV2";
import { slugify } from "@/app/lib/slugify";
import TechniqueImageDetail from "@/app/components/technique/detail/techniqueImageDetail";
import TechniqueRelatedPostsDetail from "@/app/components/technique/detail/techniqueRelatedPostsDetail";

export default function TechniqueDetailPage({
	params,
}: { params: { slug: string } }) {
	if (!currentCustomer()) return <MemberGate />;
	const tes = [...techniqueV2, ...technique];
	const slug = params.slug;

	const currentTechnique = tes.find((n) => slugify(n.title) === slug);

	if (!currentTechnique) notFound();

	// Safe type handling
	const getCategory = (type: string | string[]) => {
		return Array.isArray(type) ? type.join(", ") : type;
	};

	const category = getCategory(currentTechnique.type);

	// Normalize content sections
	const sections: any[] = [];

	if (currentTechnique.banner?.description) {
		sections.push({
			text: Array.isArray(currentTechnique.banner.description)
				? currentTechnique.banner.description
				: [currentTechnique.banner.description],
		});
	}

	(currentTechnique.content || []).forEach((item: any) => {
		if (item.title) {
			sections.push({ heading: item.title });
		}
		if (item.text) {
			sections.push({
				text: Array.isArray(item.text) ? item.text : [item.text],
			});
		}
		if (item.image) {
			sections.push({
				image: item.image.img,
				caption: item.image.title || "",
			});
		}
	});

	return (
		<>
			<SubLayout>
				<div className="pt-10 md:pt-14 px-4 md:px-8 max-w-7xl mx-auto">
					<div className="max-w-3xl mx-auto px-4">
						<TechniqueHeaderDetail
							title={currentTechnique.title}
							date={currentTechnique.time}
							category={category}
							author={currentTechnique.writer}
						/>

						<TechniqueImageDetail
							src={currentTechnique.banner.image}
							alt={currentTechnique.title}
							caption={currentTechnique.banner.title}
						/>

						<TechniqueContentDetail
							sections={sections}
							tags={currentTechnique.tag || []}
							origin={currentTechnique.origin || "N/A"}
							views={currentTechnique.views || 0}
						/>

						<TechniqueRelatedPostsDetail
							currentSlug={slug}
							currentType={currentTechnique.type}
						/>

						<TechniqueInterestedPostsDetail currentSlug={slug} />
					</div>
				</div>
			</SubLayout>
			<Footer />
		</>
	);
}
