"use client";

import SubLayout from "../subLayout";
import React, { useEffect, useRef, useState } from "react";
import Footer from "../components/footer";
import Banner from "../components/banner";
import Marquee from "../components/marquee";
import ProductCardGrid from "../components/productCard";
import ContentText from "../components/contentText";
import Paginate from "../components/paginate";
import Breadcrumbs from "../components/breadcrumbs";
import { usePagination } from "../hook/usePagination";

export default function Example() {
  const gridRef = useRef<HTMLDivElement>(null);
  const [categories, setCategories] = useState<any[]>([]);

  useEffect(() => {
    fetch("/api/categories")
      .then((response) => response.json())
      .then((result) => setCategories(result.data || []));
  }, []);

  const { currentPage, setCurrentPage, totalPages, currentData } =
    usePagination(categories, 9999, gridRef);

  return (
    <>
      <SubLayout>
        <div className="pt-[65px] md:pt-[1px]">
          <Banner
            imageUrls={[
              "https://res.cloudinary.com/drqacgi7a/image/upload/v1763112438/banner2_enryjr.png",
              "/banner/banner1.png",
              "/banner/banner2.png",
            ]}
          />
          <Marquee />
          <Breadcrumbs />
          <ContentText overlayText={"Danh Sách Sản Phẩm"} />

          <div ref={gridRef}>
            <ProductCardGrid products={currentData} />
          </div>

          <Paginate
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </div>
      </SubLayout>
      <Footer />
    </>
  );
}
