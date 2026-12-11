import React from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Film,
  HelpCircle,
  PhoneCall,
  Scale,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import { SceneIllustration } from '../components/SceneIllustration';
import { useSiteData } from '../context/DataContext';
import type { PageId } from '../types';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const { data } = useSiteData();

  const totalQuestions = data.quizSets.reduce((sum, set) => sum + set.questions.length, 0);
  const activeLaws = data.legalDocs.filter((d) => d.status !== 'Hết hiệu lực').length;

  const categories = [
    {
      id: 'legal' as PageId,
      badge: `${data.legalDocs.length} văn bản chính thống`,
      title: '1. Văn bản pháp luật về phòng, chống ma túy',
      description:
        'Tra cứu Luật Phòng, chống ma túy, Nghị quyết 173/2024/QH15, Nghị định, Thông tư và Quyết định từ nguồn chính thống với tình trạng hiệu lực cập nhật.',
      icon: Scale,
      preset: 'police-community' as const,
      mood: 'bright' as const,
      accent: 'from-[#0B4F8C] to-[#1D6FD8]',
      buttonText: 'Tra cứu văn bản',
    },
    {
      id: 'comics' as PageId,
      badge: `${data.comics.length} truyện tranh minh họa`,
      title: '2. Truyện tranh tuyên truyền phòng, chống ma túy',
      description:
        '10 câu chuyện gần gũi dành cho học sinh và cộng đồng về ma túy trá hình, cạm bẫy từ bạn bè, kỹ năng từ chối và vòng tay gia đình.',
      icon: BookOpen,
      preset: 'school-gate-candy' as const,
      mood: 'warm' as const,
      accent: 'from-emerald-600 to-teal-500',
      buttonText: 'Đọc truyện tranh',
    },
    {
      id: 'videos' as PageId,
      badge: `${data.videos.length} chuyên đề hoạt hình`,
      title: '3. Phim hoạt hình tuyên truyền phòng, chống ma túy',
      description:
        'Kho video hoạt hình sinh động phân theo chủ đề, hỗ trợ nhúng YouTube và đính kèm tệp video trực tiếp từ hệ thống quản trị.',
      icon: Film,
      preset: 'vape-hidden-danger' as const,
      mood: 'bright' as const,
      accent: 'from-sky-600 to-blue-600',
      buttonText: 'Xem phim hoạt hình',
    },
    {
      id: 'quiz' as PageId,
      badge: `${data.quizSets.length} bộ đề • ${totalQuestions} câu hỏi`,
      title: '4. Câu hỏi tương tác – Trắc nghiệm kiến thức',
      description:
        'Hệ thống trắc nghiệm ABCD theo chủ đề và cấp độ khó, phản hồi đúng/sai ngay lập tức kèm lời giải thích chi tiết và chấm điểm tổng kết.',
      icon: HelpCircle,
      preset: 'safe-school' as const,
      mood: 'hopeful' as const,
      accent: 'from-teal-600 to-emerald-600',
      buttonText: 'Làm bài trắc nghiệm',
    },
  ];

  const handleGo = (page: PageId) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="space-y-16 pb-8">
      {/* HERO BANNER */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#083B6B] via-[#0F5AA3] to-[#0E9F6E] text-white">
        <div className="bg-civic-pattern absolute inset-0 opacity-70" />
        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-emerald-100 backdrop-blur-sm sm:text-sm">
                <Sparkles className="h-4 w-4 text-emerald-300" />
                Nền tảng Giáo dục & Tuyên truyền Cộng đồng
              </div>

              <h1 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
                Chung tay phòng, chống ma túy – Vì một cộng đồng khỏe mạnh, an toàn
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-blue-100 sm:text-lg">
                Trang bị kiến thức pháp luật chính thống, kỹ năng nhận diện ma túy trá hình và bản
                lĩnh nói <strong className="text-white">"KHÔNG"</strong> cho học sinh, thanh thiếu
                niên, gia đình và toàn xã hội thông qua học liệu trực quan, sinh động.
              </p>

              <div className="mt-8 flex flex-wrap gap-3.5">
                <button
                  type="button"
                  onClick={() => handleGo('quiz')}
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-400 px-6 py-3.5 text-sm font-extrabold text-slate-950 shadow-lg shadow-emerald-950/20 transition-all hover:-translate-y-0.5 hover:bg-emerald-300 cursor-pointer"
                >
                  <HelpCircle className="h-5 w-5" />
                  Thử sức Trắc nghiệm ngay
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleGo('comics')}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/15 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-sm transition-all hover:bg-white/25 cursor-pointer"
                >
                  <BookOpen className="h-5 w-5" />
                  Đọc 10 truyện tranh
                </button>
                <button
                  type="button"
                  onClick={() => handleGo('legal')}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-transparent px-5 py-3.5 text-sm font-semibold text-white transition-all hover:bg-white/10 cursor-pointer"
                >
                  <Scale className="h-5 w-5" />
                  Tra cứu pháp luật
                </button>
              </div>
            </div>

            {/* Hero Visual Card */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-white/20 bg-white/10 p-3 shadow-2xl backdrop-blur-md">
                <div className="overflow-hidden rounded-2xl bg-white">
                  <SceneIllustration
                    preset="say-no-courage"
                    mood="hopeful"
                    label="Bản lĩnh tuổi trẻ – Nói KHÔNG với ma túy"
                    className="aspect-[16/10] w-full"
                  />
                </div>
                <div className="mt-3 grid grid-cols-3 gap-2.5 text-center">
                  <div className="rounded-xl bg-white/15 px-2 py-2.5 backdrop-blur-sm">
                    <div className="text-xl font-extrabold text-white">{activeLaws}</div>
                    <div className="text-[11px] font-medium text-blue-100">Văn bản hiệu lực</div>
                  </div>
                  <div className="rounded-xl bg-white/15 px-2 py-2.5 backdrop-blur-sm">
                    <div className="text-xl font-extrabold text-emerald-300">
                      {data.comics.length}
                    </div>
                    <div className="text-[11px] font-medium text-blue-100">Truyện tranh</div>
                  </div>
                  <div className="rounded-xl bg-white/15 px-2 py-2.5 backdrop-blur-sm">
                    <div className="text-xl font-extrabold text-white">{totalQuestions}</div>
                    <div className="text-[11px] font-medium text-blue-100">Câu trắc nghiệm</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4 MAIN CATEGORIES */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0B4F8C]">
            <ShieldCheck className="h-4 w-4 text-emerald-600" />
            4 Chuyên mục trọng tâm
          </span>
          <h2 className="mt-3 text-2xl font-extrabold text-slate-900 sm:text-3xl">
            Khám phá kho học liệu phòng, chống ma túy trực quan
          </h2>
          <p className="mx-auto mt-2.5 max-w-2xl text-sm text-slate-600 sm:text-base">
            Hệ thống nội dung khoa học, chuẩn xác về pháp luật và gần gũi với học sinh, thanh thiếu
            niên, gia đình và nhà trường.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <div
                key={cat.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-blue-300 hover:shadow-xl"
              >
                <div className="relative">
                  <SceneIllustration
                    preset={cat.preset}
                    mood={cat.mood}
                    compact
                    className="aspect-[16/8.5] w-full"
                  />
                  <div className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-[#0B4F8C] shadow-sm backdrop-blur-sm">
                    <Icon className="h-3.5 w-3.5 text-emerald-600" />
                    {cat.badge}
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-lg font-extrabold text-slate-900 group-hover:text-[#0B4F8C] sm:text-xl">
                    {cat.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600">
                    {cat.description}
                  </p>
                  <div className="mt-5">
                    <button
                      type="button"
                      onClick={() => handleGo(cat.id)}
                      className={`inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r ${cat.accent} px-5 py-3 text-sm font-bold text-white shadow-sm transition-all hover:opacity-95 sm:w-auto cursor-pointer`}
                    >
                      {cat.buttonText}
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3 GOLDEN RULES OF SELF-PROTECTION */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-emerald-100 bg-gradient-to-br from-blue-50/80 via-white to-emerald-50/90 p-6 sm:p-10">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                Thông điệp ghi nhớ
              </span>
              <h2 className="mt-1 text-2xl font-extrabold text-slate-900">
                3 Nguyên tắc vàng bảo vệ bản thân trước ma túy
              </h2>
            </div>
            <p className="max-w-md text-sm text-slate-600">
              Áp dụng ngay trong học đường, nơi công cộng và trên không gian mạng để bảo vệ chính
              mình và người thân.
            </p>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            <div className="rounded-2xl border border-blue-100 bg-white p-6 shadow-sm">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-[#0B4F8C]">
                <ShieldAlert className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-slate-900">1. Chủ động nhận diện sớm</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Cảnh giác với thực phẩm, kẹo dẻo, "nước vui", thuốc lá điện tử, bóng cười không rõ
                nguồn gốc và các lời mời giao hàng "việc nhẹ lương cao".
              </p>
            </div>

            <div className="rounded-2xl border border-emerald-100 bg-white p-6 shadow-sm">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-slate-900">2. Bản lĩnh nói "KHÔNG"</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Không thử dù chỉ một lần. Từ chối ngắn gọn, kiên quyết trước sự rủ rê, thách đố của
                bạn xấu và rời ngay khỏi môi trường tiềm ẩn rủi ro.
              </p>
            </div>

            <div className="rounded-2xl border border-sky-100 bg-white p-6 shadow-sm">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sky-100 text-sky-700">
                <Users className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-slate-900">3. Kết nối người tin cậy</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Không im lặng khi gặp nguy cơ. Chia sẻ ngay với cha mẹ, thầy cô, phòng tư vấn học
                đường hoặc gọi Tổng đài 111 / Cảnh sát 113.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* HOTLINE CALLOUT */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 rounded-2xl bg-[#0B4F8C] p-6 text-white shadow-lg sm:p-8 lg:flex-row lg:items-center">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-500 text-white">
              <PhoneCall className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-lg font-extrabold sm:text-xl">
                Cần tư vấn khẩn cấp hoặc báo tin về ma túy?
              </h3>
              <p className="mt-1 text-sm text-blue-100">
                Mọi thông tin tố giác và yêu cầu hỗ trợ trẻ em, thanh thiếu niên đều được tiếp nhận
                kịp thời và bảo mật.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href="tel:111"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-extrabold text-white transition-colors hover:bg-emerald-400"
            >
              Gọi 111 (Bảo vệ Trẻ em)
            </a>
            <a
              href="tel:113"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-extrabold text-[#0B4F8C] transition-colors hover:bg-blue-50"
            >
              Gọi 113 (Cảnh sát)
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
