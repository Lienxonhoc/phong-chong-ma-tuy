import React, { useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Database,
  Download,
  Edit3,
  Film,
  HelpCircle,
  Plus,
  RotateCcw,
  Save,
  Scale,
  Settings,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { useSiteData } from '../context/DataContext';
import type {
  AnimationVideo,
  Comic,
  ComicPanel,
  ComicScenePreset,
  ComicTopic,
  LegalDocStatus,
  LegalDocType,
  LegalDocument,
  QuizDifficulty,
  QuizQuestion,
  QuizSet,
  VideoTopic,
} from '../types';
import { extractYouTubeId, saveMediaBlob } from '../utils/videoStorage';

type AdminTab = 'overview' | 'legal' | 'comics' | 'videos' | 'quiz';

const SCENE_PRESETS: { value: ComicScenePreset; label: string }[] = [
  { value: 'school-gate-candy', label: 'Cổng trường & kẹo lạ' },
  { value: 'party-peer-pressure', label: 'Bữa tiệc & rủ rê' },
  { value: 'vape-hidden-danger', label: 'Cấm thuốc lá điện tử' },
  { value: 'say-no-courage', label: 'Lá chắn nói KHÔNG' },
  { value: 'health-damage', label: 'Cảnh báo tác hại não bộ' },
  { value: 'laughing-gas-warning', label: 'Cảnh báo bóng cười N2O' },
  { value: 'family-embrace', label: 'Vòng tay gia đình' },
  { value: 'safe-school', label: 'Trường học không ma túy' },
  { value: 'helpline-support', label: 'Đường dây nóng 111 / 113' },
  { value: 'fresh-start', label: 'Khởi đầu mới' },
  { value: 'worried-talk', label: 'Cảnh giác & trò chuyện' },
  { value: 'teacher-guidance', label: 'Lớp học kỹ năng' },
  { value: 'police-community', label: 'Nhà trường & Công an' },
  { value: 'happy-victory', label: 'Cộng đồng khỏe mạnh' },
];

export const AdminPage: React.FC = () => {
  const {
    data,
    addLegalDoc,
    updateLegalDoc,
    deleteLegalDoc,
    addComic,
    updateComic,
    deleteComic,
    addVideo,
    updateVideo,
    deleteVideo,
    addQuizSet,
    updateQuizSet,
    deleteQuizSet,
    exportSiteData,
    importSiteData,
    resetAllData,
  } = useSiteData();

  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [toast, setToast] = useState<string | null>(null);

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3200);
  };

  // --- LEGAL DOC FORM STATE ---
  const [editingDoc, setEditingDoc] = useState<LegalDocument | null>(null);
  const [isAddingDoc, setIsAddingDoc] = useState(false);
  const [docForm, setDocForm] = useState<Omit<LegalDocument, 'id'>>({
    title: '',
    docNumber: '',
    type: 'Nghị định',
    issueDate: new Date().toLocaleDateString('vi-VN'),
    effectiveDate: new Date().toLocaleDateString('vi-VN'),
    authority: 'Chính phủ',
    summary: '',
    keyPoints: [],
    sourceName: 'Cổng Thông tin điện tử Chính phủ (vanban.chinhphu.vn)',
    officialUrl: 'https://vanban.chinhphu.vn',
    status: 'Còn hiệu lực',
    lastUpdated: new Date().toLocaleDateString('vi-VN'),
  });
  const [docKeyPointsText, setDocKeyPointsText] = useState('');

  const openAddDoc = () => {
    setEditingDoc(null);
    setIsAddingDoc(true);
    setDocForm({
      title: '',
      docNumber: '',
      type: 'Nghị định',
      issueDate: new Date().toLocaleDateString('vi-VN'),
      effectiveDate: new Date().toLocaleDateString('vi-VN'),
      authority: 'Chính phủ',
      summary: '',
      keyPoints: [],
      sourceName: 'Cổng Thông tin điện tử Chính phủ (vanban.chinhphu.vn)',
      officialUrl: 'https://vanban.chinhphu.vn',
      status: 'Còn hiệu lực',
      lastUpdated: new Date().toLocaleDateString('vi-VN'),
    });
    setDocKeyPointsText('');
  };

  const openEditDoc = (doc: LegalDocument) => {
    setIsAddingDoc(false);
    setEditingDoc(doc);
    setDocForm({ ...doc });
    setDocKeyPointsText(doc.keyPoints.join('\n'));
  };

  const saveLegalDocForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!docForm.title.trim() || !docForm.docNumber.trim()) return;
    const keyPoints = docKeyPointsText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);
    const today = new Date().toLocaleDateString('vi-VN');
    if (editingDoc) {
      updateLegalDoc({ ...docForm, id: editingDoc.id, keyPoints, lastUpdated: today });
      notify('Đã cập nhật văn bản pháp luật.');
    } else {
      addLegalDoc({
        ...docForm,
        id: `legal-${Date.now()}`,
        keyPoints,
        lastUpdated: today,
      });
      notify('Đã thêm văn bản pháp luật mới.');
    }
    setEditingDoc(null);
    setIsAddingDoc(false);
  };

  // --- COMIC FORM STATE ---
  const [editingComic, setEditingComic] = useState<Comic | null>(null);
  const [isAddingComic, setIsAddingComic] = useState(false);
  const [comicDraft, setComicDraft] = useState<Comic | null>(null);

  const openAddComic = () => {
    setEditingComic(null);
    setIsAddingComic(true);
    const newId = `comic-${Date.now()}`;
    setComicDraft({
      id: newId,
      title: '',
      subtitle: '',
      topic: 'Nhận diện & từ chối',
      targetAge: 'Học sinh THCS & THPT',
      coverPreset: 'say-no-courage',
      coverAccent: 'from-blue-600 to-emerald-500',
      summary: '',
      message: '',
      actionTip: '',
      panels: Array.from({ length: 5 }, (_, idx) => ({
        id: `${newId}-p${idx + 1}`,
        panelNumber: idx + 1,
        narration: `Tình huống khung tranh ${idx + 1}...`,
        dialogues: [{ speaker: 'Nhân vật chính', text: 'Nội dung hội thoại...', position: 'left' }],
        scenePreset: 'safe-school',
        sceneMood: 'bright',
        visualLabel: `Khung tranh ${idx + 1}`,
      })),
    });
  };

  const openEditComic = (comic: Comic) => {
    setIsAddingComic(false);
    setEditingComic(comic);
    setComicDraft(JSON.parse(JSON.stringify(comic)) as Comic);
  };

  const saveComicForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!comicDraft || !comicDraft.title.trim()) return;
    if (editingComic) {
      updateComic(comicDraft);
      notify('Đã cập nhật truyện tranh.');
    } else {
      addComic(comicDraft);
      notify('Đã thêm truyện tranh mới.');
    }
    setEditingComic(null);
    setIsAddingComic(false);
    setComicDraft(null);
  };

  const updateDraftPanel = (idx: number, patch: Partial<ComicPanel>) => {
    if (!comicDraft) return;
    const nextPanels = comicDraft.panels.map((p, i) => (i === idx ? { ...p, ...patch } : p));
    setComicDraft({ ...comicDraft, panels: nextPanels });
  };

  const addDraftPanel = () => {
    if (!comicDraft) return;
    const nextNum = comicDraft.panels.length + 1;
    setComicDraft({
      ...comicDraft,
      panels: [
        ...comicDraft.panels,
        {
          id: `${comicDraft.id}-p${Date.now()}`,
          panelNumber: nextNum,
          narration: '',
          dialogues: [{ speaker: 'Nhân vật', text: '', position: 'left' }],
          scenePreset: 'safe-school',
          sceneMood: 'bright',
          visualLabel: `Khung tranh ${nextNum}`,
        },
      ],
    });
  };

  const removeDraftPanel = (idx: number) => {
    if (!comicDraft || comicDraft.panels.length <= 1) return;
    const next = comicDraft.panels
      .filter((_, i) => i !== idx)
      .map((p, i) => ({ ...p, panelNumber: i + 1 }));
    setComicDraft({ ...comicDraft, panels: next });
  };

  // --- VIDEO FORM STATE ---
  const [editingVideo, setEditingVideo] = useState<AnimationVideo | null>(null);
  const [isAddingVideo, setIsAddingVideo] = useState(false);
  const [videoDraft, setVideoDraft] = useState<AnimationVideo | null>(null);
  const [videoLessonsText, setVideoLessonsText] = useState('');

  const openAddVideo = () => {
    setEditingVideo(null);
    setIsAddingVideo(true);
    setVideoDraft({
      id: `vid-${Date.now()}`,
      title: '',
      topic: 'Nhận diện ma túy trá hình',
      duration: '04:00',
      description: '',
      keyLessons: [],
      targetAudience: 'Học sinh & Thanh thiếu niên',
      thumbnailPreset: 'school-gate-candy',
      sourceType: 'placeholder',
      youtubeUrl: '',
      updatedAt: new Date().toLocaleDateString('vi-VN'),
    });
    setVideoLessonsText('');
  };

  const openEditVideo = (video: AnimationVideo) => {
    setIsAddingVideo(false);
    setEditingVideo(video);
    setVideoDraft({ ...video });
    setVideoLessonsText(video.keyLessons.join('\n'));
  };

  const handleAdminVideoFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!videoDraft) return;
    const file = e.target.files?.[0];
    if (!file) return;
    const key = `video-${videoDraft.id}-${Date.now()}`;
    await saveMediaBlob(key, file);
    setVideoDraft({
      ...videoDraft,
      sourceType: 'upload',
      uploadedBlobKey: key,
      uploadedFileName: file.name,
    });
    notify(`Đã tải lên tệp video: ${file.name}`);
  };

  const saveVideoForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!videoDraft || !videoDraft.title.trim()) return;
    if (videoDraft.sourceType === 'youtube' && !extractYouTubeId(videoDraft.youtubeUrl)) {
      notify('Link YouTube không hợp lệ. Vui lòng kiểm tra lại!');
      return;
    }
    const lessons = videoLessonsText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);
    const payload: AnimationVideo = {
      ...videoDraft,
      keyLessons: lessons,
      updatedAt: new Date().toLocaleDateString('vi-VN'),
    };
    if (editingVideo) {
      updateVideo(payload);
      notify('Đã cập nhật phim hoạt hình.');
    } else {
      addVideo(payload);
      notify('Đã thêm phim hoạt hình mới.');
    }
    setEditingVideo(null);
    setIsAddingVideo(false);
    setVideoDraft(null);
  };

  // --- QUIZ MANAGEMENT STATE ---
  const [selectedQuizSetId, setSelectedQuizSetId] = useState<string>(data.quizSets[0]?.id || '');
  const [editingQuestion, setEditingQuestion] = useState<QuizQuestion | null>(null);
  const [isAddingQuestion, setIsAddingQuestion] = useState(false);
  const [questionDraft, setQuestionDraft] = useState<QuizQuestion>({
    id: '',
    question: '',
    options: ['', '', '', ''],
    correctIndex: 0,
    explanation: '',
    reference: '',
  });
  const [isAddingQuizSet, setIsAddingQuizSet] = useState(false);
  const [newQuizSetForm, setNewQuizSetForm] = useState({
    title: '',
    topic: '',
    difficulty: 'Cơ bản' as QuizDifficulty,
    description: '',
    estimatedMinutes: 5,
  });

  const activeQuizSet = data.quizSets.find((s) => s.id === selectedQuizSetId) || data.quizSets[0];

  const openAddQuestion = () => {
    setEditingQuestion(null);
    setIsAddingQuestion(true);
    setQuestionDraft({
      id: `q-${Date.now()}`,
      question: '',
      options: ['', '', '', ''],
      correctIndex: 0,
      explanation: '',
      reference: '',
    });
  };

  const openEditQuestion = (q: QuizQuestion) => {
    setIsAddingQuestion(false);
    setEditingQuestion(q);
    setQuestionDraft({ ...q, options: [...q.options] as [string, string, string, string] });
  };

  const saveQuestionForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeQuizSet || !questionDraft.question.trim()) return;
    const nextQuestions = editingQuestion
      ? activeQuizSet.questions.map((q) => (q.id === editingQuestion.id ? questionDraft : q))
      : [...activeQuizSet.questions, questionDraft];
    updateQuizSet({ ...activeQuizSet, questions: nextQuestions });
    notify(editingQuestion ? 'Đã cập nhật câu hỏi trắc nghiệm.' : 'Đã thêm câu hỏi mới.');
    setEditingQuestion(null);
    setIsAddingQuestion(false);
  };

  const deleteQuestion = (qId: string) => {
    if (!activeQuizSet) return;
    updateQuizSet({
      ...activeQuizSet,
      questions: activeQuizSet.questions.filter((q) => q.id !== qId),
    });
    notify('Đã xóa câu hỏi.');
  };

  const handleCreateQuizSet = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newQuizSetForm.title.trim()) return;
    const created: QuizSet = {
      id: `quiz-${Date.now()}`,
      ...newQuizSetForm,
      questions: [],
    };
    addQuizSet(created);
    setSelectedQuizSetId(created.id);
    setIsAddingQuizSet(false);
    setNewQuizSetForm({
      title: '',
      topic: '',
      difficulty: 'Cơ bản',
      description: '',
      estimatedMinutes: 5,
    });
    notify('Đã tạo bộ câu hỏi mới.');
  };

  // --- BACKUP / IMPORT ---
  const handleExportJson = () => {
    const content = exportSiteData();
    const blob = new Blob([content], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `du-lieu-phong-chong-ma-tuy-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    notify('Đã xuất tệp sao lưu JSON thành công.');
  };

  const handleImportJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const res = importSiteData(String(reader.result || ''));
      notify(res.message);
    };
    reader.readAsText(file);
  };

  const handleReset = () => {
    if (window.confirm('Bạn có chắc muốn khôi phục toàn bộ dữ liệu về mặc định ban đầu?')) {
      resetAllData();
      notify('Đã khôi phục toàn bộ dữ liệu mẫu ban đầu.');
    }
  };

  const tabs: { id: AdminTab; label: string; icon: React.FC<{ className?: string }>; count?: number }[] = [
    { id: 'overview', label: 'Tổng quan & Dữ liệu', icon: Database },
    { id: 'legal', label: 'Văn bản pháp luật', icon: Scale, count: data.legalDocs.length },
    { id: 'comics', label: 'Truyện tranh', icon: BookOpen, count: data.comics.length },
    { id: 'videos', label: 'Phim hoạt hình', icon: Film, count: data.videos.length },
    {
      id: 'quiz',
      label: 'Trắc nghiệm',
      icon: HelpCircle,
      count: data.quizSets.reduce((s, q) => s + q.questions.length, 0),
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white shadow-xl">
          <CheckCircle2 className="h-5 w-5" />
          {toast}
        </div>
      )}

      {/* Header */}
      <div className="rounded-3xl bg-gradient-to-r from-slate-900 via-[#0B4F8C] to-emerald-700 p-6 text-white shadow-lg sm:p-8">
        <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald-200">
          <Settings className="h-4 w-4" />
          Hệ thống Quản trị Nội dung (CMS)
        </div>
        <h1 className="mt-2.5 text-2xl font-extrabold sm:text-3xl">
          Quản lý nội dung Website Phòng, Chống Ma Túy
        </h1>
        <p className="mt-1.5 max-w-2xl text-sm text-blue-100">
          Bổ sung, chỉnh sửa hoặc xóa văn bản pháp luật, truyện tranh, phim hoạt hình và câu hỏi
          trắc nghiệm. Mọi thay đổi được lưu tức thì và đồng bộ ngay với giao diện người dùng.
        </p>
      </div>

      {/* Tabs */}
      <div className="mt-6 flex flex-wrap gap-2">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition-all cursor-pointer ${
                active
                  ? 'bg-[#0B4F8C] text-white shadow-sm'
                  : 'bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-blue-50'
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{tab.label}</span>
              {typeof tab.count === 'number' && (
                <span
                  className={`rounded-full px-2 py-0.5 text-xs ${
                    active ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {tab.count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* TAB 0: OVERVIEW */}
      {activeTab === 'overview' && (
        <div className="mt-6 space-y-6">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="text-xs font-bold text-slate-500">Văn bản pháp luật</div>
              <div className="mt-2 text-3xl font-extrabold text-[#0B4F8C]">
                {data.legalDocs.length}
              </div>
              <div className="mt-1 text-xs text-emerald-700">
                {data.legalDocs.filter((d) => d.status !== 'Hết hiệu lực').length} còn hiệu lực
              </div>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="text-xs font-bold text-slate-500">Truyện tranh giáo dục</div>
              <div className="mt-2 text-3xl font-extrabold text-emerald-600">
                {data.comics.length}
              </div>
              <div className="mt-1 text-xs text-slate-500">
                {data.comics.reduce((sum, c) => sum + c.panels.length, 0)} khung tranh minh họa
              </div>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="text-xs font-bold text-slate-500">Phim hoạt hình</div>
              <div className="mt-2 text-3xl font-extrabold text-sky-600">{data.videos.length}</div>
              <div className="mt-1 text-xs text-slate-500">
                {data.videos.filter((v) => v.sourceType !== 'placeholder').length} đã đính kèm video
              </div>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="text-xs font-bold text-slate-500">Câu hỏi trắc nghiệm</div>
              <div className="mt-2 text-3xl font-extrabold text-teal-600">
                {data.quizSets.reduce((s, q) => s + q.questions.length, 0)}
              </div>
              <div className="mt-1 text-xs text-slate-500">{data.quizSets.length} bộ đề chủ đề</div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-extrabold text-slate-900">
              Sao lưu, nhập dữ liệu và khôi phục
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Dữ liệu website được tổ chức theo cấu trúc JSON khoa học, dễ dàng xuất bản sao lưu,
              chuyển sang máy khác hoặc mở rộng thêm chuyên mục.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleExportJson}
                className="inline-flex items-center gap-2 rounded-xl bg-[#0B4F8C] px-4 py-2.5 text-sm font-bold text-white hover:bg-blue-800 cursor-pointer"
              >
                <Download className="h-4 w-4" />
                Xuất dữ liệu JSON
              </button>
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-blue-200 bg-blue-50 px-4 py-2.5 text-sm font-bold text-[#0B4F8C] hover:bg-blue-100">
                <Upload className="h-4 w-4" />
                Nhập dữ liệu từ tệp JSON
                <input type="file" accept=".json" onChange={handleImportJson} className="hidden" />
              </label>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-sm font-bold text-rose-700 hover:bg-rose-100 cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" />
                Khôi phục dữ liệu mẫu
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TAB 1: LEGAL DOCS CRUD */}
      {activeTab === 'legal' && (
        <div className="mt-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-lg font-extrabold text-slate-900">
              Quản lý Văn bản pháp luật ({data.legalDocs.length})
            </h2>
            <button
              type="button"
              onClick={openAddDoc}
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-emerald-700 cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              Thêm văn bản pháp luật
            </button>
          </div>

          {(isAddingDoc || editingDoc) && (
            <form
              onSubmit={saveLegalDocForm}
              className="rounded-2xl border-2 border-blue-200 bg-white p-6 shadow-md space-y-4"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-base font-extrabold text-[#0B4F8C]">
                  {editingDoc ? 'Chỉnh sửa văn bản pháp luật' : 'Thêm văn bản pháp luật mới'}
                </h3>
                <button
                  type="button"
                  onClick={() => {
                    setEditingDoc(null);
                    setIsAddingDoc(false);
                  }}
                  className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="md:col-span-2">
                  <label className="text-xs font-bold text-slate-700">Tên văn bản *</label>
                  <input
                    required
                    value={docForm.title}
                    onChange={(e) => setDocForm({ ...docForm, title: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700">Số hiệu văn bản *</label>
                  <input
                    required
                    value={docForm.docNumber}
                    onChange={(e) => setDocForm({ ...docForm, docNumber: e.target.value })}
                    placeholder="VD: 120/2025/QH15"
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700">Loại văn bản</label>
                  <select
                    value={docForm.type}
                    onChange={(e) => setDocForm({ ...docForm, type: e.target.value as LegalDocType })}
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                  >
                    {['Luật', 'Nghị quyết', 'Nghị định', 'Thông tư', 'Quyết định', 'Tài liệu hướng dẫn'].map(
                      (t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      )
                    )}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700">Cơ quan ban hành</label>
                  <input
                    value={docForm.authority}
                    onChange={(e) => setDocForm({ ...docForm, authority: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700">Tình trạng hiệu lực</label>
                  <select
                    value={docForm.status}
                    onChange={(e) =>
                      setDocForm({ ...docForm, status: e.target.value as LegalDocStatus })
                    }
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                  >
                    <option value="Còn hiệu lực">Còn hiệu lực</option>
                    <option value="Còn hiệu lực (được sửa đổi, bổ sung)">
                      Còn hiệu lực (được sửa đổi, bổ sung)
                    </option>
                    <option value="Hết hiệu lực">Hết hiệu lực</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700">Ngày ban hành</label>
                  <input
                    value={docForm.issueDate}
                    onChange={(e) => setDocForm({ ...docForm, issueDate: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700">Ngày hiệu lực</label>
                  <input
                    value={docForm.effectiveDate}
                    onChange={(e) => setDocForm({ ...docForm, effectiveDate: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="text-xs font-bold text-slate-700">Đường dẫn nguồn chính thống</label>
                  <input
                    type="url"
                    value={docForm.officialUrl}
                    onChange={(e) => setDocForm({ ...docForm, officialUrl: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="text-xs font-bold text-slate-700">Nội dung tóm tắt</label>
                  <textarea
                    rows={3}
                    value={docForm.summary}
                    onChange={(e) => setDocForm({ ...docForm, summary: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="text-xs font-bold text-slate-700">
                    Các điểm trọng tâm (mỗi dòng 1 ý)
                  </label>
                  <textarea
                    rows={3}
                    value={docKeyPointsText}
                    onChange={(e) => setDocKeyPointsText(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                  />
                </div>
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setEditingDoc(null);
                    setIsAddingDoc(false);
                  }}
                  className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 cursor-pointer"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0B4F8C] px-5 py-2 text-sm font-bold text-white hover:bg-blue-800 cursor-pointer"
                >
                  <Save className="h-4 w-4" />
                  Lưu văn bản
                </button>
              </div>
            </form>
          )}

          <div className="space-y-3">
            {data.legalDocs.map((doc) => (
              <div
                key={doc.id}
                className="flex flex-col justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="rounded bg-blue-50 px-2 py-0.5 font-bold text-[#0B4F8C]">
                      {doc.type}
                    </span>
                    <span className="font-mono font-bold text-slate-700">{doc.docNumber}</span>
                    <span className="text-slate-500">• {doc.status}</span>
                  </div>
                  <div className="mt-1 font-bold text-slate-900">{doc.title}</div>
                </div>
                <div className="flex shrink-0 gap-2">
                  <button
                    type="button"
                    onClick={() => openEditDoc(doc)}
                    className="inline-flex items-center gap-1 rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-bold text-[#0B4F8C] hover:bg-blue-100 cursor-pointer"
                  >
                    <Edit3 className="h-3.5 w-3.5" /> Sửa
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (window.confirm(`Xóa văn bản "${doc.docNumber}"?`)) {
                        deleteLegalDoc(doc.id);
                        notify('Đã xóa văn bản.');
                      }
                    }}
                    className="inline-flex items-center gap-1 rounded-lg bg-rose-50 px-3 py-1.5 text-xs font-bold text-rose-700 hover:bg-rose-100 cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" /> Xóa
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: COMICS CRUD */}
      {activeTab === 'comics' && (
        <div className="mt-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-lg font-extrabold text-slate-900">
              Quản lý Truyện tranh tuyên truyền ({data.comics.length})
            </h2>
            <button
              type="button"
              onClick={openAddComic}
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-emerald-700 cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              Thêm truyện tranh mới
            </button>
          </div>

          {(isAddingComic || editingComic) && comicDraft && (
            <form
              onSubmit={saveComicForm}
              className="rounded-2xl border-2 border-emerald-200 bg-white p-6 shadow-md space-y-4"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-base font-extrabold text-emerald-800">
                  {editingComic ? 'Chỉnh sửa truyện tranh' : 'Thêm truyện tranh mới'}
                </h3>
                <button
                  type="button"
                  onClick={() => {
                    setEditingComic(null);
                    setIsAddingComic(false);
                    setComicDraft(null);
                  }}
                  className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="text-xs font-bold text-slate-700">Tiêu đề truyện *</label>
                  <input
                    required
                    value={comicDraft.title}
                    onChange={(e) => setComicDraft({ ...comicDraft, title: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700">Chủ đề</label>
                  <select
                    value={comicDraft.topic}
                    onChange={(e) =>
                      setComicDraft({ ...comicDraft, topic: e.target.value as ComicTopic })
                    }
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                  >
                    {[
                      'Ma túy trá hình',
                      'Cạm bẫy từ bạn bè',
                      'Nhận diện & từ chối',
                      'Tác hại của ma túy',
                      'Gia đình & Nhà trường',
                      'Tìm kiếm sự trợ giúp',
                    ].map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700">Mô tả ngắn</label>
                  <input
                    value={comicDraft.subtitle}
                    onChange={(e) => setComicDraft({ ...comicDraft, subtitle: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700">Ảnh bìa minh họa (Preset)</label>
                  <select
                    value={comicDraft.coverPreset}
                    onChange={(e) =>
                      setComicDraft({
                        ...comicDraft,
                        coverPreset: e.target.value as ComicScenePreset,
                      })
                    }
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                  >
                    {SCENE_PRESETS.map((p) => (
                      <option key={p.value} value={p.value}>
                        {p.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="md:col-span-2">
                  <label className="text-xs font-bold text-slate-700">Tóm tắt truyện</label>
                  <textarea
                    rows={2}
                    value={comicDraft.summary}
                    onChange={(e) => setComicDraft({ ...comicDraft, summary: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="text-xs font-bold text-slate-700">Thông điệp cuối truyện</label>
                  <textarea
                    rows={2}
                    value={comicDraft.message}
                    onChange={(e) => setComicDraft({ ...comicDraft, message: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                  />
                </div>
              </div>

              {/* Panels editor */}
              <div className="space-y-3 border-t border-slate-200 pt-4">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-extrabold text-slate-800">
                    Danh sách khung tranh ({comicDraft.panels.length} khung)
                  </h4>
                  <button
                    type="button"
                    onClick={addDraftPanel}
                    className="inline-flex items-center gap-1 rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-bold text-[#0B4F8C] hover:bg-blue-100 cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" /> Thêm khung tranh
                  </button>
                </div>
                {comicDraft.panels.map((panel, idx) => (
                  <div key={panel.id} className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-extrabold text-[#0B4F8C]">
                        Khung tranh #{idx + 1}
                      </span>
                      {comicDraft.panels.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeDraftPanel(idx)}
                          className="text-xs font-bold text-rose-600 hover:underline cursor-pointer"
                        >
                          Xóa khung
                        </button>
                      )}
                    </div>
                    <input
                      value={panel.narration}
                      onChange={(e) => updateDraftPanel(idx, { narration: e.target.value })}
                      placeholder="Lời dẫn chuyện..."
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs"
                    />
                    <div className="grid gap-2 sm:grid-cols-2">
                      <select
                        value={panel.scenePreset}
                        onChange={(e) =>
                          updateDraftPanel(idx, {
                            scenePreset: e.target.value as ComicScenePreset,
                          })
                        }
                        className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs"
                      >
                        {SCENE_PRESETS.map((p) => (
                          <option key={p.value} value={p.value}>
                            Minh họa: {p.label}
                          </option>
                        ))}
                      </select>
                      <input
                        value={panel.customImageUrl || ''}
                        onChange={(e) => updateDraftPanel(idx, { customImageUrl: e.target.value })}
                        placeholder="URL ảnh minh họa riêng (tùy chọn)"
                        className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs"
                      />
                    </div>
                    <div className="grid gap-2 sm:grid-cols-3">
                      <input
                        value={panel.dialogues[0]?.speaker || ''}
                        onChange={(e) =>
                          updateDraftPanel(idx, {
                            dialogues: [
                              {
                                ...(panel.dialogues[0] || { position: 'left', text: '' }),
                                speaker: e.target.value,
                              },
                              ...panel.dialogues.slice(1),
                            ],
                          })
                        }
                        placeholder="Tên nhân vật thoại"
                        className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs"
                      />
                      <input
                        value={panel.dialogues[0]?.text || ''}
                        onChange={(e) =>
                          updateDraftPanel(idx, {
                            dialogues: [
                              {
                                ...(panel.dialogues[0] || { position: 'left', speaker: 'Nhân vật' }),
                                text: e.target.value,
                              },
                              ...panel.dialogues.slice(1),
                            ],
                          })
                        }
                        placeholder="Lời thoại chính..."
                        className="sm:col-span-2 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs"
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setEditingComic(null);
                    setIsAddingComic(false);
                    setComicDraft(null);
                  }}
                  className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 cursor-pointer"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2 text-sm font-bold text-white hover:bg-emerald-700 cursor-pointer"
                >
                  <Save className="h-4 w-4" />
                  Lưu truyện tranh
                </button>
              </div>
            </form>
          )}

          <div className="space-y-3">
            {data.comics.map((comic, idx) => (
              <div
                key={comic.id}
                className="flex flex-col justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs">
                    <span className="rounded bg-emerald-50 px-2 py-0.5 font-bold text-emerald-700">
                      #{idx + 1} • {comic.topic}
                    </span>
                    <span className="text-slate-500">{comic.panels.length} khung tranh</span>
                  </div>
                  <div className="mt-1 font-bold text-slate-900">{comic.title}</div>
                </div>
                <div className="flex shrink-0 gap-2">
                  <button
                    type="button"
                    onClick={() => openEditComic(comic)}
                    className="inline-flex items-center gap-1 rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-bold text-[#0B4F8C] hover:bg-blue-100 cursor-pointer"
                  >
                    <Edit3 className="h-3.5 w-3.5" /> Sửa
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (window.confirm(`Xóa truyện "${comic.title}"?`)) {
                        deleteComic(comic.id);
                        notify('Đã xóa truyện tranh.');
                      }
                    }}
                    className="inline-flex items-center gap-1 rounded-lg bg-rose-50 px-3 py-1.5 text-xs font-bold text-rose-700 hover:bg-rose-100 cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" /> Xóa
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: VIDEOS CRUD */}
      {activeTab === 'videos' && (
        <div className="mt-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-lg font-extrabold text-slate-900">
              Quản lý Phim hoạt hình ({data.videos.length})
            </h2>
            <button
              type="button"
              onClick={openAddVideo}
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-emerald-700 cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              Thêm tập phim hoạt hình
            </button>
          </div>

          {(isAddingVideo || editingVideo) && videoDraft && (
            <form
              onSubmit={saveVideoForm}
              className="rounded-2xl border-2 border-blue-200 bg-white p-6 shadow-md space-y-4"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-base font-extrabold text-[#0B4F8C]">
                  {editingVideo ? 'Chỉnh sửa phim hoạt hình' : 'Thêm phim hoạt hình mới'}
                </h3>
                <button
                  type="button"
                  onClick={() => {
                    setEditingVideo(null);
                    setIsAddingVideo(false);
                    setVideoDraft(null);
                  }}
                  className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="md:col-span-2">
                  <label className="text-xs font-bold text-slate-700">Tiêu đề video *</label>
                  <input
                    required
                    value={videoDraft.title}
                    onChange={(e) => setVideoDraft({ ...videoDraft, title: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700">Chủ đề</label>
                  <select
                    value={videoDraft.topic}
                    onChange={(e) =>
                      setVideoDraft({ ...videoDraft, topic: e.target.value as VideoTopic })
                    }
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                  >
                    {[
                      'Nhận diện ma túy trá hình',
                      'Kỹ năng từ chối',
                      'Tác hại của ma túy',
                      'Pháp luật & Trách nhiệm',
                      'Gia đình & Nhà trường',
                      'Hỗ trợ & Tái hòa nhập',
                    ].map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700">Thời lượng (VD: 04:30)</label>
                  <input
                    value={videoDraft.duration}
                    onChange={(e) => setVideoDraft({ ...videoDraft, duration: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700">Nguồn phát video</label>
                  <select
                    value={videoDraft.sourceType}
                    onChange={(e) =>
                      setVideoDraft({
                        ...videoDraft,
                        sourceType: e.target.value as AnimationVideo['sourceType'],
                      })
                    }
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                  >
                    <option value="placeholder">Vị trí chờ (Chưa đính kèm)</option>
                    <option value="youtube">Nhúng YouTube URL</option>
                    <option value="upload">Tải lên tệp video (MP4 / WebM)</option>
                    <option value="url">Link trực tiếp MP4 / WebM</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700">Ảnh đại diện (Preset)</label>
                  <select
                    value={videoDraft.thumbnailPreset}
                    onChange={(e) =>
                      setVideoDraft({
                        ...videoDraft,
                        thumbnailPreset: e.target.value as ComicScenePreset,
                      })
                    }
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                  >
                    {SCENE_PRESETS.map((p) => (
                      <option key={p.value} value={p.value}>
                        {p.label}
                      </option>
                    ))}
                  </select>
                </div>

                {videoDraft.sourceType === 'youtube' && (
                  <div className="md:col-span-2">
                    <label className="text-xs font-bold text-slate-700">Link YouTube</label>
                    <input
                      type="url"
                      value={videoDraft.youtubeUrl || ''}
                      onChange={(e) => setVideoDraft({ ...videoDraft, youtubeUrl: e.target.value })}
                      placeholder="https://www.youtube.com/watch?v=..."
                      className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                    />
                  </div>
                )}

                {videoDraft.sourceType === 'url' && (
                  <div className="md:col-span-2">
                    <label className="text-xs font-bold text-slate-700">URL tệp video trực tiếp (.mp4/.webm)</label>
                    <input
                      type="url"
                      value={videoDraft.directVideoUrl || ''}
                      onChange={(e) =>
                        setVideoDraft({ ...videoDraft, directVideoUrl: e.target.value })
                      }
                      className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                    />
                  </div>
                )}

                {videoDraft.sourceType === 'upload' && (
                  <div className="md:col-span-2">
                    <label className="text-xs font-bold text-slate-700">Chọn file video (MP4/WebM)</label>
                    <input
                      type="file"
                      accept="video/*"
                      onChange={handleAdminVideoFile}
                      className="mt-1 block w-full rounded-xl border border-slate-300 bg-slate-50 p-2 text-sm"
                    />
                    {videoDraft.uploadedFileName && (
                      <div className="mt-1 text-xs font-semibold text-emerald-700">
                        Đã đính kèm: {videoDraft.uploadedFileName}
                      </div>
                    )}
                  </div>
                )}

                <div className="md:col-span-2">
                  <label className="text-xs font-bold text-slate-700">Mô tả nội dung</label>
                  <textarea
                    rows={2}
                    value={videoDraft.description}
                    onChange={(e) => setVideoDraft({ ...videoDraft, description: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="text-xs font-bold text-slate-700">
                    Bài học chính (mỗi dòng 1 ý)
                  </label>
                  <textarea
                    rows={2}
                    value={videoLessonsText}
                    onChange={(e) => setVideoLessonsText(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                  />
                </div>
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setEditingVideo(null);
                    setIsAddingVideo(false);
                    setVideoDraft(null);
                  }}
                  className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 cursor-pointer"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0B4F8C] px-5 py-2 text-sm font-bold text-white hover:bg-blue-800 cursor-pointer"
                >
                  <Save className="h-4 w-4" />
                  Lưu phim hoạt hình
                </button>
              </div>
            </form>
          )}

          <div className="space-y-3">
            {data.videos.map((vid) => (
              <div
                key={vid.id}
                className="flex flex-col justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="rounded bg-sky-50 px-2 py-0.5 font-bold text-sky-700">
                      {vid.topic}
                    </span>
                    <span className="text-slate-500">{vid.duration}</span>
                    <span
                      className={`rounded-full px-2 py-0.5 font-bold ${
                        vid.sourceType === 'placeholder'
                          ? 'bg-amber-50 text-amber-700'
                          : 'bg-emerald-50 text-emerald-700'
                      }`}
                    >
                      {vid.sourceType === 'placeholder'
                        ? 'Vị trí chờ video'
                        : vid.sourceType === 'youtube'
                        ? 'YouTube'
                        : 'Video đã tải lên'}
                    </span>
                  </div>
                  <div className="mt-1 font-bold text-slate-900">{vid.title}</div>
                </div>
                <div className="flex shrink-0 gap-2">
                  <button
                    type="button"
                    onClick={() => openEditVideo(vid)}
                    className="inline-flex items-center gap-1 rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-bold text-[#0B4F8C] hover:bg-blue-100 cursor-pointer"
                  >
                    <Edit3 className="h-3.5 w-3.5" /> Sửa / Đính kèm
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (window.confirm(`Xóa video "${vid.title}"?`)) {
                        deleteVideo(vid.id);
                        notify('Đã xóa video.');
                      }
                    }}
                    className="inline-flex items-center gap-1 rounded-lg bg-rose-50 px-3 py-1.5 text-xs font-bold text-rose-700 hover:bg-rose-100 cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" /> Xóa
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: QUIZ CRUD */}
      {activeTab === 'quiz' && (
        <div className="mt-6 space-y-6">
          {/* Quiz Set Selector */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold text-slate-500">Chọn bộ đề:</span>
              {data.quizSets.map((set) => (
                <button
                  key={set.id}
                  type="button"
                  onClick={() => setSelectedQuizSetId(set.id)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-bold cursor-pointer ${
                    activeQuizSet?.id === set.id
                      ? 'bg-[#0B4F8C] text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-blue-50'
                  }`}
                >
                  {set.title.split(':')[0]} ({set.questions.length})
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setIsAddingQuizSet((v) => !v)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-blue-200 bg-blue-50 px-3.5 py-2 text-xs font-bold text-[#0B4F8C] hover:bg-blue-100 cursor-pointer"
              >
                <Plus className="h-4 w-4" /> Tạo bộ đề mới
              </button>
              {activeQuizSet && (
                <button
                  type="button"
                  onClick={openAddQuestion}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-emerald-700 cursor-pointer"
                >
                  <Plus className="h-4 w-4" /> Thêm câu hỏi ABCD
                </button>
              )}
            </div>
          </div>

          {isAddingQuizSet && (
            <form
              onSubmit={handleCreateQuizSet}
              className="rounded-2xl border-2 border-blue-200 bg-white p-5 shadow-sm space-y-3"
            >
              <h3 className="text-sm font-extrabold text-[#0B4F8C]">Tạo bộ câu hỏi trắc nghiệm mới</h3>
              <div className="grid gap-3 md:grid-cols-2">
                <input
                  required
                  placeholder="Tên bộ đề (VD: Bộ đề 4: Kỹ năng tự bảo vệ trên mạng)"
                  value={newQuizSetForm.title}
                  onChange={(e) => setNewQuizSetForm({ ...newQuizSetForm, title: e.target.value })}
                  className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
                <input
                  required
                  placeholder="Chủ đề"
                  value={newQuizSetForm.topic}
                  onChange={(e) => setNewQuizSetForm({ ...newQuizSetForm, topic: e.target.value })}
                  className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
                <select
                  value={newQuizSetForm.difficulty}
                  onChange={(e) =>
                    setNewQuizSetForm({
                      ...newQuizSetForm,
                      difficulty: e.target.value as QuizDifficulty,
                    })
                  }
                  className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
                >
                  <option value="Cơ bản">Cơ bản</option>
                  <option value="Trung bình">Trung bình</option>
                  <option value="Nâng cao">Nâng cao</option>
                </select>
                <input
                  placeholder="Mô tả ngắn"
                  value={newQuizSetForm.description}
                  onChange={(e) =>
                    setNewQuizSetForm({ ...newQuizSetForm, description: e.target.value })
                  }
                  className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAddingQuizSet(false)}
                  className="rounded-xl border border-slate-300 px-3.5 py-1.5 text-xs font-bold cursor-pointer"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-[#0B4F8C] px-4 py-1.5 text-xs font-bold text-white cursor-pointer"
                >
                  Tạo bộ đề
                </button>
              </div>
            </form>
          )}

          {(isAddingQuestion || editingQuestion) && activeQuizSet && (
            <form
              onSubmit={saveQuestionForm}
              className="rounded-2xl border-2 border-emerald-200 bg-white p-6 shadow-md space-y-4"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-base font-extrabold text-emerald-800">
                  {editingQuestion ? 'Chỉnh sửa câu hỏi ABCD' : 'Thêm câu hỏi ABCD mới'}
                </h3>
                <button
                  type="button"
                  onClick={() => {
                    setEditingQuestion(null);
                    setIsAddingQuestion(false);
                  }}
                  className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div>
                <label className="text-xs font-bold text-slate-700">Nội dung câu hỏi *</label>
                <textarea
                  required
                  rows={2}
                  value={questionDraft.question}
                  onChange={(e) => setQuestionDraft({ ...questionDraft, question: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                />
              </div>
              <div className="grid gap-3 md:grid-cols-2">
                {(['A', 'B', 'C', 'D'] as const).map((letter, idx) => (
                  <div key={letter}>
                    <label className="text-xs font-bold text-slate-700">Phương án {letter} *</label>
                    <input
                      required
                      value={questionDraft.options[idx]}
                      onChange={(e) => {
                        const nextOpts = [...questionDraft.options] as [
                          string,
                          string,
                          string,
                          string,
                        ];
                        nextOpts[idx] = e.target.value;
                        setQuestionDraft({ ...questionDraft, options: nextOpts });
                      }}
                      className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>
                ))}
              </div>
              <div className="grid gap-3 md:grid-cols-2">
                <div>
                  <label className="text-xs font-bold text-slate-700">Đáp án đúng</label>
                  <select
                    value={questionDraft.correctIndex}
                    onChange={(e) =>
                      setQuestionDraft({
                        ...questionDraft,
                        correctIndex: Number(e.target.value) as 0 | 1 | 2 | 3,
                      })
                    }
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm font-bold text-emerald-700"
                  >
                    <option value={0}>Đáp án A</option>
                    <option value={1}>Đáp án B</option>
                    <option value={2}>Đáp án C</option>
                    <option value={3}>Đáp án D</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700">Căn cứ tham khảo (tùy chọn)</label>
                  <input
                    value={questionDraft.reference || ''}
                    onChange={(e) =>
                      setQuestionDraft({ ...questionDraft, reference: e.target.value })
                    }
                    placeholder="VD: Luật số 120/2025/QH15"
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="text-xs font-bold text-slate-700">Lời giải thích đáp án *</label>
                <textarea
                  required
                  rows={2}
                  value={questionDraft.explanation}
                  onChange={(e) =>
                    setQuestionDraft({ ...questionDraft, explanation: e.target.value })
                  }
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                />
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setEditingQuestion(null);
                    setIsAddingQuestion(false);
                  }}
                  className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold cursor-pointer"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2 text-sm font-bold text-white hover:bg-emerald-700 cursor-pointer"
                >
                  <Save className="h-4 w-4" />
                  Lưu câu hỏi
                </button>
              </div>
            </form>
          )}

          {activeQuizSet && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-extrabold text-slate-900">
                  {activeQuizSet.title} ({activeQuizSet.questions.length} câu hỏi)
                </h3>
                {data.quizSets.length > 1 && (
                  <button
                    type="button"
                    onClick={() => {
                      if (window.confirm(`Xóa toàn bộ bộ đề "${activeQuizSet.title}"?`)) {
                        deleteQuizSet(activeQuizSet.id);
                        setSelectedQuizSetId(data.quizSets[0]?.id || '');
                        notify('Đã xóa bộ đề trắc nghiệm.');
                      }
                    }}
                    className="text-xs font-bold text-rose-600 hover:underline cursor-pointer"
                  >
                    Xóa bộ đề này
                  </button>
                )}
              </div>

              {activeQuizSet.questions.map((q, idx) => (
                <div
                  key={q.id}
                  className="flex flex-col justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-start"
                >
                  <div className="flex-1">
                    <div className="font-bold text-slate-900">
                      Câu {idx + 1}: {q.question}
                    </div>
                    <div className="mt-1.5 text-xs font-semibold text-emerald-700">
                      Đáp án đúng: {['A', 'B', 'C', 'D'][q.correctIndex]}. {q.options[q.correctIndex]}
                    </div>
                  </div>
                  <div className="flex shrink-0 gap-2">
                    <button
                      type="button"
                      onClick={() => openEditQuestion(q)}
                      className="inline-flex items-center gap-1 rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-bold text-[#0B4F8C] hover:bg-blue-100 cursor-pointer"
                    >
                      <Edit3 className="h-3.5 w-3.5" /> Sửa
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (window.confirm('Xóa câu hỏi này?')) deleteQuestion(q.id);
                      }}
                      className="inline-flex items-center gap-1 rounded-lg bg-rose-50 px-3 py-1.5 text-xs font-bold text-rose-700 hover:bg-rose-100 cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" /> Xóa
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
