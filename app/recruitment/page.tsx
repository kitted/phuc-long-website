"use client";

import { useEffect, useState } from "react";
import {
  ArrowRight,
  BadgeCheck,
  BarChart3,
  Briefcase,
  Car,
  Check,
  CircleDollarSign,
  CalendarDays,
  Clock3,
  Download,
  FileText,
  Globe2,
  GraduationCap,
  Mail,
  MapPin,
  Megaphone,
  MessageCircle,
  Phone,
  Send,
  Sparkles,
  Target,
  TrendingUp,
  Users,
} from "lucide-react";
import SubLayout from "../subLayout";
import Footer from "../components/footer";

type Job = {
  id: string;
  order: string;
  title: string;
  shortTitle: string;
  tagline: string;
  icon: typeof Car;
  highlights: { icon: typeof Car; label: string; value: string }[];
  goals: string[];
  duties: string[];
  requirements: string[];
  benefits: string[];
  excludes?: string[];
};

const jobs: Job[] = [
  {
    id: "sale-thi-truong",
    order: "01",
    title: "Sale thị trường",
    shortTitle: "Có bằng lái B2",
    tagline: "Phụ trách phát triển khách hàng và doanh số theo tuyến",
    icon: Car,
    highlights: [
      { icon: CircleDollarSign, label: "Thu nhập", value: "8–15 triệu" },
      { icon: MapPin, label: "Khu vực", value: "Miền Tây" },
      { icon: Car, label: "Phương tiện", value: "Xe công ty" },
    ],
    goals: [
      "Chăm sóc và phát triển hệ thống khách hàng là tiệm sửa xe, cửa hàng phụ tùng và đại lý tại khu vực được phân công.",
      "Tăng doanh số, mở mới khách hàng và triển khai hiệu quả các chương trình bán hàng của Phúc Long.",
    ],
    duties: [
      "Đi thị trường bằng xe công ty theo tuyến được phân công.",
      "Giới thiệu và bán các sản phẩm phụ tùng, dầu nhớt, ắc quy và chương trình khuyến mãi.",
      "Tìm kiếm, mở mới khách hàng; duy trì tần suất ghé thăm và chăm sóc khách hàng hiện hữu.",
      "Tiếp nhận đơn hàng, phối hợp giao hàng và hỗ trợ theo dõi công nợ.",
      "Thu thập thông tin thị trường, sản phẩm cạnh tranh và phản hồi của khách hàng.",
      "Báo cáo doanh số, số khách ghé thăm, khách hàng mới và kết quả công việc hằng ngày.",
    ],
    requirements: [
      "Nam, có bằng lái ô tô B2 trở lên và lái xe đường dài an toàn.",
      "Giao tiếp tốt, trung thực, chịu khó, có trách nhiệm và không ngại đi tuyến.",
      "Biết sử dụng điện thoại thông minh, Zalo và các ứng dụng công việc cơ bản.",
      "Ưu tiên ứng viên từng làm sale thị trường, ngành phụ tùng, dầu nhớt, hàng tiêu dùng hoặc phân phối.",
      "Chưa có kinh nghiệm ngành sẽ được đào tạo kiến thức sản phẩm và quy trình bán hàng.",
    ],
    benefits: [
      "Lương cơ bản + phụ cấp đi tuyến + hoa hồng doanh số + thưởng KPI + thưởng mở khách hàng mới.",
      "Có xe ô tô công ty phục vụ công việc theo kế hoạch.",
      "Được cung cấp tuyến bán hàng, danh sách khách hàng ban đầu và đào tạo thực tế.",
      "Có cơ hội phát triển lên trưởng nhóm hoặc quản lý sale.",
    ],
  },
  {
    id: "sale-online",
    order: "02",
    title: "Sale Online",
    shortTitle: "Phát triển thương mại điện tử",
    tagline: "Quản lý kênh bán hàng online, tìm khách mới và tạo doanh thu",
    icon: Globe2,
    highlights: [
      { icon: TrendingUp, label: "Trọng tâm", value: "Tăng doanh thu" },
      { icon: Globe2, label: "Nền tảng", value: "Đa kênh" },
      { icon: BarChart3, label: "Định hướng", value: "Theo dữ liệu" },
    ],
    goals: [
      "Phát triển doanh thu từ các kênh thương mại điện tử và mạng xã hội.",
      "Xây dựng, quản lý gian hàng online và chủ động tìm kiếm khách hàng mới trên nền tảng số.",
    ],
    duties: [
      "Quản lý hoạt động bán hàng trên Shopee, TikTok Shop và các nền tảng phù hợp.",
      "Đăng sản phẩm, cập nhật giá, hình ảnh, mô tả, tồn kho và chương trình khuyến mãi.",
      "Theo dõi đơn hàng, tỷ lệ chuyển đổi, doanh thu, chi phí và hiệu quả từng kênh.",
      "Tối ưu tên sản phẩm, nội dung, hình ảnh, video và chương trình bán hàng để tăng tiếp cận và đơn hàng.",
      "Chủ động tìm kiếm khách hàng qua Facebook, TikTok, Zalo, hội nhóm ngành nghề và cộng đồng thợ sửa xe.",
      "Tiếp cận, tư vấn và chốt đơn với khách hàng phát sinh từ các nền tảng online.",
      "Xây dựng danh sách khách hàng tiềm năng theo từng nhóm và đề xuất phương án khai thác.",
      "Báo cáo lượt tiếp cận, khách hàng tiềm năng, tỷ lệ chốt, số đơn, doanh thu và chi phí bán hàng.",
      "Chỉ hỗ trợ chăm sóc khách hàng trong các chiến dịch, chương trình khuyến mãi hoặc sự kiện cụ thể của công ty.",
    ],
    excludes: [
      "Không phụ trách chăm sóc thường xuyên toàn bộ khách hàng cũ.",
      "Không chịu trách nhiệm chính về xử lý công nợ hoặc công việc CSKH hằng ngày.",
      "Trọng tâm là quản lý kênh online, tìm khách hàng mới và tạo doanh thu.",
    ],
    requirements: [
      "Nam hoặc nữ, yêu thích kinh doanh và bán hàng trên nền tảng số.",
      "Biết sử dụng Facebook, Zalo, TikTok, Shopee hoặc các nền tảng thương mại điện tử.",
      "Có khả năng tìm kiếm, tiếp cận, tư vấn và chốt khách hàng online.",
      "Biết viết nội dung bán hàng ngắn gọn; có tư duy theo dõi số liệu và doanh thu.",
      "Ưu tiên ứng viên từng vận hành Shopee, TikTok Shop, fanpage hoặc kênh online thực tế.",
      "Biết Canva, CapCut, chỉnh sửa ảnh hoặc video ngắn là một lợi thế.",
    ],
    benefits: [
      "Lương cơ bản + hoa hồng doanh số online + thưởng KPI + thưởng mở khách hàng mới.",
      "Được sử dụng nguồn sản phẩm, kho hàng và chính sách bán hàng có sẵn của Phúc Long.",
      "Được đào tạo kiến thức sản phẩm và hỗ trợ xây dựng gian hàng, nội dung ban đầu.",
      "Có quyền đề xuất combo, chương trình khuyến mãi và phương án phát triển từng kênh.",
      "Có cơ hội phát triển lên phụ trách hoặc quản lý kênh thương mại điện tử.",
    ],
  },
];

const jdDownloadUrl =
  "/downloads/JD-Tuyen-dung-Phuc-Long-Sale-Thi-Truong-va-Sale-Online.docx";
const applicationEmailUrl =
  "mailto:phuclonglink@gmail.com?subject=Ứng%20tuyển%20Phúc%20Long%20-%20%5BTÊN%20VỊ%20TRÍ%5D%20-%20%5BHỌ%20TÊN%5D&body=Kính%20gửi%20NPP%20Phúc%20Long%2C%0A%0ATôi%20gửi%20CV%20ứng%20tuyển%20vị%20trí%3A%20%5BTÊN%20VỊ%20TRÍ%5D.%0A%0AHọ%20và%20tên%3A%20%5BHỌ%20TÊN%5D%0ASố%20điện%20thoại%3A%20%5BSỐ%20ĐIỆN%20THOẠI%5D%0A%0ATrân%20trọng.";

const applicationDeadline = new Date("2026-08-20T23:59:59+07:00").getTime();

function BulletList({
  items,
  muted = false,
}: {
  items: string[];
  muted?: boolean;
}) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 leading-7">
          <span
            className={`mt-1.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
              muted ? "bg-current/10" : "bg-emerald-500/10 text-emerald-500"
            }`}
          >
            <Check className="h-3.5 w-3.5" />
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default function RecruitmentPage() {
  const [darkMode, setDarkMode] = useState(false);
  const [hasMounted, setHasMounted] = useState(false);
  const [remainingTime, setRemainingTime] = useState<number | null>(null);

  useEffect(() => {
    setHasMounted(true);
    const syncTheme = () => setDarkMode(localStorage.getItem("theme") === "dark");
    syncTheme();
    window.addEventListener("themeChange", syncTheme);
    return () => window.removeEventListener("themeChange", syncTheme);
  }, []);

  useEffect(() => {
    const updateCountdown = () => {
      setRemainingTime(Math.max(0, applicationDeadline - Date.now()));
    };

    updateCountdown();
    const timer = window.setInterval(updateCountdown, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const countdown =
    remainingTime === null
      ? null
      : {
          days: Math.floor(remainingTime / 86_400_000),
          hours: Math.floor((remainingTime / 3_600_000) % 24),
          minutes: Math.floor((remainingTime / 60_000) % 60),
          seconds: Math.floor((remainingTime / 1000) % 60),
        };

  const pageTheme = darkMode
    ? "bg-black text-white"
    : "bg-[#f7f7f5] text-[#111111]";
  const cardTheme = darkMode
    ? "border-white/15 bg-[#111111]"
    : "border-black/10 bg-white";
  const softTheme = darkMode ? "bg-white/[0.06]" : "bg-black/[0.035]";
  const mutedText = darkMode ? "text-white/65" : "text-black/60";

  return (
    <>
      <SubLayout>
        <main className={`${pageTheme} transition-colors duration-300`}>
          <section className="relative overflow-hidden px-5 pb-20 pt-[150px] sm:px-8 lg:pb-28 lg:pt-[180px]">
            <div
              className={`absolute -right-32 top-16 h-96 w-96 rounded-full blur-3xl ${
                darkMode ? "bg-emerald-500/10" : "bg-emerald-500/15"
              }`}
            />
            <div className="relative mx-auto grid max-w-7xl items-end gap-12 lg:grid-cols-[1.2fr_.8fr]">
              <div className="overflow-hidden rounded-2xl border border-red-500/30 bg-gradient-to-r from-red-600 to-orange-500 text-white shadow-2xl shadow-red-500/20 lg:col-span-2">
                <div className="grid items-center gap-6 p-5 sm:p-7 lg:grid-cols-[1fr_auto] lg:px-10">
                  <div>
                    <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-white/80">
                      <Clock3 className="h-5 w-5 animate-pulse" />
                      Thời gian nhận hồ sơ có hạn
                    </div>
                    <h2 className="mt-3 text-2xl font-extrabold sm:text-3xl">
                      Ứng tuyển trước 23:59 ngày 20/08/2026
                    </h2>
                    <p className="mt-2 text-white/80">
                      Đợt tuyển dụng bắt đầu từ ngày 30/07/2026. Gửi hồ sơ sớm
                      để được ưu tiên liên hệ và sắp xếp phỏng vấn.
                    </p>
                  </div>

                  {hasMounted && remainingTime === 0 ? (
                    <div className="rounded-xl bg-black/20 px-7 py-5 text-center">
                      <p className="text-xl font-extrabold uppercase">
                        Đã hết hạn ứng tuyển
                      </p>
                    </div>
                  ) : (
                    <div
                      className="grid grid-cols-4 gap-2 sm:gap-3"
                      aria-label="Thời gian còn lại để ứng tuyển"
                      aria-live="polite"
                    >
                      {[
                        ["Ngày", countdown?.days],
                        ["Giờ", countdown?.hours],
                        ["Phút", countdown?.minutes],
                        ["Giây", countdown?.seconds],
                      ].map(([label, value]) => (
                        <div
                          key={label as string}
                          className="min-w-0 rounded-xl border border-white/20 bg-black/20 px-2 py-3 text-center backdrop-blur-sm sm:min-w-[76px] sm:px-4"
                        >
                          <span className="block text-2xl font-black tabular-nums sm:text-3xl">
                            {hasMounted && countdown
                              ? String(value ?? 0).padStart(2, "0")
                              : "--"}
                          </span>
                          <span className="mt-1 block text-[10px] font-bold uppercase tracking-wider text-white/70 sm:text-xs">
                            {label as string}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div>
                <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-2 text-sm font-semibold text-emerald-600 dark:text-emerald-400">
                  <Sparkles className="h-4 w-4" />
                  Phúc Long đang tìm đồng đội
                </div>
                <p className={`mb-5 text-sm font-bold uppercase tracking-[0.24em] ${mutedText}`}>
                  NPP Phụ Tùng Dầu Nhớt Phúc Long
                </p>
                <h1 className="max-w-4xl font-display text-5xl leading-[1.02] sm:text-6xl lg:text-7xl">
                  Cùng làm. Cùng phát triển.{" "}
                  <span className="text-emerald-500">Cùng tạo kết quả.</span>
                </h1>
                <p className={`mt-7 max-w-2xl text-lg leading-8 ${mutedText}`}>
                  Cơ hội phát triển nghề nghiệp trong ngành phụ tùng – dầu nhớt
                  xe máy tại miền Tây. Gia nhập một đội ngũ thực tế, tận tâm và
                  cùng nhau chinh phục những mục tiêu rõ ràng.
                </p>
                <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <a
                    href={applicationEmailUrl}
                    className="inline-flex items-center justify-center gap-2 rounded-md bg-emerald-500 px-6 py-3.5 font-bold text-white shadow-lg shadow-emerald-500/20 transition hover:-translate-y-0.5 hover:bg-emerald-600"
                  >
                    <Mail className="h-5 w-5" />
                    Gửi CV qua Gmail
                  </a>
                  <a
                    href="#vi-tri-tuyen-dung"
                    className="inline-flex items-center justify-center gap-2 rounded-md bg-black px-6 py-3.5 font-semibold text-white transition hover:-translate-y-0.5 hover:bg-emerald-600 dark:bg-white dark:text-black dark:hover:bg-emerald-400"
                  >
                    Xem vị trí tuyển dụng
                    <ArrowRight className="h-4 w-4" />
                  </a>
                  <a
                    href={jdDownloadUrl}
                    download
                    className="inline-flex items-center justify-center gap-2 rounded-md border border-current px-6 py-3.5 font-bold transition hover:bg-current/5"
                  >
                    <Download className="h-5 w-5" />
                    Tải JD tuyển dụng (Word)
                  </a>
                  <a
                    href="#ung-tuyen"
                    className="inline-flex items-center justify-center gap-2 rounded-md border border-current px-6 py-3.5 font-semibold transition hover:bg-current/5"
                  >
                    Ứng tuyển ngay
                  </a>
                </div>
              </div>

              <div className={`rounded-2xl border p-6 sm:p-8 ${cardTheme}`}>
                <div className="flex items-center justify-between">
                  <span className={`text-sm font-semibold uppercase tracking-widest ${mutedText}`}>
                    Đang tuyển
                  </span>
                  <span className="flex h-3 w-3">
                    <span className="absolute inline-flex h-3 w-3 animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-3 w-3 rounded-full bg-emerald-500" />
                  </span>
                </div>
                <div className="mt-7 space-y-3">
                  {jobs.map((job) => {
                    const Icon = job.icon;
                    return (
                      <a
                        key={job.id}
                        href={`#${job.id}`}
                        className={`group flex items-center gap-4 rounded-xl p-4 transition hover:-translate-y-0.5 ${softTheme}`}
                      >
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-emerald-500 text-white">
                          <Icon className="h-5 w-5" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block font-bold">{job.title}</span>
                          <span className={`mt-0.5 block text-sm ${mutedText}`}>
                            {job.shortTitle}
                          </span>
                        </span>
                        <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                      </a>
                    );
                  })}
                </div>
                <a
                  href={applicationEmailUrl}
                  className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 px-5 py-4 text-center font-extrabold text-white shadow-lg shadow-emerald-500/20 transition hover:-translate-y-0.5 hover:bg-emerald-600"
                >
                  <Mail className="h-5 w-5" />
                  Gửi CV: phuclonglink@gmail.com
                </a>
                <div className={`mt-6 flex items-center gap-3 border-t pt-5 text-sm ${mutedText} ${darkMode ? "border-white/10" : "border-black/10"}`}>
                  <div className="grid w-full gap-3 sm:grid-cols-2">
                    <div className="flex items-center gap-3">
                      <MapPin className="h-4 w-4 shrink-0 text-emerald-500" />
                      Cần Thơ và các tỉnh miền Tây
                    </div>
                    <div className="flex items-center gap-3">
                      <CalendarDays className="h-4 w-4 shrink-0 text-emerald-500" />
                      <span>
                        Nhận hồ sơ:{" "}
                        <time dateTime="2026-07-30">30/07/2026</time>
                        {" – "}
                        <time dateTime="2026-08-20">20/08/2026</time>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className={`border-y px-5 py-14 sm:px-8 ${darkMode ? "border-white/10" : "border-black/10"}`}>
            <div className="mx-auto grid max-w-7xl gap-8 sm:grid-cols-3">
              {[
                [Users, "Đội ngũ thực tế", "Làm thật, đồng hành thật và cùng chịu trách nhiệm với kết quả."],
                [GraduationCap, "Đào tạo bài bản", "Được hướng dẫn sản phẩm và quy trình để sẵn sàng với công việc."],
                [TrendingUp, "Lộ trình phát triển", "Cơ hội tiến lên vị trí phụ trách, trưởng nhóm hoặc quản lý."],
              ].map(([Icon, title, copy]) => {
                const FeatureIcon = Icon as typeof Users;
                return (
                  <div key={title as string} className="flex gap-4">
                    <FeatureIcon className="mt-1 h-6 w-6 shrink-0 text-emerald-500" />
                    <div>
                      <h2 className="font-bold">{title as string}</h2>
                      <p className={`mt-2 leading-7 ${mutedText}`}>{copy as string}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          <section id="vi-tri-tuyen-dung" className="scroll-mt-28 px-5 py-20 sm:px-8 lg:py-28">
            <div className="mx-auto max-w-7xl">
              <div className="mb-12 max-w-2xl">
                <p className="text-sm font-bold uppercase tracking-[0.22em] text-emerald-500">
                  Vị trí đang mở
                </p>
                <h2 className="mt-4 font-display text-4xl sm:text-5xl">
                  Chọn hành trình phù hợp với bạn
                </h2>
                <p className={`mt-5 text-lg leading-8 ${mutedText}`}>
                  Hai vị trí, hai thế mạnh khác nhau, cùng chung mục tiêu phát
                  triển thị trường và mang sản phẩm tốt đến đúng khách hàng.
                </p>
              </div>

              <div className="space-y-12">
                {jobs.map((job) => {
                  const JobIcon = job.icon;
                  return (
                    <article
                      key={job.id}
                      id={job.id}
                      className={`scroll-mt-28 overflow-hidden rounded-2xl border ${cardTheme}`}
                    >
                      <header className={`p-6 sm:p-9 lg:p-12 ${softTheme}`}>
                        <div className="flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between">
                          <div className="flex items-start gap-5">
                            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-emerald-500 text-white">
                              <JobIcon className="h-7 w-7" />
                            </span>
                            <div>
                              <span className={`text-sm font-bold tracking-widest ${mutedText}`}>
                                VỊ TRÍ {job.order}
                              </span>
                              <h3 className="mt-2 font-display text-3xl sm:text-4xl">
                                {job.title}
                              </h3>
                              <p className={`mt-2 ${mutedText}`}>{job.shortTitle}</p>
                            </div>
                          </div>
                          <a
                            href={jdDownloadUrl}
                            download
                            className="inline-flex items-center justify-center gap-2 self-start rounded-md border border-emerald-500 px-5 py-3 font-bold text-emerald-500 transition hover:bg-emerald-500 hover:text-white lg:self-center"
                          >
                            <Download className="h-4 w-4" />
                            Tải JD (Word)
                          </a>
                        </div>

                        <div className="mt-8 grid gap-3 sm:grid-cols-3">
                          {job.highlights.map((item) => {
                            const Icon = item.icon;
                            return (
                              <div key={item.label} className={`flex items-center gap-3 rounded-xl p-4 ${cardTheme}`}>
                                <Icon className="h-5 w-5 shrink-0 text-emerald-500" />
                                <div>
                                  <p className={`text-xs font-semibold uppercase tracking-wider ${mutedText}`}>
                                    {item.label}
                                  </p>
                                  <p className="mt-1 font-bold">{item.value}</p>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </header>

                      <div className="p-6 sm:p-9 lg:p-12">
                        <div className={`mb-10 rounded-xl border-l-4 border-emerald-500 p-5 ${softTheme}`}>
                          <p className="font-bold">{job.tagline}</p>
                        </div>

                        <div className="grid gap-x-12 gap-y-12 lg:grid-cols-2">
                          <section>
                            <div className="mb-5 flex items-center gap-3">
                              <Target className="h-5 w-5 text-emerald-500" />
                              <h4 className="text-xl font-bold">Mục tiêu công việc</h4>
                            </div>
                            <BulletList items={job.goals} />
                          </section>
                          <section>
                            <div className="mb-5 flex items-center gap-3">
                              <BadgeCheck className="h-5 w-5 text-emerald-500" />
                              <h4 className="text-xl font-bold">Yêu cầu</h4>
                            </div>
                            <BulletList items={job.requirements} />
                          </section>
                          <section>
                            <div className="mb-5 flex items-center gap-3">
                              <Briefcase className="h-5 w-5 text-emerald-500" />
                              <h4 className="text-xl font-bold">Công việc chính</h4>
                            </div>
                            <BulletList items={job.duties} />
                          </section>
                          <section>
                            <div className="mb-5 flex items-center gap-3">
                              <Sparkles className="h-5 w-5 text-emerald-500" />
                              <h4 className="text-xl font-bold">Quyền lợi</h4>
                            </div>
                            <BulletList items={job.benefits} />
                          </section>
                        </div>

                        {job.excludes && (
                          <section className={`mt-12 rounded-xl border p-6 ${darkMode ? "border-amber-400/30 bg-amber-400/5" : "border-amber-600/20 bg-amber-50"}`}>
                            <div className="mb-5 flex items-center gap-3">
                              <Megaphone className="h-5 w-5 text-amber-500" />
                              <h4 className="text-xl font-bold">Vị trí này không phụ trách</h4>
                            </div>
                            <BulletList items={job.excludes} muted />
                          </section>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </section>

          <section id="ung-tuyen" className="scroll-mt-24 px-5 pb-20 sm:px-8 lg:pb-28">
            <div className="mx-auto max-w-7xl overflow-hidden rounded-2xl bg-emerald-500 text-white">
              <div className="grid lg:grid-cols-[1fr_.85fr]">
                <div className="p-7 sm:p-10 lg:p-14">
                  <p className="text-sm font-bold uppercase tracking-[0.22em] text-white/70">
                    Thông tin ứng tuyển
                  </p>
                  <h2 className="mt-4 font-display text-4xl sm:text-5xl">
                    Sẵn sàng gia nhập Phúc Long?
                  </h2>
                  <p className="mt-5 max-w-xl text-lg leading-8 text-white/80">
                    Gửi CV hoặc thông tin cá nhân, kinh nghiệm làm việc và số
                    điện thoại qua Zalo/Facebook của NPP Phúc Long.
                  </p>
                  <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                    <a
                      href="https://zalo.me/3648225468408384638"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-md bg-white px-6 py-3.5 font-bold text-black transition hover:-translate-y-0.5"
                    >
                      <MessageCircle className="h-5 w-5" />
                      Gửi hồ sơ qua Zalo
                    </a>
                    <a
                      href={applicationEmailUrl}
                      className="inline-flex items-center justify-center gap-2 rounded-md bg-white px-6 py-3.5 font-bold text-black transition hover:-translate-y-0.5"
                    >
                      <Mail className="h-5 w-5" />
                      Gửi CV qua Email
                    </a>
                    <a
                      href="tel:0939449861"
                      className="inline-flex items-center justify-center gap-2 rounded-md border border-white/60 px-6 py-3.5 font-bold text-white transition hover:bg-white/10"
                    >
                      <Phone className="h-5 w-5" />
                      0939 449 861
                    </a>
                    <a
                      href={jdDownloadUrl}
                      download
                      className="inline-flex items-center justify-center gap-2 rounded-md border border-white/60 px-6 py-3.5 font-bold text-white transition hover:bg-white/10"
                    >
                      <Download className="h-5 w-5" />
                      Tải file JD
                    </a>
                  </div>
                </div>

                <div className="bg-black/15 p-7 sm:p-10 lg:p-14">
                  <div className="space-y-6">
                    {[
                      [CalendarDays, "Thời gian ứng tuyển", "Từ 30/07/2026 đến hết ngày 20/08/2026"],
                      [MapPin, "Địa điểm làm việc", "Cần Thơ và các tỉnh miền Tây theo vị trí tuyển dụng"],
                      [FileText, "Hồ sơ", "CV hoặc thông tin cá nhân, kinh nghiệm làm việc và số điện thoại"],
                      [Send, "Tiêu đề ứng tuyển", "TÊN VỊ TRÍ – HỌ TÊN – SỐ ĐIỆN THOẠI"],
                    ].map(([Icon, title, copy]) => {
                      const InfoIcon = Icon as typeof MapPin;
                      return (
                        <div key={title as string} className="flex gap-4 border-b border-white/20 pb-6 last:border-0 last:pb-0">
                          <InfoIcon className="mt-1 h-5 w-5 shrink-0" />
                          <div>
                            <p className="font-bold">{title as string}</p>
                            <p className="mt-1.5 leading-7 text-white/75">{copy as string}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>
      </SubLayout>
      <Footer />
    </>
  );
}
