import type { Metadata } from "next";
import { AlertTriangle, ArrowRight, CheckCircle2, Gauge, MapPin, Phone, ShieldCheck, Volume2, Wrench } from "lucide-react";
import LandingConversion from "./LandingConversion";
import LandingHeader from "./LandingHeader";
import ProductGallery from "./ProductGallery";
import ScrollScenes from "./ScrollScenes";

const videoUrl = "https://res.cloudinary.com/dkxb7klnn/video/upload/v1787058694/1786715723394_974537073611477379_974537073611477379_oknmgv.mp4";

export const metadata: Metadata = {
  metadataBase: new URL("https://phutungdaunhot.com"),
  title: "Bố đùm PlusEx BT-DW01 | Phúc Long",
  description: "Bố thắng cơ PlusEx BT-DW01 cho Dream và Wave - phanh ổn định, vận hành êm, chống mài mòn.",
  openGraph: { title: "Bố đùm PlusEx BT-DW01 | Phúc Long", description: "Bố thắng cơ cao cấp PlusEx dành cho Dream và Wave, công nghệ Thailand.", type: "website", url: "/landing/plusex/bo-dum" },
};

const benefits = [
  { icon: Gauge, title: "Phanh ổn định", description: "Hiệu suất phanh mạnh mẽ, phản hồi đều và dễ kiểm soát." },
  { icon: Volume2, title: "Vận hành êm", description: "Hạn chế tiếng ồn, mang lại trải nghiệm vận hành dễ chịu." },
  { icon: ShieldCheck, title: "Chống mài mòn", description: "Độ bền cao, tuổi thọ dài và bảo vệ bề mặt drum phanh." },
];

const instructions = [
  "Kiểm tra và vệ sinh drum phanh trước khi lắp đặt.",
  "Lắp đúng chiều, đúng vị trí theo kết cấu xe.",
  "Nên thay cả bộ để đạt hiệu quả phanh tốt nhất.",
  "Sản phẩm nên được lắp đặt bởi kỹ thuật viên.",
];

const pains = [
  "Khách quay lại vì bố thắng phát tiếng kêu.",
  "Lực phanh bắt không đều, phải chỉnh nhiều lần.",
  "Khó tư vấn một mã hàng mới khi chưa có gói thử.",
  "Ngại ôm hàng và không rõ ai hỗ trợ khi có phản hồi.",
];

export default function PlusExBrakeShoeLandingPage() {
  return (
    <ScrollScenes>
      <LandingHeader />

      <section className="brake-hero relative min-h-[86svh] bg-black">
        <video data-track-video className="absolute inset-0 h-full w-full object-cover object-[center_18%] opacity-70 sm:object-[center_22%]" src={videoUrl} autoPlay muted loop playsInline controls preload="metadata" aria-label="Video giới thiệu bố đùm PlusEx">Trình duyệt của bạn không hỗ trợ phát video.</video>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black via-black/75 to-black/15" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/35" />
        <div aria-hidden="true" className="brake-hero-light" />
        <div className="pointer-events-none relative z-10 mx-auto flex min-h-[86svh] max-w-7xl items-end px-5 pb-16 pt-32 lg:items-center lg:px-8 lg:pb-10">
          <div className="brake-hero-copy pointer-events-auto max-w-3xl text-white">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-red-300/35 bg-red-500/15 px-4 py-2 text-sm font-bold text-red-100 backdrop-blur-md">Công nghệ Thailand · Mã sản phẩm BT-DW01</div>
            <p className="text-sm font-black uppercase tracking-[0.28em] text-red-300">PlusEx Phúc Long</p>
            <h1 className="mt-4 text-5xl font-black uppercase leading-[0.95] tracking-tight sm:text-7xl lg:text-8xl">Bố thắng cơ<span className="mt-2 block text-red-400">cao cấp</span></h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-red-50/80 sm:text-xl">Vật liệu ma sát chất lượng cao, hiệu suất phanh ổn định và vận hành êm cho dòng xe Dream/Wave.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="#thong-tin-san-pham" className="inline-flex items-center justify-center gap-2 rounded-xl bg-red-600 px-6 py-4 font-black text-white transition hover:-translate-y-0.5 hover:bg-red-500">Khám phá sản phẩm <ArrowRight className="h-5 w-5" /></a>
              <a data-track-event="call_click" data-track-placement="hero" href="tel:0939449861" className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/35 bg-white/10 px-6 py-4 font-black text-white backdrop-blur-md transition hover:bg-white hover:text-black"><Phone className="h-5 w-5" /> Tư vấn ngay</a>
            </div>
          </div>
        </div>
      </section>

      <section id="van-de" className="brake-atmosphere brake-atmosphere-light scroll-mt-20 bg-white py-20 text-slate-950 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <p className="text-sm font-black uppercase tracking-[.25em] text-red-600">Đúng chuyện ở tiệm</p>
          <h2 data-reveal="rise" className="mt-4 max-w-4xl text-4xl font-black sm:text-6xl">Một bộ bố thắng không phù hợp có thể lấy đi nhiều hơn một lần công.</h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2">{pains.map((pain, index) => <div key={pain} data-reveal="card" className="flex gap-4 rounded-2xl border border-zinc-200 bg-zinc-50 p-5"><span className="text-2xl font-black text-red-600">0{index + 1}</span><p className="font-bold leading-7">{pain}</p></div>)}</div>
          <p className="mt-8 max-w-3xl text-lg leading-8 text-zinc-600">Tiếng kêu và cảm giác phanh còn phụ thuộc bề mặt drum, bụi, tình trạng chi tiết và kỹ thuật lắp. Vì vậy PlusEx khuyến nghị kiểm tra tổng thể thay vì chỉ thay một chi tiết.</p>
        </div>
      </section>

      <section data-track-product id="thong-tin-san-pham" className="brake-atmosphere scroll-mt-20 bg-zinc-950 py-20 text-white sm:py-28">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[.85fr_1.15fr] lg:items-center">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.25em] text-red-600">Lợi ích cốt lõi</p>
              <h2 data-reveal="rise" className="mt-4 text-4xl font-black leading-tight sm:text-6xl">Tự tin trong từng nhịp phanh.</h2>
              <p className="mt-5 text-lg leading-8 text-zinc-400">PlusEx BT-DW01 được phát triển để cân bằng lực phanh, độ êm và độ bền trong điều kiện vận hành hằng ngày.</p>
              <div className="mt-8 inline-flex items-center gap-3 rounded-2xl border border-red-200 bg-red-50 px-5 py-4 font-bold text-black"><CheckCircle2 className="h-6 w-6 text-red-600" />Tương thích: Dream / Wave</div>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {benefits.map(({ icon: Icon, title, description }, index) => (
                <article key={title} data-reveal="card" className="brake-feature-card group rounded-3xl border border-zinc-800 p-6 text-white hover:border-red-500">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-red-600 text-white"><Icon className="h-6 w-6" /></div>
                  <p className="mt-8 text-xs font-black text-red-500">0{index + 1}</p><h3 className="mt-2 text-xl font-black">{title}</h3><p className="mt-3 text-sm leading-6 text-zinc-400">{description}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ProductGallery />

      <section id="huong-dan" className="brake-atmosphere scroll-mt-20 bg-black py-20 text-white sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 lg:grid-cols-2 lg:px-8">
          <div className="rounded-3xl border border-white/15 bg-white/5 p-7 sm:p-10">
            <div className="flex items-center gap-3 text-red-300"><Wrench className="h-6 w-6" /><p className="text-sm font-black uppercase tracking-[0.22em]">Hướng dẫn & khuyến nghị</p></div>
            <div className="mt-8 space-y-5">{instructions.map((item, index) => <div key={item} data-reveal="step" className="flex gap-4"><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-red-600 text-sm font-black">{index + 1}</span><p className="pt-1 leading-7 text-red-50/80">{item}</p></div>)}</div>
          </div>
          <div data-reveal="frame" className="flex flex-col justify-between rounded-3xl bg-white p-7 text-slate-950 sm:p-10">
            <div><p className="text-sm font-black uppercase tracking-[0.22em] text-red-600">Thông tin sản phẩm</p>
              <dl className="mt-7 divide-y divide-slate-200">
                <div className="flex justify-between gap-4 py-4"><dt className="text-slate-500">Tên sản phẩm</dt><dd className="text-right font-black">Bố thắng cơ cao cấp</dd></div>
                <div className="flex justify-between gap-4 py-4"><dt className="text-slate-500">Mã sản phẩm</dt><dd className="font-black">BT-DW01</dd></div>
                <div className="flex justify-between gap-4 py-4"><dt className="text-slate-500">Dòng xe</dt><dd className="font-black">Dream / Wave</dd></div>
                <div className="flex justify-between gap-4 py-4"><dt className="text-slate-500">Công nghệ</dt><dd className="font-black">Thailand</dd></div>
              </dl>
            </div>
            <div className="mt-8 rounded-2xl border border-red-200 bg-red-50 p-5 text-red-800"><div className="flex gap-3"><AlertTriangle className="mt-0.5 h-6 w-6 shrink-0" /><div><p className="font-black">Lưu ý sử dụng</p><p className="mt-1 text-sm leading-6">Sản phẩm chỉ dùng cho xe máy. Không sử dụng cho mục đích khác.</p></div></div></div>
          </div>
        </div>
      </section>

      <LandingConversion />

      <section id="lien-he" className="brake-atmosphere scroll-mt-20 border-t border-red-900/50 bg-gradient-to-b from-zinc-950 to-black py-20 text-white sm:py-24">
        <div className="mx-auto max-w-5xl px-5 text-center">
          <p className="text-sm font-black uppercase tracking-[0.25em] text-red-600">Nhà phân phối Phúc Long</p>
          <h2 data-reveal="rise" className="mt-4 text-4xl font-black sm:text-6xl">Sẵn sàng nâng cấp trải nghiệm phanh?</h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-zinc-400">Liên hệ Phúc Long để nhận tư vấn sản phẩm, chính sách phân phối và hỗ trợ kỹ thuật.</p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <a data-track-event="call_click" data-track-placement="contact" href="tel:0939449861" className="inline-flex items-center justify-center gap-2 rounded-xl bg-red-600 px-7 py-4 font-black text-white hover:bg-red-700"><Phone className="h-5 w-5" />0939 449 861</a>
            <a href="https://maps.google.com/?q=B1%2F19+L%C3%AA+H%E1%BB%93ng+Phong+B%C3%ACnh+Th%E1%BB%A7y+C%E1%BA%A7n+Th%C6%A1" className="inline-flex items-center justify-center gap-2 rounded-xl border border-zinc-700 bg-zinc-900 px-7 py-4 font-black text-white hover:border-red-500"><MapPin className="h-5 w-5" />Xem địa chỉ</a>
          </div>
        </div>
      </section>
      <footer className="bg-black px-5 py-8 text-center text-sm text-red-100/65">© 2026 Phúc Long · B1/19 Lê Hồng Phong, P. Bình Thủy, TP. Cần Thơ</footer>
    </ScrollScenes>
  );
}
