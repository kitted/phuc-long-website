import { ArrowRight, Maximize2 } from "lucide-react";
import { photo } from "../../../shop/model";

const cdn = "https://res.cloudinary.com/dkxb7klnn/image/upload/";
const stories = [
  {
    path: "v1796321126/zalo_fb_4_qmhvfc.png", label: "Bộ sản phẩm",
    title: "Bố đùm PlusEx, từ hộp đến tay thợ.",
    copy: "Đặt bộ bố thắng bên cạnh hộp, khách dễ hình dung món phụ tùng sắp thay cho xe mình. Đây là PlusEx BT-DW01, mẫu bố thắng cơ dành cho các phiên bản Dream và Wave dùng phanh đùm.",
    alt: "Hộp PlusEx đỏ đen đặt cạnh bộ bố thắng đùm nhìn chính diện",
  },
  {
    path: "v1796321126/zalo_fb_2_xciigi.png", label: "Nhận diện tại quầy",
    title: "Một sắc đỏ đen dễ nhận trên kệ.",
    copy: "Tên PlusEx ở đầu hộp, hình bố thắng ngay mặt trước. Giữa nhiều loại phụ tùng trên kệ, đó là hai dấu hiệu để người bán lấy đúng dòng bố thắng cơ mà khách đang hỏi.",
    alt: "Hộp bố thắng PlusEx nhìn nghiêng, thấy mặt trước và cạnh có mã QR",
  },
  {
    path: "v1796321126/zalo_fb_ltviqf.png", label: "Chọn theo dòng xe",
    title: "Đi Dream hay Wave? Bắt đầu từ mặt hộp.",
    copy: "Dòng chữ Dream / Wave nằm ngay cạnh hình bộ bố. Khi hỏi hàng, hãy cho Phúc Long biết thêm đời xe và bánh trước hay bánh sau cần thay để được đối chiếu đúng phiên bản.",
    alt: "Mặt trước hộp bố thắng cơ PlusEx có nhãn Dream / Wave",
  },
  {
    path: "v1796321126/zalo_fb_3_twbfss.png", label: "Thông tin mặt sau",
    title: "Lật mặt sau, xem kỹ trước khi chọn.",
    copy: "Mặt sau kết hợp hình minh họa và các mục thông tin ngắn. Ngay tại quầy, thợ và khách có thể cùng xem bao bì, đối chiếu hình phụ tùng và trao đổi trước khi mở hộp.",
    alt: "Mặt sau hộp PlusEx với các ô thông tin và hình minh họa",
  },
  {
    path: "v1796321126/zalo_fb_1_rusplv.png", label: "Mã đặt hàng",
    title: "Lần nhập sau, chỉ cần nhớ BT-DW01.",
    copy: "Mã sản phẩm nằm trên cạnh hộp, ngay phía trên mã vạch. Chụp lại mặt này rồi gửi kèm số bộ cần nhập để Phúc Long báo giá đúng mẫu cho cửa hàng.",
    alt: "Cạnh hộp PlusEx in mã sản phẩm BT-DW01 và mã vạch",
  },
  {
    path: "v1796347070/bodumplusex1_h1l1xl.png", label: "Góc nhìn nghiêng",
    title: "Thấy rõ phần bố, không chỉ thấy vỏ hộp.",
    copy: "Góc nghiêng cho thấy dải ma sát sẫm màu chạy theo đường cong của từng guốc phanh. Đây là phần áp vào mặt trong của đùm khi phanh hoạt động.",
    alt: "Hai guốc phanh PlusEx nhìn nghiêng, lộ dải ma sát dọc mép ngoài",
  },
  {
    path: "v1796347069/bodumplusex2_bubo6r.png", label: "Cấu tạo bộ bố",
    title: "Hai nửa vòng cung, một bộ phanh đùm.",
    copy: "Nhìn chính diện, hai guốc phanh tạo thành vòng tròn đặc trưng của bộ bố đùm. Nếu đang phân vân giữa bố đùm và bố đĩa, góc nhìn này giúp bạn phân biệt ngay hình dáng hai loại.",
    alt: "Hai guốc phanh PlusEx đặt đối diện tạo thành một vòng tròn",
  },
  {
    path: "v1796347068/bodumplusex3_ityhxs.png", label: "Đối chiếu mẫu thực tế",
    title: "Có mẫu cũ? Đặt cạnh để so.",
    copy: "Hai guốc đặt cùng chiều giúp thợ quan sát đường cong, phần gân và hình dạng hai đầu guốc. Gửi ảnh mẫu cũ cùng thông tin xe cho Phúc Long nếu bạn cần tư vấn trước khi đặt bộ mới.",
    alt: "Hai guốc phanh PlusEx xếp cùng chiều, thấy rõ mặt gân và hai đầu guốc",
  },
] as const;

export default function ProductGallery() {
  return <section id="hinh-anh" aria-labelledby="gallery-title" className="brake-atmosphere brake-gallery scroll-mt-20 border-t border-zinc-800 bg-zinc-950 py-16 text-white sm:py-24">
    <div className="mx-auto max-w-7xl px-5 lg:px-8">
      <header data-reveal="rise" className="mb-9 max-w-3xl">
        <p className="text-sm font-black uppercase tracking-[.24em] text-red-400">PlusEx / BT-DW01</p>
        <h2 id="gallery-title" className="mt-3 text-4xl font-black sm:text-6xl">Từ bao bì đến từng guốc phanh.</h2>
        <p className="mt-4 leading-7 text-zinc-300">Cuộn để khám phá bộ bố đùm qua 8 góc nhìn, hoặc chọn ảnh để đến thẳng phần bạn muốn xem.</p>
      </header>
      <nav aria-label="Chọn góc nhìn sản phẩm" className="mb-8 grid max-w-3xl grid-cols-4 gap-2 sm:grid-cols-8">
        {stories.map(({path, label}, i) => <a key={path} href={`#bt-dw01-anh-${i + 1}`} aria-label={`Ảnh ${i + 1}: ${label}`} className="flex min-h-[44px] items-center justify-center rounded-lg border border-zinc-700 bg-zinc-100 p-1 hover:border-red-500 focus-visible:outline-red-400">
          <img src={photo(cdn + path, 180)} alt="" width={96} height={64} loading="lazy" className="h-12 w-full object-contain"/>
        </a>)}
      </nav>
      {stories.map(({path, title, label, copy, alt}, i) => {
        const id = `bt-dw01-anh-${i + 1}`;
        return <article key={path} id={id} aria-labelledby={id + "-title"} className="brake-gallery-story grid scroll-mt-24 items-center gap-5 border-t border-zinc-800 py-8 sm:py-12 lg:grid-cols-2 lg:gap-16">
          <a data-reveal="frame" href={cdn + path} target="_blank" rel="noopener noreferrer" aria-label={`Xem ảnh gốc: ${label} (mở tab mới)`}
            className={`brake-photo-frame group relative block overflow-hidden rounded-2xl bg-gradient-to-b from-white to-zinc-200 focus-visible:outline-red-400 ${i % 2 ? "lg:order-2" : ""}`}>
            <img src={photo(cdn + path, 1080).replace("/image/upload/", "/image/upload/e_trim/")} alt={alt} loading="lazy" decoding="async" width={800} height={520} className="aspect-[4/3] h-auto w-full object-contain p-8 sm:aspect-[3/2] sm:p-10"/>
            <span className="absolute bottom-3 right-3 flex items-center gap-2 rounded-full bg-zinc-950 px-3 py-2 text-xs font-bold text-white group-hover:bg-red-700"><Maximize2 size={14}/> Xem ảnh gốc</span>
          </a>
          <div data-reveal="rise">
            <p className="flex items-center gap-3 text-xs font-black uppercase tracking-[.16em] text-red-400"><span className="border-r border-red-900 pr-3">{String(i + 1).padStart(2,"0")} / 08</span>{label}</p>
            <h3 id={id + "-title"} className="mt-3 text-3xl font-black leading-tight sm:text-4xl">{title}</h3>
            <p className="mt-4 max-w-xl leading-7 text-zinc-300">{copy}</p>
            {i === stories.length - 1 && <a href="#goi-test" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-red-600 px-5 py-3 font-bold text-white hover:bg-red-500">Nhận tư vấn cho tiệm <ArrowRight size={18}/></a>}
          </div>
        </article>;
      })}
    </div>
  </section>;
}
