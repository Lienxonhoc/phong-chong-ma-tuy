export type PageId = 'home' | 'legal' | 'comics' | 'videos' | 'quiz' | 'admin';

export type LegalDocType =
  | 'Luật'
  | 'Nghị quyết'
  | 'Nghị định'
  | 'Thông tư'
  | 'Quyết định'
  | 'Tài liệu hướng dẫn';

export type LegalDocStatus =
  | 'Còn hiệu lực'
  | 'Còn hiệu lực (được sửa đổi, bổ sung)'
  | 'Hết hiệu lực';

export interface LegalDocument {
  id: string;
  title: string;
  docNumber: string;
  type: LegalDocType;
  issueDate: string; // DD/MM/YYYY
  effectiveDate: string; // DD/MM/YYYY
  authority: string;
  summary: string;
  keyPoints: string[];
  sourceName: string;
  officialUrl: string;
  status: LegalDocStatus;
  statusNote?: string;
  lastUpdated: string; // DD/MM/YYYY
}

export type ComicScenePreset =
  | 'school-gate-candy'
  | 'party-peer-pressure'
  | 'vape-hidden-danger'
  | 'say-no-courage'
  | 'health-damage'
  | 'laughing-gas-warning'
  | 'family-embrace'
  | 'safe-school'
  | 'helpline-support'
  | 'fresh-start'
  | 'worried-talk'
  | 'teacher-guidance'
  | 'police-community'
  | 'happy-victory';

export interface ComicDialogue {
  speaker: string;
  text: string;
  position: 'left' | 'right' | 'center';
  tone?: 'normal' | 'warning' | 'shout' | 'thought';
}

export interface ComicPanel {
  id: string;
  panelNumber: number;
  narration: string;
  dialogues: ComicDialogue[];
  scenePreset: ComicScenePreset;
  sceneMood: 'bright' | 'tense' | 'danger' | 'warm' | 'hopeful';
  visualLabel: string;
  customImageUrl?: string;
}

export type ComicTopic =
  | 'Ma túy trá hình'
  | 'Cạm bẫy từ bạn bè'
  | 'Nhận diện & từ chối'
  | 'Tác hại của ma túy'
  | 'Gia đình & Nhà trường'
  | 'Tìm kiếm sự trợ giúp';

export interface Comic {
  id: string;
  title: string;
  subtitle: string;
  topic: ComicTopic;
  targetAge: string;
  coverPreset: ComicScenePreset;
  coverAccent: string;
  customCoverUrl?: string;
  summary: string;
  message: string;
  actionTip: string;
  panels: ComicPanel[];
}

export type VideoTopic =
  | 'Nhận diện ma túy trá hình'
  | 'Kỹ năng từ chối'
  | 'Tác hại của ma túy'
  | 'Pháp luật & Trách nhiệm'
  | 'Gia đình & Nhà trường'
  | 'Hỗ trợ & Tái hòa nhập';

export type VideoSourceType = 'placeholder' | 'youtube' | 'upload' | 'url';

export interface AnimationVideo {
  id: string;
  title: string;
  topic: VideoTopic;
  duration: string;
  description: string;
  keyLessons: string[];
  targetAudience: string;
  thumbnailPreset: ComicScenePreset;
  customThumbnailUrl?: string;
  sourceType: VideoSourceType;
  youtubeUrl?: string;
  directVideoUrl?: string;
  uploadedBlobKey?: string;
  uploadedFileName?: string;
  updatedAt: string;
}

export type QuizDifficulty = 'Cơ bản' | 'Trung bình' | 'Nâng cao';

export interface QuizQuestion {
  id: string;
  question: string;
  options: [string, string, string, string]; // A, B, C, D
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
  reference?: string;
}

export interface QuizSet {
  id: string;
  title: string;
  topic: string;
  difficulty: QuizDifficulty;
  description: string;
  estimatedMinutes: number;
  questions: QuizQuestion[];
}

export interface SiteData {
  legalDocs: LegalDocument[];
  comics: Comic[];
  videos: AnimationVideo[];
  quizSets: QuizSet[];
}
