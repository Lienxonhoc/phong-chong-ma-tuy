import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  HeartHandshake,
  LayoutGrid,
  Maximize2,
  MessageCircle,
  Search,
  Sparkles,
  Users,
} from 'lucide-react';
import { SceneIllustration } from '../components/SceneIllustration';
import { useSiteData } from '../context/DataContext';
import type { Comic, ComicPanel, ComicTopic } from '../types';

const COMIC_TOPICS: ('Tất cả' | ComicTopic)[] = [
  'Tất cả',
  'Ma túy trá hình',
  'Cạm bẫy từ bạn bè',
  'Nhận diện & từ chối',
  'Tác hại của ma túy',
  'Gia đình & Nhà trường',
  'Tìm kiếm sự trợ giúp',
];

const DialogueBubbles: React.FC<{ panel: ComicPanel }> = ({ panel }) => (
  <div className="space-y-3">
    {panel.dialogues.map((d, idx) => {
      const alignClass =
        d.position === 'right'
          ? 'ml-auto bg-blue-600 text-white rounded-2xl rounded-br-sm'
          : d.position === 'center'
          ? 'mx-auto bg-emerald-600 text-white rounded-2xl'
          : 'mr-auto bg-white text-slate-800 border border-slate-200 rounded-2xl rounded-bl-sm';

      const toneRing =
        d.tone === 'warning'
          ? 'ring-2 ring-amber-400'
          : d.tone === 'shout'
          ? 'ring-2 ring-emerald-300 font-bold'
          : d.tone === 'thought'
          ? 'border-dashed italic'
          : '';

      return (
        <div key={idx} className={`max-w-[92%] px-4 py-3 shadow-sm ${alignClass} ${toneRing}`}>
          <div
            className={`mb-1 flex items-center gap-1.5 text-xs font-extrabold ${
              d.position === 'left' ? 'text-[#0B4F8C]' : 'text-blue-100'
            }`}
          >
            <MessageCircle className="h-3.5 w-3.5" />
            {d.speaker}
            {d.tone === 'thought' && <span className="font-normal opacity-80">(suy nghĩ)</span>}
          </div>
          <p className="text-sm leading-relaxed sm:text-[15px]">{d.text}</p>
        </div>
      );
    })}
  </div>
);

export const ComicsPage: React.FC = () => {
  const { data } = useSiteData();
  const [selectedTopic, setSelectedTopic] = useState<'Tất cả' | ComicTopic>('Tất cả');
  const [searchTerm, setSearchTerm] = useState('');
  const [activeComicId, setActiveComicId] = useState<string | null>(null);
  const [panelIndex, setPanelIndex] = useState(0);
  const [viewMode, setViewMode] = useState<'single' | 'all'>('single');

  const activeComic: Comic | null = useMemo(
    () => data.comics.find((c) => c.id === activeComicId) || null,
    [data.comics, activeComicId]
  );

  const filteredComics = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return data.comics.filter((c) => {
      if (selectedTopic !== 'Tất cả' && c.topic !== selectedTopic) return false;
      if (!q) return true;
      return (
        c.title.toLowerCase().includes(q) ||
        c.subtitle.toLowerCase().includes(q) ||
        c.summary.toLowerCase().includes(q) ||
        c.topic.toLowerCase().includes(q)
      );
    });
  }, [data.comics, selectedTopic, searchTerm]);

  const openComic = (comicId: string) => {
    setActiveComicId(comicId);
    setPanelIndex(0);
    setViewMode('single');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Keyboard navigation in comic reader
  useEffect(() => {
    if (!activeComic || viewMode !== 'single') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        setPanelIndex((prev) => Math.min(prev + 1, activeComic.panels.length - 1));
      } else if (e.key === 'ArrowLeft') {
        setPanelIndex((prev) => Math.max(prev - 1, 0));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeComic, viewMode]);

  // READER VIEW
  if (activeComic) {
    const panels = activeComic.panels;
    const currentPanel = panels[panelIndex] || panels[0];
    const isLastPanel = panelIndex === panels.length - 1;
    const currentIdxInList = data.comics.findIndex((c) => c.id === activeComic.id);
    const nextComic =
      currentIdxInList >= 0 && currentIdxInList < data.comics.length - 1
        ? data.comics[currentIdxInList + 1]
        : null;

    return (
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Reader Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <button
            type="button"
            onClick={() => setActiveComicId(null)}
            className="inline-flex items-center gap-2 rounded-xl bg-slate-100 px-4 py-2 text-sm font-bold text-slate-700 transition-colors hover:bg-blue-50 hover:text-[#0B4F8C] cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            Quay lại danh sách truyện
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setViewMode('single')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-bold cursor-pointer ${
                viewMode === 'single'
                  ? 'bg-[#0B4F8C] text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              <Maximize2 className="h-3.5 w-3.5" />
              Đọc từng trang
            </button>
            <button
              type="button"
              onClick={() => setViewMode('all')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-bold cursor-pointer ${
                viewMode === 'all'
                  ? 'bg-[#0B4F8C] text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              Xem tất cả ({panels.length} khung)
            </button>
          </div>
        </div>

        {/* Comic Title Header */}
        <div className="mt-6 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3.5 py-1 text-xs font-bold text-emerald-800">
            <BookOpen className="h-3.5 w-3.5" />
            {activeComic.topic} • {activeComic.targetAge}
          </span>
          <h1 className="mt-2.5 text-2xl font-extrabold text-slate-900 sm:text-3xl">
            {activeComic.title}
          </h1>
          <p className="mt-1 text-sm text-slate-600">{activeComic.subtitle}</p>
        </div>

        {/* SINGLE PAGE MODE */}
        {viewMode === 'single' && currentPanel && (
          <div className="mt-6 space-y-6">
            {/* Progress indicator */}
            <div className="flex items-center justify-between text-xs font-bold text-slate-500">
              <span>
                Khung tranh {panelIndex + 1} / {panels.length}
              </span>
              <span className="hidden sm:inline">Mẹo: Dùng phím ← / → để chuyển trang nhanh</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#0B4F8C] to-emerald-500 transition-all duration-300"
                style={{ width: `${((panelIndex + 1) / panels.length) * 100}%` }}
              />
            </div>

            {/* Comic Panel Card */}
            <div className="comic-panel-shadow overflow-hidden rounded-3xl bg-white">
              {/* Narration Banner */}
              <div className="border-b border-amber-200 bg-amber-50 px-5 py-3.5 text-sm font-medium text-amber-950 sm:text-base">
                <span className="mr-2 inline-block rounded-md bg-amber-500 px-2 py-0.5 text-xs font-extrabold text-white">
                  Trang {currentPanel.panelNumber}
                </span>
                {currentPanel.narration}
              </div>

              {/* Illustration + Dialogue Split */}
              <div className="grid items-stretch lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <SceneIllustration
                    preset={currentPanel.scenePreset}
                    mood={currentPanel.sceneMood}
                    label={currentPanel.visualLabel}
                    customImageUrl={currentPanel.customImageUrl}
                    className="aspect-[16/10] h-full w-full"
                  />
                </div>
                <div className="flex flex-col justify-center bg-slate-50/90 p-5 sm:p-6 lg:col-span-5">
                  <div className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-400">
                    Lời thoại nhân vật
                  </div>
                  <DialogueBubbles panel={currentPanel} />
                </div>
              </div>
            </div>

            {/* Page Controls */}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <button
                type="button"
                disabled={panelIndex === 0}
                onClick={() => setPanelIndex((p) => Math.max(0, p - 1))}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-800 shadow-sm transition-all hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
                Trang trước
              </button>

              {/* Page number pills */}
              <div className="flex flex-wrap items-center justify-center gap-1.5">
                {panels.map((p, idx) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setPanelIndex(idx)}
                    className={`h-9 w-9 rounded-lg text-xs font-extrabold transition-all cursor-pointer ${
                      idx === panelIndex
                        ? 'bg-[#0B4F8C] text-white shadow-sm'
                        : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-blue-50'
                    }`}
                  >
                    {idx + 1}
                  </button>
                ))}
              </div>

              <button
                type="button"
                disabled={isLastPanel}
                onClick={() => setPanelIndex((p) => Math.min(panels.length - 1, p + 1))}
                className="inline-flex items-center gap-2 rounded-xl bg-[#0B4F8C] px-5 py-3 text-sm font-bold text-white shadow-sm transition-all hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
              >
                Trang tiếp theo
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        )}

        {/* ALL PANELS STRIP MODE */}
        {viewMode === 'all' && (
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {panels.map((panel) => (
              <div
                key={panel.id}
                className="comic-panel-shadow flex flex-col overflow-hidden rounded-2xl bg-white"
              >
                <div className="border-b border-amber-200 bg-amber-50 px-4 py-2.5 text-xs font-semibold text-amber-950">
                  <span className="mr-2 rounded bg-amber-500 px-1.5 py-0.5 font-extrabold text-white">
                    #{panel.panelNumber}
                  </span>
                  {panel.narration}
                </div>
                <SceneIllustration
                  preset={panel.scenePreset}
                  mood={panel.sceneMood}
                  label={panel.visualLabel}
                  customImageUrl={panel.customImageUrl}
                  className="aspect-[16/9] w-full"
                />
                <div className="flex-1 bg-slate-50 p-4">
                  <DialogueBubbles panel={panel} />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* END-OF-COMIC MESSAGE CARD (shown on last panel or in all mode) */}
        {(isLastPanel || viewMode === 'all') && (
          <div className="mt-8 overflow-hidden rounded-3xl border-2 border-emerald-200 bg-gradient-to-br from-emerald-50 via-white to-blue-50 p-6 shadow-md sm:p-8">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-600 text-white">
                <Sparkles className="h-6 w-6" />
              </div>
              <div>
                <div className="text-xs font-extrabold uppercase tracking-wider text-emerald-700">
                  Thông điệp cuối truyện
                </div>
                <h2 className="mt-1 text-lg font-extrabold text-slate-900 sm:text-xl">
                  {activeComic.message}
                </h2>
                <div className="mt-3 rounded-xl border border-blue-100 bg-white/90 p-3.5 text-sm text-slate-700">
                  <strong className="text-[#0B4F8C]">Gợi ý hành động: </strong>
                  {activeComic.actionTip}
                </div>
                <div className="mt-5 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => setActiveComicId(null)}
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    Về danh sách 10 truyện
                  </button>
                  {nextComic && (
                    <button
                      type="button"
                      onClick={() => openComic(nextComic.id)}
                      className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-emerald-700 cursor-pointer"
                    >
                      Đọc truyện tiếp: {nextComic.title}
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // GALLERY LIST VIEW
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-emerald-700 via-teal-600 to-[#0B4F8C] p-6 text-white shadow-lg sm:p-10">
        <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-emerald-100">
          <BookOpen className="h-4 w-4" />
          Chuyên mục 2 • {data.comics.length} Truyện tranh giáo dục
        </div>
        <h1 className="mt-3 text-2xl font-extrabold sm:text-3xl">
          Truyện tranh tuyên truyền phòng, chống ma túy
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-emerald-50 sm:text-base">
          Bộ 10 câu chuyện sinh động, gần gũi với học sinh, thanh thiếu niên và gia đình, giúp nhận
          diện ma túy trá hình, vượt qua cạm bẫy từ bạn bè và biết cách tìm kiếm sự trợ giúp đúng
          lúc.
        </p>
      </div>

      {/* Filter & Search */}
      <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="relative max-w-md">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Tìm kiếm truyện tranh theo tiêu đề hoặc tình huống..."
            className="w-full rounded-xl border border-slate-300 bg-slate-50 py-2.5 pl-11 pr-4 text-sm text-slate-900 focus:border-emerald-600 focus:bg-white focus:outline-none"
          />
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {COMIC_TOPICS.map((topic) => (
            <button
              key={topic}
              type="button"
              onClick={() => setSelectedTopic(topic)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                selectedTopic === topic
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-700 hover:bg-emerald-50 hover:text-emerald-800'
              }`}
            >
              {topic}
            </button>
          ))}
        </div>
      </div>

      {/* Comics Grid */}
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredComics.map((comic, index) => (
          <article
            key={comic.id}
            className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-emerald-300 hover:shadow-xl"
          >
            <div className="relative">
              <SceneIllustration
                preset={comic.coverPreset}
                mood="bright"
                customImageUrl={comic.customCoverUrl}
                compact
                className="aspect-[16/10] w-full"
              />
              <div className="absolute left-3 top-3 rounded-full bg-[#0B4F8C]/90 px-3 py-1 text-xs font-extrabold text-white backdrop-blur-sm">
                Truyện #{index + 1}
              </div>
              <div className="absolute right-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-xs font-bold text-emerald-700 shadow-sm">
                {comic.panels.length} khung tranh
              </div>
            </div>

            <div className="flex flex-1 flex-col p-5">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="rounded-md bg-emerald-50 px-2.5 py-0.5 font-bold text-emerald-700">
                  {comic.topic}
                </span>
                <span className="inline-flex items-center gap-1 text-slate-500">
                  <Users className="h-3.5 w-3.5" />
                  {comic.targetAge}
                </span>
              </div>

              <h2 className="mt-3 text-lg font-extrabold text-slate-900 group-hover:text-[#0B4F8C]">
                {comic.title}
              </h2>
              <p className="mt-1.5 flex-1 text-sm leading-relaxed text-slate-600">
                {comic.summary}
              </p>

              <div className="mt-4 rounded-xl bg-blue-50/70 p-3 text-xs text-slate-700">
                <span className="inline-flex items-center gap-1 font-bold text-[#0B4F8C]">
                  <HeartHandshake className="h-3.5 w-3.5 text-emerald-600" />
                  Thông điệp:
                </span>{' '}
                {comic.message.slice(0, 95)}...
              </div>

              <button
                type="button"
                onClick={() => openComic(comic.id)}
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0B4F8C] px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-blue-800 cursor-pointer"
              >
                <BookOpen className="h-4 w-4" />
                Đọc truyện ngay
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};
