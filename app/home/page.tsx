"use client";

import SubLayout from "../subLayout";
import React, { useEffect, useState } from "react";
import Footer from "../components/footer";
import Banner from "../components/banner";
import Marquee from "../components/marquee";
import ProductCardGrid from "../components/productCard";
import ContentText from "../components/contentText";
import AboutSection from "../components/about";
import ActivitiesSection from "../components/activities";
import PartnerSection from "../components/partner";
import HorizontalSlider from "../components/horizontalSlider";
import StoreSlider from "../components/storeSlider";
import ContactForm from "../components/contact";

export default function Example() {
  const [categories, setCategories] = useState<any[]>([]);

  useEffect(() => {
    fetch("/api/categories")
      .then((response) => response.json())
      .then((result) => setCategories(result.data || []));
  }, []);

  return (
    <>
      <SubLayout>
        <div className="pt-[65px] md:pt-[1px]">
          <Banner
            imageUrls={[
              "https://res.cloudinary.com/dkxb7klnn/image/upload/v1764319674/WWW.PHUTUNGDAUNHOT.COM_8_rg0ifr.png",
              "https://res.cloudinary.com/dkxb7klnn/image/upload/v1764320763/WWW.PHUTUNGDAUNHOT.COM_10_prmugy.png",
              "https://res.cloudinary.com/drqacgi7a/image/upload/v1763112438/banner2_enryjr.png",
              "https://res.cloudinary.com/dkxb7klnn/image/upload/v1764320232/WWW.PHUTUNGDAUNHOT.COM_9_wg8kxk.png",
              "https://res.cloudinary.com/dkxb7klnn/image/upload/v1763647189/banner3_au7lgl.png",
            ]}
          />
          <Marquee />
          <ContentText overlayText={"UY TÍN TẠO NÊN THƯƠNG HIỆU"} />
          <ProductCardGrid products={categories.slice(0, 9)} />
          <ContentText
            overlayText={
              "CHÚNG TÔI KINH DOANH CÁC SẢN PHẨM CHẤT LƯỢNG VÀ GIÁ CẠNH TRANH NHẤT THỊ TRƯỜNG"
            }
          />
          <AboutSection />
          <ActivitiesSection />
          <PartnerSection />
          <HorizontalSlider />
          <ContentText
            overlayText={"CÁC CỬA HÀNG ĐỐI TÁC CỦA CÔNG TY PHÚC LONG"}
          />
          <StoreSlider />
          <ContactForm />
        </div>
      </SubLayout>
      <Footer />
    </>
  );
}
