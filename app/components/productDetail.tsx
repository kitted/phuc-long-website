"use client";

import {
  useEffect,
  useState,
  useRef,
  type MouseEvent as ReactMouseEvent,
} from "react";
import { useRouter } from "next/navigation";
import { AddButton } from "../shop/cart";
import { Item, money, productPhoto } from "../shop/model";

type ProductDetailProps = {
  product: Record<string, any>;
  item: Item;
};

export default function ProductDetail({ product, item }: ProductDetailProps) {
  const router = useRouter();
  const [mainImage, setMainImage] = useState(product.image || "");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [darkMode, setDarkMode] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);

  // 🔍 Zoom & hover state
  const [isDesktop, setIsDesktop] = useState(false);
  const [isZoomOpen, setIsZoomOpen] = useState(false);
  const [zoomPos, setZoomPos] = useState({ x: 0.5, y: 0.5 });

  const [isHoveringMain, setIsHoveringMain] = useState(false);

  // Dùng number cho browser (setTimeout trả về number)
  const zoomDelayRef = useRef<number | null>(null);

  // 🖼 Auto slide gallery
  useEffect(() => {
    if (!product.gallery || product.gallery.length === 0) return;

    // 👉 Nếu đang hover main image HOẶC đang mở popup zoom → tắt auto slide
    if (isHoveringMain || isZoomOpen) return;

    const interval = window.setInterval(() => {
      setCurrentIndex((prev) => {
        const nextIndex = (prev + 1) % product.gallery!.length;
        setMainImage(product.gallery![nextIndex]);
        return nextIndex;
      });
    }, 4000);

    return () => window.clearInterval(interval);
  }, [product.gallery, isHoveringMain, isZoomOpen]);

  // 🌗 Sync dark mode
  useEffect(() => {
    const storedTheme = localStorage.getItem("theme");
    setDarkMode(storedTheme === "dark");

    const handleThemeChange = () => {
      const newTheme = localStorage.getItem("theme");
      setDarkMode(newTheme === "dark");
    };

    window.addEventListener("themeChange", handleThemeChange);
    return () => window.removeEventListener("themeChange", handleThemeChange);
  }, []);

  // 🖥 Xác định desktop để bật hover zoom
  useEffect(() => {
    const checkDesktop = () => setIsDesktop(window.innerWidth >= 1024);
    checkDesktop();
    window.addEventListener("resize", checkDesktop);
    return () => window.removeEventListener("resize", checkDesktop);
  }, []);

  // 📍 Cập nhật vị trí zoom khi di chuột
  const handleMouseMoveOnImage = (e: ReactMouseEvent<HTMLDivElement>) => {
    if (!isDesktop || !isHoveringMain) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const percentX = Math.min(Math.max(x / rect.width, 0), 1);
    const percentY = Math.min(Math.max(y / rect.height, 0), 1);

    setZoomPos({ x: percentX, y: percentY });
  };

  // 👉 Hover có delay 2s mới bật zoom
  const handleMouseEnter = () => {
    if (!isDesktop) return;

    if (zoomDelayRef.current) window.clearTimeout(zoomDelayRef.current);

    zoomDelayRef.current = window.setTimeout(() => {
      setIsHoveringMain(true);
    }, 2000);
  };

  // 👉 Rời chuột: tắt zoom + clear timeout
  const handleMouseLeave = () => {
    if (zoomDelayRef.current) window.clearTimeout(zoomDelayRef.current);
    setIsHoveringMain(false);
  };

  const containerBg = darkMode ? "bg-black" : "bg-white";
  const textColor = darkMode ? "text-white" : "text-black";
  const containerBg2 = darkMode ? "bg-white" : "bg-black";
  const textColor2 = darkMode ? "text-black" : "text-white";
  const textColor3 = darkMode ? "text-blue-200" : "text-blue-900";
  const textColor4 = darkMode ? "text-white" : "text-black";

  const zoomBackgroundPosition = `${zoomPos.x * 100}% ${zoomPos.y * 100}%`;

  return (
    <div className={`w-full ${textColor} ${containerBg}`}>
      {/* TOP: layout 2 cột */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-start relative">
        {product.image && (
          <div className="flex flex-col h-full">
            <div className="w-full rounded-lg overflow-visible p-4 flex-1">
              {/* MAIN IMAGE + ZOOM */}
              <div
                className="shop-detail-image relative w-full h-[300px] sm:h-[450px] md:h-[500px] lg:h-[500px] flex items-center justify-center rounded-lg cursor-zoom-in lg:cursor-crosshair"
                onClick={() => setIsZoomOpen(true)} // 👉 mở popup zoom toàn màn hình
                onMouseMove={handleMouseMoveOnImage}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
              >
                <img
                  src={productPhoto(mainImage, 900)}
                  alt={product.title || "Product image"}
                  className="block h-full w-full object-contain object-center p-3"
                />

                {/* Vùng zoom (desktop + sau 2 giây hover) */}
                {isDesktop && isHoveringMain && (
                  <div
                    className="hidden lg:block absolute top-1/2 -left-[180px] -translate-y-1/2 w-[360px] h-[360px] border border-gray-500 rounded-lg overflow-hidden shadow-xl bg-black/90 z-20"
                    style={{
                      backgroundImage: `url(${productPhoto(mainImage, 1600)})`,
                      backgroundRepeat: "no-repeat",
                      backgroundSize: "300%",
                      backgroundPosition: zoomBackgroundPosition,
                    }}
                  />
                )}
              </div>
            </div>

            {/* GALLERY thumbnails */}
            {product.gallery && product.gallery.length > 0 && (
              <div
                ref={(el) => {
                  if (!el) return;
                  const activeThumb = el.children[currentIndex] as HTMLElement;
                  if (activeThumb) {
                    const containerRect = el.getBoundingClientRect();
                    const thumbRect = activeThumb.getBoundingClientRect();
                    const offset =
                      thumbRect.left -
                      containerRect.left -
                      containerRect.width / 2 +
                      thumbRect.width / 2;
                    el.scrollTo({
                      left: el.scrollLeft + offset,
                      behavior: "smooth",
                    });
                  }
                }}
                className="flex gap-3 mt-4 overflow-x-auto scrollbar-hide h-auto cursor-grab px-4"
                onMouseDown={(e) => {
                  const container = e.currentTarget;
                  let startX = e.pageX - container.offsetLeft;
                  let scrollLeft = container.scrollLeft;

                  const handleMouseMove = (ev: MouseEvent) => {
                    const x = ev.pageX - container.offsetLeft;
                    const walk = (x - startX) * 1;
                    container.scrollLeft = scrollLeft - walk;
                  };

                  const handleMouseUp = () => {
                    window.removeEventListener("mousemove", handleMouseMove);
                    window.removeEventListener("mouseup", handleMouseUp);
                  };

                  window.addEventListener("mousemove", handleMouseMove);
                  window.addEventListener("mouseup", handleMouseUp);
                }}
              >
                {product.gallery.map((img: any, idx: any) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setMainImage(img);
                      setCurrentIndex(idx);
                    }}
                    className={`flex-shrink-0 rounded-lg overflow-hidden border-2 transition-all ${
                      idx === currentIndex
                        ? "border-yellow-400 scale-100"
                        : "border-transparent"
                    }`}
                  >
                    <img
                      src={productPhoto(img, 224)}
                      alt={`Thumb ${idx + 1}`}
                      className="w-28 h-28 object-contain object-center block"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* RIGHT: thông tin chi tiết */}
        <div className="flex flex-col space-y-5 px-4">
          <div><span className="shop-kicker">{item.code || "PHÚC LONG / THÔNG TIN SẢN PHẨM"}</span><h1 className="shop-detail-title">{item.name}</h1></div>

          {product.shortDescription && (
            <p className="text-base italic opacity-80">
              {product.shortDescription}
            </p>
          )}

          <div className="shop-buybox"><strong>{item.price !== null ? money(item.price) : "Liên hệ báo giá"}</strong><p>{item.price !== null ? "Chọn số lượng và phương thức thanh toán trong giỏ hàng." : "Thêm sản phẩm vào giỏ để gửi danh sách cần tư vấn cho Phúc Long."}</p><AddButton item={item}/></div>

          {/* Số lượng tồn */}
          {product.stock && (
            <div>
              <span className="font-semibold">Tồn kho:</span>{" "}
              <span>{product.stock}</span>
            </div>
          )}

          {/* Option: Các biến thể sản phẩm */}
          {product.option && Array.isArray(product.option) && (
            <div>
              <h4 className={`font-semibold mb-2 ${textColor3}`}>
                Lựa chọn sản phẩm khác:
              </h4>
              <div className="flex flex-wrap gap-2">
                {product.option.map((opt: any, index: number) => (
                  <button
                    key={index}
                    onClick={() =>
                      opt.url ? router.push(`/${opt.url}`) : null
                    }
                    className="text-black bg-gray-200 hover:bg-blue-600 hover:text-white text-sm font-medium px-4 py-2 rounded-lg transition-all"
                  >
                    {opt.name}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Tags */}
          {product.tags && Array.isArray(product.tags) && (
            <div className="flex flex-wrap gap-2">
              {product.tags.map((tag: string, i: number) => (
                <span
                  key={i}
                  className="bg-blue-600 text-white px-3 py-1 rounded-lg text-sm"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}

          {/* CTA */}
          <button
            onClick={() => setIsContactOpen(true)}
            className={`hover:bg-blue-800 ${textColor2} ${containerBg2} font-extrabold text-lg px-8 py-4 rounded-lg shadow-lg transition w-full`}
          >
            Tư vấn qua điện thoại hoặc Zalo
          </button>
        </div>
      </div>

      {/* BOTTOM SECTIONS */}
      <div className="mt-10 space-y-6 px-4">
        {/* Bảng thông số kỹ thuật */}
        {product.specs && (
          <div>
            <h3 className={`text-lg font-semibold mb-2 ${textColor3}`}>
              Thông số kỹ thuật:
            </h3>
            <table className="min-w-full border border-gray-400 rounded-md text-sm">
              <tbody>
                {Object.entries(product.specs).map(([key, value]) => (
                  <tr key={key} className="border-b border-gray-300">
                    <td className="font-medium p-2 border-r border-gray-300">
                      {key}
                    </td>
                    <td className="p-2">{value as string}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Description */}
        {product.description && (
          <section className={`${containerBg} rounded-lg`}>
            <h2 className={`text-lg font-semibold mb-2 ${textColor}`}>
              Mô tả chi tiết sản phẩm:
            </h2>
            <div
              className={`
                text-sm leading-relaxed ${textColor4}
                space-y-2 prose prose-sm max-w-none
                ${darkMode ? "prose-invert" : ""}
                description-content
              `}
              dangerouslySetInnerHTML={{ __html: product.description }}
            />
          </section>
        )}
      </div>

      {/* 🔍 POPUP PHÓNG TO ẢNH */}
      {isZoomOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
          onClick={() => setIsZoomOpen(false)}
        >
          <div
            className="relative max-w-[95vw] max-h-[95vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="absolute -top-3 -right-3 bg-white text-black rounded-full w-8 h-8 flex items-center justify-center font-bold shadow-lg"
              onClick={() => setIsZoomOpen(false)}
              aria-label="Đóng"
            >
              ×
            </button>
            <img
              src={productPhoto(mainImage, 1600)}
              alt={product.title}
              className="max-w-full max-h-[90vh] object-contain rounded-lg"
            />
          </div>
        </div>
      )}
      {/* POPUP CHỌN CÁCH LIÊN HỆ */}
      {isContactOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4"
          onClick={() => setIsContactOpen(false)}
        >
          <div
            className={`${containerBg} ${textColor} w-full max-w-sm rounded-2xl shadow-2xl p-6 space-y-4`}
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-xl font-bold text-center mb-2">
              Chọn cách liên hệ
            </h3>

            <p className="text-sm text-center opacity-80">
              Anh em có thể gọi trực tiếp hoặc nhắn Zalo cho Phúc Long.
            </p>

            <div className="space-y-3 mt-2">
              {/* Gọi điện thoại */}
              <a href="tel:0939449861" className="shop-primary w-full">
                  Gọi: 0939 449 861
              </a>

              {/* Zalo OA – anh đổi đúng link OA của mình vào đây */}
              <a
                href="https://zalo.me/0939449861" // 👉 thay bằng link Zalo OA chính thức
                target="_blank"
                rel="noopener noreferrer"
                className="shop-primary w-full"
              >
                  Nhắn Zalo Phúc Long
              </a>
            </div>

            <button
              onClick={() => setIsContactOpen(false)}
              className="w-full mt-3 text-sm opacity-70 hover:opacity-100"
            >
              Đóng
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
