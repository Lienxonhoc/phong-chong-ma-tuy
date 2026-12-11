import React, { createContext, useContext, useEffect, useState } from 'react';
import { INITIAL_COMICS } from '../data/comics';
import { INITIAL_LEGAL_DOCS } from '../data/legalDocs';
import { INITIAL_QUIZ_SETS } from '../data/quizzes';
import { INITIAL_VIDEOS } from '../data/videos';
import type {
  AnimationVideo,
  Comic,
  LegalDocument,
  QuizSet,
  SiteData,
} from '../types';
import { deleteMediaBlob } from '../utils/videoStorage';

const STORAGE_KEY = 'pcmt_portal_data_v1';
const QUIZ_SCORES_KEY = 'pcmt_quiz_best_scores_v1';

interface QuizScoreRecord {
  bestScore: number;
  total: number;
  attempts: number;
  lastDate: string;
}

interface DataContextValue {
  data: SiteData;
  bestScores: Record<string, QuizScoreRecord>;
  // Legal Docs CRUD
  addLegalDoc: (doc: LegalDocument) => void;
  updateLegalDoc: (doc: LegalDocument) => void;
  deleteLegalDoc: (id: string) => void;
  // Comics CRUD
  addComic: (comic: Comic) => void;
  updateComic: (comic: Comic) => void;
  deleteComic: (id: string) => void;
  // Videos CRUD
  addVideo: (video: AnimationVideo) => void;
  updateVideo: (video: AnimationVideo) => void;
  deleteVideo: (id: string) => void;
  // Quiz Sets CRUD
  addQuizSet: (quizSet: QuizSet) => void;
  updateQuizSet: (quizSet: QuizSet) => void;
  deleteQuizSet: (id: string) => void;
  recordQuizScore: (quizId: string, score: number, total: number) => void;
  // Backup / Reset
  importSiteData: (jsonText: string) => { ok: boolean; message: string };
  exportSiteData: () => string;
  resetAllData: () => void;
}

const DataContext = createContext<DataContextValue | null>(null);

function getDefaultData(): SiteData {
  return {
    legalDocs: INITIAL_LEGAL_DOCS,
    comics: INITIAL_COMICS,
    videos: INITIAL_VIDEOS,
    quizSets: INITIAL_QUIZ_SETS,
  };
}

function loadInitialData(): SiteData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultData();
    const parsed = JSON.parse(raw) as Partial<SiteData>;
    return {
      legalDocs: Array.isArray(parsed.legalDocs) ? parsed.legalDocs : INITIAL_LEGAL_DOCS,
      comics: Array.isArray(parsed.comics) ? parsed.comics : INITIAL_COMICS,
      videos: Array.isArray(parsed.videos) ? parsed.videos : INITIAL_VIDEOS,
      quizSets: Array.isArray(parsed.quizSets) ? parsed.quizSets : INITIAL_QUIZ_SETS,
    };
  } catch {
    return getDefaultData();
  }
}

function loadScores(): Record<string, QuizScoreRecord> {
  try {
    const raw = localStorage.getItem(QUIZ_SCORES_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [data, setData] = useState<SiteData>(loadInitialData);
  const [bestScores, setBestScores] = useState<Record<string, QuizScoreRecord>>(loadScores);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // Ignore quota exceeded if user stores huge inline data
    }
  }, [data]);

  useEffect(() => {
    try {
      localStorage.setItem(QUIZ_SCORES_KEY, JSON.stringify(bestScores));
    } catch {
      // Ignore
    }
  }, [bestScores]);

  const addLegalDoc = (doc: LegalDocument) => {
    setData((prev) => ({ ...prev, legalDocs: [doc, ...prev.legalDocs] }));
  };

  const updateLegalDoc = (doc: LegalDocument) => {
    setData((prev) => ({
      ...prev,
      legalDocs: prev.legalDocs.map((item) => (item.id === doc.id ? doc : item)),
    }));
  };

  const deleteLegalDoc = (id: string) => {
    setData((prev) => ({
      ...prev,
      legalDocs: prev.legalDocs.filter((item) => item.id !== id),
    }));
  };

  const addComic = (comic: Comic) => {
    setData((prev) => ({ ...prev, comics: [...prev.comics, comic] }));
  };

  const updateComic = (comic: Comic) => {
    setData((prev) => ({
      ...prev,
      comics: prev.comics.map((item) => (item.id === comic.id ? comic : item)),
    }));
  };

  const deleteComic = (id: string) => {
    setData((prev) => ({
      ...prev,
      comics: prev.comics.filter((item) => item.id !== id),
    }));
  };

  const addVideo = (video: AnimationVideo) => {
    setData((prev) => ({ ...prev, videos: [video, ...prev.videos] }));
  };

  const updateVideo = (video: AnimationVideo) => {
    setData((prev) => ({
      ...prev,
      videos: prev.videos.map((item) => (item.id === video.id ? video : item)),
    }));
  };

  const deleteVideo = (id: string) => {
    const target = data.videos.find((v) => v.id === id);
    if (target?.uploadedBlobKey) {
      deleteMediaBlob(target.uploadedBlobKey).catch(() => {});
    }
    setData((prev) => ({
      ...prev,
      videos: prev.videos.filter((item) => item.id !== id),
    }));
  };

  const addQuizSet = (quizSet: QuizSet) => {
    setData((prev) => ({ ...prev, quizSets: [...prev.quizSets, quizSet] }));
  };

  const updateQuizSet = (quizSet: QuizSet) => {
    setData((prev) => ({
      ...prev,
      quizSets: prev.quizSets.map((item) => (item.id === quizSet.id ? quizSet : item)),
    }));
  };

  const deleteQuizSet = (id: string) => {
    setData((prev) => ({
      ...prev,
      quizSets: prev.quizSets.filter((item) => item.id !== id),
    }));
  };

  const recordQuizScore = (quizId: string, score: number, total: number) => {
    const today = new Date().toLocaleDateString('vi-VN');
    setBestScores((prev) => {
      const existing = prev[quizId];
      return {
        ...prev,
        [quizId]: {
          bestScore: existing ? Math.max(existing.bestScore, score) : score,
          total,
          attempts: (existing?.attempts || 0) + 1,
          lastDate: today,
        },
      };
    });
  };

  const exportSiteData = () => JSON.stringify(data, null, 2);

  const importSiteData = (jsonText: string): { ok: boolean; message: string } => {
    try {
      const parsed = JSON.parse(jsonText) as Partial<SiteData>;
      if (!parsed || typeof parsed !== 'object') {
        return { ok: false, message: 'Định dạng JSON không hợp lệ.' };
      }
      setData({
        legalDocs: Array.isArray(parsed.legalDocs) ? parsed.legalDocs : data.legalDocs,
        comics: Array.isArray(parsed.comics) ? parsed.comics : data.comics,
        videos: Array.isArray(parsed.videos) ? parsed.videos : data.videos,
        quizSets: Array.isArray(parsed.quizSets) ? parsed.quizSets : data.quizSets,
      });
      return { ok: true, message: 'Đã nhập dữ liệu thành công!' };
    } catch {
      return { ok: false, message: 'Không thể đọc tệp JSON. Vui lòng kiểm tra lại cấu trúc dữ liệu.' };
    }
  };

  const resetAllData = () => {
    localStorage.removeItem(STORAGE_KEY);
    setData(getDefaultData());
  };

  return (
    <DataContext.Provider
      value={{
        data,
        bestScores,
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
        recordQuizScore,
        importSiteData,
        exportSiteData,
        resetAllData,
      }}
    >
      {children}
    </DataContext.Provider>
  );
};

export function useSiteData(): DataContextValue {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error('useSiteData must be used inside DataProvider');
  return ctx;
}
