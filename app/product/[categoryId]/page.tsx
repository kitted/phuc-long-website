"use client";

import Banner from "@/app/components/banner";
import Breadcrumbs from "@/app/components/breadcrumbs";
import ContentText from "@/app/components/contentText";
import Footer from "@/app/components/footer";
import Marquee from "@/app/components/marquee";
import Paginate from "@/app/components/paginate";
import ProductCardGrid from "@/app/components/productCardGrid";
import SidebarFilter from "@/app/components/sidebarFilter";
import SubLayout from "@/app/subLayout";
import React, { useEffect, useMemo, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { sidebarCategoriesV2 } from "@/app/data/menu";
import MenuProduction from "@/app/components/menuProductions";

const ITEMS_PER_PAGE = 15;

export default function Category() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const currentSlug = pathname.split("/").pop();

  const [filteredProducts, setFilteredProducts] = useState<any[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [darkMode, setDarkMode] = useState(false);
  const [categories, setCategories] = useState<any[]>([]);

  useEffect(() => {
    Promise.all([
      fetch("/api/categories").then((response) => response.json()),
      fetch(`/api/products?category=${encodeURIComponent(currentSlug || "")}`).then((response) => response.json()),
    ]).then(([categoryResult, productResult]) => {
      setCategories(categoryResult.data || []);
      setFilteredProducts(productResult.data || []);
    });
  }, [currentSlug]);

  /* ===================== THEME ===================== */
  useEffect(() => {
    const storedTheme = localStorage.getItem("theme");
    setDarkMode(storedTheme === "dark");

    const handleThemeChange = () =>
      setDarkMode(localStorage.getItem("theme") === "dark");

    window.addEventListener("themeChange", handleThemeChange);
    return () => window.removeEventListener("themeChange", handleThemeChange);
  }, []);

  /* ===================== FILTER BY URL ===================== */
  useEffect(() => {
    const pathParts = pathname.split("/").filter(Boolean);
    const categorySlug = pathParts[1];
    const subSlug = searchParams.get("sub") || "";

    const category = categories.find((c) => c.slug === categorySlug);

    if (category) {
      fetch(`/api/products?category=${encodeURIComponent(categorySlug)}${subSlug ? `&q=${encodeURIComponent(subSlug)}` : ""}`)
        .then((response) => response.json())
        .then((result) => setFilteredProducts(result.data || []));
    } else {
      fetch(`/api/products${subSlug ? `?q=${encodeURIComponent(subSlug)}` : ""}`)
        .then((response) => response.json())
        .then((result) => setFilteredProducts(result.data || []));
    }

    setCurrentPage(1);
  }, [pathname, searchParams, categories]);

  /* ===================== SEARCH ===================== */
  const handleSearch = (keyword: string) => {
    const lowerKeyword = keyword.toLowerCase();
    fetch(`/api/products?q=${encodeURIComponent(lowerKeyword)}`)
      .then((response) => response.json())
      .then((result) => { setFilteredProducts(result.data || []); setCurrentPage(1); });
  };

  /* ===================== SIDEBAR FILTER ===================== */
  const handleFilter = (category: string, sub: string) => {
    const cat = categories.find((c) => c.name === category);

    // Nếu chỉ có category
    if (cat && !sub) {
      fetch(`/api/products?category=${encodeURIComponent(cat.slug)}`).then(r=>r.json()).then(result=>setFilteredProducts(result.data || []));
      setCurrentPage(1);
      return;
    }

    // Nếu có category + sub → match theo từ
    if (cat && sub) {
      const words = sub
        .toLowerCase()
        .split(/[-\s]+/)
        .filter(Boolean);

      fetch(`/api/products?category=${encodeURIComponent(cat.slug)}&q=${encodeURIComponent(words.join(" "))}`).then(r=>r.json()).then(result=>setFilteredProducts(result.data || []));
      setCurrentPage(1);
      return;
    }
  };

  /* ===================== SIDEBAR DATA ===================== */
  /* ===================== PAGINATION ===================== */
  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);

  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const containerBg = darkMode ? "bg-black" : "bg-white";
  const containerBg2 = darkMode ? "bg-[#161616]" : "bg-[#F2F2F2]";

  /* ===================== TITLE ===================== */
  const currentCategory = useMemo(() => {
    return categories.find((c) => c.slug === currentSlug);
  }, [categories, currentSlug]);

  const [pageTitle, setPageTitle] = useState("Sản phẩm Lubrex");
  useEffect(() => {
    setPageTitle(currentCategory ? currentCategory.name : "Sản phẩm Lubrex");
  }, [currentCategory]);

  /* ===================== RENDER ===================== */
  return (
    <>
      <SubLayout>
        <div className="pt-[85px] md:pt-[1px]">
          <Marquee />
          <Breadcrumbs />
          <ContentText overlayText={pageTitle} />

          <div
            className={`flex flex-col md:flex-row gap-4 px-[2%] py-[2%] ${containerBg}`}
          >
            <div
              className={`flex-1 w-full md:max-w-[400px] ${containerBg2} rounded-lg`}
            >
              <SidebarFilter
                categories={sidebarCategoriesV2}
                onSearch={handleSearch}
                onFilter={handleFilter}
              />
            </div>

            <div className="flex-[3]">
              <ProductCardGrid products={paginatedProducts} />
            </div>
          </div>

          <Paginate
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
          <div
            className={`flex flex-col md:flex-row gap-4 px-[2%] py-[2%] ${containerBg}`}
          >
            {currentCategory?.menu && (
              <MenuProduction data={currentCategory?.menu} title={pageTitle} />
            )}
          </div>
        </div>
      </SubLayout>

      <Footer />
    </>
  );
}
