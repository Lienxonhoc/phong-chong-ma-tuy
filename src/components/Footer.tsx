import React from 'react';
import { PhoneCall, ShieldCheck, ExternalLink } from 'lucide-react';
import type { PageId } from '../types';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const go = (page: PageId) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="mt-16 border-t border-blue-100 bg-[#072B4F] text-slate-200">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500 text-white">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <div>
                <div className="text-lg font-extrabold text-white">
                  VÌ CỘNG ĐỒNG KHÔNG MA TÚY
                </div>
                <div className="text-xs text-emerald-300">
                  Chung tay phòng, chống ma túy – Vì một cộng đồng khỏe mạnh, an toàn
                </div>
              </div>
            </div>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-300">
              Nền tảng giáo dục, tuyên truyền trực tuyến giúp học sinh, thanh thiếu niên, gia đình
              và cộng đồng tiếp cận văn bản pháp luật chính thống, nhận diện nguy cơ ma túy trá
              hình và rèn luyện kỹ năng tự bảo vệ thông qua truyện tranh, phim hoạt hình và câu hỏi
              trắc nghiệm tương tác.
            </p>
            <div className="mt-5 flex flex-wrap gap-3 text-xs">
              <a
                href="https://vanban.chinhphu.vn"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 font-medium text-white hover:bg-white/20"
              >
                Cổng TTĐT Chính phủ <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <a
                href="https://vbpl.vn"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 font-medium text-white hover:bg-white/20"
              >
                CSDL Quốc gia về VBPL <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-emerald-300">
              Chuyên mục chính
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => go('legal')}
                  className="text-left hover:text-white cursor-pointer"
                >
                  1. Văn bản pháp luật phòng, chống ma túy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go('comics')}
                  className="text-left hover:text-white cursor-pointer"
                >
                  2. 10 Truyện tranh tuyên truyền
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go('videos')}
                  className="text-left hover:text-white cursor-pointer"
                >
                  3. Phim hoạt hình giáo dục
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go('quiz')}
                  className="text-left hover:text-white cursor-pointer"
                >
                  4. Trắc nghiệm kiến thức ABCD
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go('admin')}
                  className="text-left text-emerald-300 hover:text-emerald-200 cursor-pointer"
                >
                  → Trang Quản trị nội dung
                </button>
              </li>
            </ul>
          </div>

          {/* Hotlines */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-emerald-300">
              Đường dây nóng hỗ trợ
            </h3>
            <div className="mt-4 space-y-3 text-sm">
              <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                <div className="flex items-center gap-2 font-bold text-white">
                  <PhoneCall className="h-4 w-4 text-emerald-400" />
                  Tổng đài 111
                </div>
                <div className="mt-1 text-xs text-slate-300">
                  Tổng đài Quốc gia Bảo vệ Trẻ em (Miễn phí, 24/7)
                </div>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                <div className="flex items-center gap-2 font-bold text-white">
                  <PhoneCall className="h-4 w-4 text-sky-400" />
                  Cảnh sát 113 • Cấp cứu 115
                </div>
                <div className="mt-1 text-xs text-slate-300">
                  Tố giác tội phạm ma túy & cấp cứu ngộ độc khẩn cấp
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-center text-xs text-slate-400">
          © 2026 Cổng Giáo dục, Tuyên truyền Phòng, Chống Ma Túy. Dữ liệu pháp luật trích dẫn từ
          nguồn chính thống của cơ quan nhà nước (Cổng TTĐT Chính phủ & CSDL Quốc gia về VBPL).
        </div>
      </div>
    </footer>
  );
};
