import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Film,
  Link2,
  Maximize,
  Pause,
  Play,
  Search,
  Sparkles,
  Upload,
  Users,
  Volume2,
  VolumeX,
  X,
  PlaySquare,
  AlertCircle,
} from 'lucide-react';
import { SceneIllustration } from '../components/SceneIllustration';
import { useSiteData } from '../context/DataContext';
import type { AnimationVideo, VideoTopic } from '../types';
import {
  extractYouTubeId,
  generateDemoAnimationWebm,
  getMediaBlob,
  saveMediaBlob,
} from '../utils/videoStorage';

const VIDEO_TOPICS: ('Tất cả' | VideoTopic)[] = [
  'Tất cả',
  'Nhận diện ma túy trá hình',
  'Kỹ năng từ chối',
  'Tác hại của ma túy',
  'Pháp luật & Trách nhiệm',
  'Gia đình & Nhà trường',
  'Hỗ trợ & Tái hòa nhập',
];

export const VideosPage: React.FC = () => {
  const { data, updateVideo } = useSiteData();
  const [selectedTopic, setSelectedTopic] = useState<'Tất cả' | VideoTopic>('Tất cả');
  const [searchTerm, setSearchTerm] = useState('');
  const [activeVideoId, setActiveVideoId] = useState<string>(data.videos[0]?.id || '');
  const [blobUrl, setBlobUrl] = useState<string | null>(null);

  // HTML5 Video Player state
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const playerWrapperRef = useRef<HTMLDivElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  // Quick Attach Modal state
  const [attachModalVideo, setAttachModalVideo] = useState<AnimationVideo | null>(null);
  const [attachMode, setAttachMode] = useState<'youtube' | 'upload'>('youtube');
  const [youtubeInput, setYoutubeInput] = useState('');
  const [attachError, setAttachError] = useState('');
  const [isGeneratingDemo, setIsGeneratingDemo] = useState(false);

  const filteredVideos = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return data.videos.filter((v) => {
      if (selectedTopic !== 'Tất cả' && v.topic !== selectedTopic) return false;
      if (!q) return true;
      return (
        v.title.toLowerCase().includes(q) ||
        v.description.toLowerCase().includes(q) ||
        v.topic.toLowerCase().includes(q)
      );
    });
  }, [data.videos, selectedTopic, searchTerm]);

  const activeVideo = useMemo(() => {
    return (
      data.videos.find((v) => v.id === activeVideoId) ||
      filteredVideos[0] ||
      data.videos[0] ||
      null
    );
  }, [data.videos, filteredVideos, activeVideoId]);

  // Load uploaded blob from IndexedDB when activeVideo changes
  useEffect(() => {
    let revokedUrl: string | null = null;
    setIsPlaying(false);
    setBlobUrl(null);

    if (activeVideo?.sourceType === 'upload' && activeVideo.uploadedBlobKey) {
      getMediaBlob(activeVideo.uploadedBlobKey)
        .then((blob) => {
          if (blob) {
            const url = URL.createObjectURL(blob);
            revokedUrl = url;
            setBlobUrl(url);
          }
        })
        .catch(() => setBlobUrl(null));
    }

    return () => {
      if (revokedUrl) URL.revokeObjectURL(revokedUrl);
    };
  }, [activeVideo?.id, activeVideo?.sourceType, activeVideo?.uploadedBlobKey]);

  const youtubeId = activeVideo?.sourceType === 'youtube' ? extractYouTubeId(activeVideo.youtubeUrl) : null;
  const playableHtml5Src =
    activeVideo?.sourceType === 'upload'
      ? blobUrl
      : activeVideo?.sourceType === 'url'
      ? activeVideo.directVideoUrl || null
      : null;

  const togglePlay = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      el.play().catch(() => {});
    } else {
      el.pause();
    }
  };

  const toggleMute = () => {
    const el = videoRef.current;
    if (!el) return;
    el.muted = !el.muted;
    setIsMuted(el.muted);
  };

  const handleFullscreen = () => {
    const target = videoRef.current || playerWrapperRef.current;
    if (!target) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else if (target.requestFullscreen) {
      target.requestFullscreen().catch(() => {});
    }
  };

  const openAttachModal = (video: AnimationVideo) => {
    setAttachModalVideo(video);
    setYoutubeInput(video.youtubeUrl || '');
    setAttachMode(video.sourceType === 'upload' ? 'upload' : 'youtube');
    setAttachError('');
  };

  const handleSaveYouTube = () => {
    if (!attachModalVideo) return;
    const ytId = extractYouTubeId(youtubeInput);
    if (!ytId) {
      setAttachError('Đường dẫn YouTube chưa đúng định dạng (vd: https://www.youtube.com/watch?v=... hoặc https://youtu.be/...).');
      return;
    }
    updateVideo({
      ...attachModalVideo,
      sourceType: 'youtube',
      youtubeUrl: youtubeInput.trim(),
      updatedAt: new Date().toLocaleDateString('vi-VN'),
    });
    setActiveVideoId(attachModalVideo.id);
    setAttachModalVideo(null);
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!attachModalVideo) return;
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('video/')) {
      setAttachError('Vui lòng chọn tệp video hợp lệ (MP4, WebM, OGG).');
      return;
    }
    try {
      const key = `video-${attachModalVideo.id}-${Date.now()}`;
      await saveMediaBlob(key, file);
      updateVideo({
        ...attachModalVideo,
        sourceType: 'upload',
        uploadedBlobKey: key,
        uploadedFileName: file.name,
        updatedAt: new Date().toLocaleDateString('vi-VN'),
      });
      setActiveVideoId(attachModalVideo.id);
      setAttachModalVideo(null);
    } catch {
      setAttachError('Không thể lưu tệp video trên trình duyệt.');
    }
  };

  const handleGenerateTestWebm = async () => {
    if (!attachModalVideo) return;
    setIsGeneratingDemo(true);
    setAttachError('');
    try {
      const blob = await generateDemoAnimationWebm(
        attachModalVideo.title,
        attachModalVideo.topic
      );
      const key = `video-demo-${attachModalVideo.id}-${Date.now()}`;
      await saveMediaBlob(key, blob);
      updateVideo({
        ...attachModalVideo,
        sourceType: 'upload',
        uploadedBlobKey: key,
        uploadedFileName: 'minh-hoa-tuyen-truyen.webm',
        duration: '00:06',
        updatedAt: new Date().toLocaleDateString('vi-VN'),
      });
      setActiveVideoId(attachModalVideo.id);
      setAttachModalVideo(null);
    } catch {
      setAttachError('Trình duyệt không hỗ trợ tạo video WebM minh họa. Hãy tải lên file MP4/WebM hoặc dán link YouTube.');
    } finally {
      setIsGeneratingDemo(false);
    }
  };

  const selectVideo = (video: AnimationVideo) => {
    setActiveVideoId(video.id);
    window.scrollTo({ top: 140, behavior: 'smooth' });
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-[#0B4F8C] via-sky-700 to-emerald-600 p-6 text-white shadow-lg sm:p-10">
        <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-sky-100">
          <Film className="h-4 w-4" />
          Chuyên mục 3 • Kho Video Hoạt Hình Tuyên Truyền
        </div>
        <h1 className="mt-3 text-2xl font-extrabold sm:text-3xl">
          Phim hoạt hình tuyên truyền phòng, chống ma túy
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-blue-100 sm:text-base">
          Hệ thống lưu trữ và phát các tập phim hoạt hình giáo dục theo chủ đề. Hỗ trợ nhúng trực
          tiếp từ YouTube hoặc tải lên tệp video đã sản xuất (MP4/WebM) để phát ngay với chế độ
          toàn màn hình.
        </p>
      </div>

      {/* FEATURED VIDEO PLAYER STAGE */}
      {activeVideo && (
        <section className="mt-8 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-md">
          <div className="grid lg:grid-cols-12">
            {/* Player Area */}
            <div ref={playerWrapperRef} className="relative bg-slate-950 lg:col-span-8">
              {youtubeId ? (
                <div className="aspect-video w-full">
                  <iframe
                    src={`https://www.youtube.com/embed/${youtubeId}?rel=0`}
                    title={activeVideo.title}
                    className="h-full w-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                    allowFullScreen
                  />
                </div>
              ) : playableHtml5Src ? (
                <div className="relative aspect-video w-full bg-black">
                  <video
                    ref={videoRef}
                    src={playableHtml5Src}
                    controls
                    playsInline
                    onPlay={() => setIsPlaying(true)}
                    onPause={() => setIsPlaying(false)}
                    className="h-full w-full object-contain"
                  />
                  {/* Quick custom toolbar above video */}
                  <div className="absolute right-3 top-3 flex items-center gap-2 rounded-full bg-slate-900/80 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-sm">
                    <button
                      type="button"
                      onClick={togglePlay}
                      className="inline-flex items-center gap-1 hover:text-emerald-300 cursor-pointer"
                    >
                      {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                      {isPlaying ? 'Tạm dừng' : 'Phát'}
                    </button>
                    <span className="opacity-30">|</span>
                    <button
                      type="button"
                      onClick={toggleMute}
                      className="inline-flex items-center gap-1 hover:text-emerald-300 cursor-pointer"
                      aria-label="Bật hoặc tắt tiếng"
                    >
                      {isMuted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
                    </button>
                    <span className="opacity-30">|</span>
                    <button
                      type="button"
                      onClick={handleFullscreen}
                      className="inline-flex items-center gap-1 hover:text-emerald-300 cursor-pointer"
                    >
                      <Maximize className="h-3.5 w-3.5" />
                      Toàn màn hình
                    </button>
                  </div>
                </div>
              ) : (
                /* HONEST PLACEHOLDER SLOT AWAITING ADMIN VIDEO */
                <div className="relative aspect-video w-full overflow-hidden">
                  <SceneIllustration
                    preset={activeVideo.thumbnailPreset}
                    mood="bright"
                    customImageUrl={activeVideo.customThumbnailUrl}
                    compact
                    className="h-full w-full opacity-40"
                  />
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950/65 p-6 text-center text-white backdrop-blur-[2px]">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/25 bg-white/10">
                      <Film className="h-8 w-8 text-emerald-300" />
                    </div>
                    <span className="mt-4 rounded-full bg-amber-500/20 px-3.5 py-1 text-xs font-bold text-amber-300 ring-1 ring-amber-400/40">
                      Vị trí chờ video hoạt hình – Chưa đính kèm nguồn phát
                    </span>
                    <h3 className="mt-3 max-w-lg text-lg font-extrabold sm:text-xl">
                      {activeVideo.title}
                    </h3>
                    <p className="mt-2 max-w-md text-xs leading-relaxed text-slate-300 sm:text-sm">
                      Video chính thức sẽ được quản trị viên đính kèm (nhúng link YouTube hoặc tải
                      lên tệp MP4/WebM đã sản xuất).
                    </p>
                    <div className="mt-5 flex flex-wrap justify-center gap-3">
                      <button
                        type="button"
                        onClick={() => openAttachModal(activeVideo)}
                        className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-bold text-white shadow-lg transition-colors hover:bg-emerald-400 cursor-pointer"
                      >
                        <Upload className="h-4 w-4" />
                        Đính kèm video ngay (Quản trị)
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Video Metadata Panel */}
            <div className="flex flex-col justify-between p-6 lg:col-span-4">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-md bg-blue-50 px-2.5 py-1 text-xs font-bold text-[#0B4F8C]">
                    {activeVideo.topic}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">
                    <Clock className="h-3.5 w-3.5" />
                    {activeVideo.duration}
                  </span>
                  {activeVideo.sourceType === 'placeholder' ? (
                    <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-bold text-amber-700 ring-1 ring-amber-200">
                      Chờ bổ sung video
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-bold text-emerald-700 ring-1 ring-emerald-200">
                      <CheckCircle2 className="h-3 w-3" />
                      Sẵn sàng phát
                    </span>
                  )}
                </div>

                <h2 className="mt-3 text-xl font-extrabold text-slate-900">{activeVideo.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {activeVideo.description}
                </p>

                <div className="mt-4 flex items-center gap-1.5 text-xs text-slate-500">
                  <Users className="h-4 w-4 text-emerald-600" />
                  Đối tượng: <strong className="text-slate-700">{activeVideo.targetAudience}</strong>
                </div>

                {activeVideo.keyLessons.length > 0 && (
                  <div className="mt-4 rounded-xl bg-emerald-50/70 p-3.5">
                    <div className="text-xs font-extrabold uppercase tracking-wide text-emerald-800">
                      Bài học trọng tâm
                    </div>
                    <ul className="mt-2 space-y-1.5 text-xs text-slate-700">
                      {activeVideo.keyLessons.map((lesson, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                          <span>{lesson}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div className="mt-5 flex flex-wrap gap-2 border-t border-slate-100 pt-4">
                <button
                  type="button"
                  onClick={() => openAttachModal(activeVideo)}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-blue-200 bg-blue-50 px-4 py-2.5 text-xs font-bold text-[#0B4F8C] hover:bg-blue-100 cursor-pointer"
                >
                  <Upload className="h-4 w-4" />
                  {activeVideo.sourceType === 'placeholder'
                    ? 'Đính kèm video'
                    : 'Thay đổi nguồn video'}
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* SEARCH & TOPIC FILTERS */}
      <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="relative max-w-md">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Tìm kiếm phim hoạt hình theo tiêu đề, chủ đề..."
            className="w-full rounded-xl border border-slate-300 bg-slate-50 py-2.5 pl-11 pr-4 text-sm text-slate-900 focus:border-[#0B4F8C] focus:bg-white focus:outline-none"
          />
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {VIDEO_TOPICS.map((topic) => (
            <button
              key={topic}
              type="button"
              onClick={() => setSelectedTopic(topic)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                selectedTopic === topic
                  ? 'bg-[#0B4F8C] text-white shadow-sm'
                  : 'bg-slate-100 text-slate-700 hover:bg-blue-50 hover:text-[#0B4F8C]'
              }`}
            >
              {topic}
            </button>
          ))}
        </div>
      </div>

      {/* PLAYLIST GRID */}
      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredVideos.map((video) => {
          const isCurrent = activeVideo?.id === video.id;
          const isReady = video.sourceType !== 'placeholder';
          return (
            <article
              key={video.id}
              className={`group flex flex-col overflow-hidden rounded-2xl border bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg ${
                isCurrent ? 'border-[#0B4F8C] ring-2 ring-blue-100' : 'border-slate-200'
              }`}
            >
              <button
                type="button"
                onClick={() => selectVideo(video)}
                className="relative block text-left cursor-pointer"
              >
                <SceneIllustration
                  preset={video.thumbnailPreset}
                  mood="bright"
                  customImageUrl={video.customThumbnailUrl}
                  compact
                  className="aspect-video w-full"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-slate-900/20 transition-colors group-hover:bg-slate-900/40">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/95 text-[#0B4F8C] shadow-lg transition-transform group-hover:scale-110">
                    <Play className="ml-0.5 h-5 w-5 fill-current" />
                  </div>
                </div>
                <span className="absolute bottom-2.5 right-2.5 rounded-md bg-slate-900/85 px-2 py-0.5 text-xs font-bold text-white">
                  {video.duration}
                </span>
                <span
                  className={`absolute left-2.5 top-2.5 rounded-full px-2.5 py-0.5 text-[11px] font-bold shadow-sm ${
                    isReady
                      ? 'bg-emerald-500 text-white'
                      : 'bg-amber-400 text-slate-950'
                  }`}
                >
                  {isReady
                    ? video.sourceType === 'youtube'
                      ? 'YouTube'
                      : 'Video đã tải lên'
                    : 'Vị trí chờ video'}
                </span>
              </button>

              <div className="flex flex-1 flex-col p-5">
                <div className="text-xs font-bold text-emerald-700">{video.topic}</div>
                <h3 className="mt-1.5 text-base font-extrabold text-slate-900 group-hover:text-[#0B4F8C]">
                  {video.title}
                </h3>
                <p className="mt-2 flex-1 text-xs leading-relaxed text-slate-600">
                  {video.description}
                </p>
                <div className="mt-4 flex gap-2">
                  <button
                    type="button"
                    onClick={() => selectVideo(video)}
                    className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold cursor-pointer ${
                      isCurrent
                        ? 'bg-emerald-600 text-white'
                        : 'bg-[#0B4F8C] text-white hover:bg-blue-800'
                    }`}
                  >
                    <Play className="h-3.5 w-3.5" />
                    {isCurrent ? 'Đang chọn' : 'Chọn xem'}
                  </button>
                  <button
                    type="button"
                    onClick={() => openAttachModal(video)}
                    className="rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                    title="Đính kèm video YouTube hoặc file MP4"
                  >
                    <Upload className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* ATTACH VIDEO MODAL */}
      {attachModalVideo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Đính kèm video hoạt hình"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm"
          onClick={() => setAttachModalVideo(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-lg font-extrabold text-slate-900">
                  Đính kèm video hoạt hình
                </h3>
                <p className="mt-0.5 text-xs text-slate-500">{attachModalVideo.title}</p>
              </div>
              <button
                type="button"
                onClick={() => setAttachModalVideo(null)}
                aria-label="Đóng cửa sổ đính kèm video"
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2 rounded-xl bg-slate-100 p-1">
              <button
                type="button"
                onClick={() => {
                  setAttachMode('youtube');
                  setAttachError('');
                }}
                className={`inline-flex items-center justify-center gap-2 rounded-lg py-2 text-xs font-bold cursor-pointer ${
                  attachMode === 'youtube' ? 'bg-white text-[#0B4F8C] shadow-sm' : 'text-slate-600'
                }`}
              >
                <PlaySquare className="h-4 w-4 text-red-600" />
                Nhúng từ YouTube
              </button>
              <button
                type="button"
                onClick={() => {
                  setAttachMode('upload');
                  setAttachError('');
                }}
                className={`inline-flex items-center justify-center gap-2 rounded-lg py-2 text-xs font-bold cursor-pointer ${
                  attachMode === 'upload' ? 'bg-white text-[#0B4F8C] shadow-sm' : 'text-slate-600'
                }`}
              >
                <Upload className="h-4 w-4 text-emerald-600" />
                Tải file video lên
              </button>
            </div>

            {attachMode === 'youtube' ? (
              <div className="mt-4 space-y-3">
                <label className="block text-xs font-bold text-slate-700">
                  Đường dẫn video YouTube
                </label>
                <div className="relative">
                  <Link2 className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type="url"
                    value={youtubeInput}
                    onChange={(e) => setYoutubeInput(e.target.value)}
                    placeholder="https://www.youtube.com/watch?v=..."
                    className="w-full rounded-xl border border-slate-300 py-2.5 pl-10 pr-3 text-sm focus:border-[#0B4F8C] focus:outline-none"
                  />
                </div>
                <button
                  type="button"
                  onClick={handleSaveYouTube}
                  className="w-full rounded-xl bg-[#0B4F8C] py-2.5 text-sm font-bold text-white hover:bg-blue-800 cursor-pointer"
                >
                  Lưu liên kết YouTube
                </button>
              </div>
            ) : (
              <div className="mt-4 space-y-4">
                <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-blue-200 bg-blue-50/40 p-6 text-center transition-colors hover:bg-blue-50">
                  <Upload className="h-8 w-8 text-[#0B4F8C]" />
                  <span className="mt-2 text-sm font-bold text-slate-800">
                    Chọn tệp video từ máy tính (MP4, WebM)
                  </span>
                  <span className="mt-1 text-xs text-slate-500">
                    Video được lưu cục bộ trên trình duyệt (IndexedDB) để phát lại ngay
                  </span>
                  <input
                    type="file"
                    accept="video/mp4,video/webm,video/ogg"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                </label>

                <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-4">
                  <div className="flex items-center gap-2 text-xs font-bold text-emerald-900">
                    <Sparkles className="h-4 w-4 text-emerald-600" />
                    Chưa có file MP4 sẵn để kiểm thử trình phát?
                  </div>
                  <p className="mt-1 text-xs text-slate-600">
                    Nhấn nút bên dưới để hệ thống tự tạo một video hoạt hình minh họa (.webm) 6 giây
                    và đính kèm vào tập này nhằm kiểm tra đầy đủ tính năng phát, tạm dừng và toàn màn hình.
                  </p>
                  <button
                    type="button"
                    disabled={isGeneratingDemo}
                    onClick={handleGenerateTestWebm}
                    className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-700 disabled:opacity-60 cursor-pointer"
                  >
                    <Film className="h-4 w-4" />
                    {isGeneratingDemo
                      ? 'Đang tạo video minh họa (khoảng 5 giây)...'
                      : 'Tạo & đính kèm video minh họa thử nghiệm (.webm)'}
                  </button>
                </div>
              </div>
            )}

            {attachError && (
              <div className="mt-3 flex items-start gap-2 rounded-xl bg-rose-50 p-3 text-xs font-medium text-rose-700">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{attachError}</span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
