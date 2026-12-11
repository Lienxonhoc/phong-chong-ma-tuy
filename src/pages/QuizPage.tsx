import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  HelpCircle,
  RotateCcw,
  Sparkles,
  Trophy,
  XCircle,
} from 'lucide-react';
import { useSiteData } from '../context/DataContext';
import type { QuizDifficulty, QuizSet } from '../types';

const OPTION_LABELS = ['A', 'B', 'C', 'D'] as const;

interface AnswerRecord {
  questionId: string;
  selectedIndex: number;
  correctIndex: number;
  isCorrect: boolean;
}

function getDifficultyBadge(diff: QuizDifficulty) {
  if (diff === 'Cơ bản') return 'bg-emerald-50 text-emerald-700 border-emerald-200';
  if (diff === 'Trung bình') return 'bg-blue-50 text-[#0B4F8C] border-blue-200';
  return 'bg-amber-50 text-amber-800 border-amber-200';
}

export const QuizPage: React.FC = () => {
  const { data, bestScores, recordQuizScore } = useSiteData();
  const [selectedDifficulty, setSelectedDifficulty] = useState<'Tất cả' | QuizDifficulty>('Tất cả');
  const [activeQuizId, setActiveQuizId] = useState<string | null>(null);
  const [questionIdx, setQuestionIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [confirmed, setConfirmed] = useState(false);
  const [answers, setAnswers] = useState<AnswerRecord[]>([]);
  const [finished, setFinished] = useState(false);

  const activeQuiz: QuizSet | null = useMemo(
    () => data.quizSets.find((q) => q.id === activeQuizId) || null,
    [data.quizSets, activeQuizId]
  );

  const filteredSets = useMemo(() => {
    if (selectedDifficulty === 'Tất cả') return data.quizSets;
    return data.quizSets.filter((q) => q.difficulty === selectedDifficulty);
  }, [data.quizSets, selectedDifficulty]);

  const startQuiz = (quizId: string) => {
    setActiveQuizId(quizId);
    setQuestionIdx(0);
    setSelectedOption(null);
    setConfirmed(false);
    setAnswers([]);
    setFinished(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleConfirm = () => {
    if (!activeQuiz || selectedOption === null || confirmed) return;
    const currentQ = activeQuiz.questions[questionIdx];
    const isCorrect = selectedOption === currentQ.correctIndex;
    setConfirmed(true);
    setAnswers((prev) => [
      ...prev,
      {
        questionId: currentQ.id,
        selectedIndex: selectedOption,
        correctIndex: currentQ.correctIndex,
        isCorrect,
      },
    ]);
  };

  const handleNext = () => {
    if (!activeQuiz) return;
    if (questionIdx + 1 < activeQuiz.questions.length) {
      setQuestionIdx((prev) => prev + 1);
      setSelectedOption(null);
      setConfirmed(false);
    } else {
      const totalScore = answers.filter((a) => a.isCorrect).length;
      recordQuizScore(activeQuiz.id, totalScore, activeQuiz.questions.length);
      setFinished(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // SUMMARY SCREEN
  if (activeQuiz && finished) {
    const score = answers.filter((a) => a.isCorrect).length;
    const total = activeQuiz.questions.length;
    const percent = total > 0 ? Math.round((score / total) * 100) : 0;

    const evaluation =
      percent >= 90
        ? {
            title: 'Xuất sắc! Bạn là Đại sứ Phòng, Chống Ma Túy!',
            desc: 'Bạn nắm rất vững kiến thức pháp luật, nhận diện nguy cơ và kỹ năng tự bảo vệ. Hãy lan tỏa hiểu biết này tới bạn bè và cộng đồng!',
            color: 'from-emerald-600 to-teal-500',
          }
        : percent >= 70
        ? {
            title: 'Tốt lắm! Bạn đã có nền tảng kiến thức vững vàng.',
            desc: 'Hãy xem lại một vài câu chưa đúng bên dưới để ghi nhớ trọn vẹn kiến thức phòng, chống ma túy nhé.',
            color: 'from-[#0B4F8C] to-sky-500',
          }
        : {
            title: 'Cần ôn tập thêm để bảo vệ bản thân tốt hơn!',
            desc: 'Đừng lo lắng — hãy đọc kỹ phần giải thích từng câu bên dưới, tham khảo thêm chuyên mục Văn bản pháp luật và Truyện tranh rồi thử lại nhé.',
            color: 'from-amber-600 to-orange-500',
          };

    return (
      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        <div
          className={`overflow-hidden rounded-3xl bg-gradient-to-br ${evaluation.color} p-8 text-center text-white shadow-xl`}
        >
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-sm">
            <Trophy className="h-9 w-9 text-amber-200" />
          </div>
          <div className="mt-4 text-xs font-bold uppercase tracking-wider text-white/80">
            Kết quả hoàn thành • {activeQuiz.title}
          </div>
          <h1 className="mt-2 text-2xl font-extrabold sm:text-3xl">{evaluation.title}</h1>
          <p className="mx-auto mt-2 max-w-xl text-sm text-white/90">{evaluation.desc}</p>

          <div className="mt-6 inline-flex items-center gap-6 rounded-2xl bg-white/15 px-8 py-4 backdrop-blur-sm">
            <div>
              <div className="text-3xl font-extrabold sm:text-4xl">
                {score} / {total}
              </div>
              <div className="text-xs text-white/80">Số câu đúng</div>
            </div>
            <div className="h-10 w-px bg-white/25" />
            <div>
              <div className="text-3xl font-extrabold sm:text-4xl">{percent}%</div>
              <div className="text-xs text-white/80">Độ chính xác</div>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => startQuiz(activeQuiz.id)}
              className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-extrabold text-slate-900 shadow-sm hover:bg-slate-100 cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
              Làm lại bộ câu hỏi này
            </button>
            <button
              type="button"
              onClick={() => setActiveQuizId(null)}
              className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-3 text-sm font-bold text-white hover:bg-white/20 cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
              Chọn bộ câu hỏi khác
            </button>
          </div>
        </div>

        {/* Detailed Question Review */}
        <div className="mt-8 space-y-4">
          <h2 className="text-lg font-extrabold text-slate-900">
            Xem lại chi tiết đáp án và lời giải thích
          </h2>
          {activeQuiz.questions.map((q, idx) => {
            const ans = answers[idx];
            const isRight = ans?.isCorrect;
            return (
              <div
                key={q.id}
                className={`rounded-2xl border bg-white p-5 shadow-sm ${
                  isRight ? 'border-emerald-200' : 'border-rose-200'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="text-sm font-extrabold text-slate-900">
                    Câu {idx + 1}: {q.question}
                  </div>
                  {isRight ? (
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-bold text-emerald-700">
                      <CheckCircle2 className="h-3.5 w-3.5" /> Đúng
                    </span>
                  ) : (
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-rose-50 px-2.5 py-0.5 text-xs font-bold text-rose-700">
                      <XCircle className="h-3.5 w-3.5" /> Sai
                    </span>
                  )}
                </div>

                <div className="mt-3 space-y-1.5 text-xs sm:text-sm">
                  {ans && !isRight && (
                    <div className="text-rose-700">
                      <strong>Bạn chọn:</strong> {OPTION_LABELS[ans.selectedIndex]}.{' '}
                      {q.options[ans.selectedIndex]}
                    </div>
                  )}
                  <div className="text-emerald-700">
                    <strong>Đáp án đúng:</strong> {OPTION_LABELS[q.correctIndex]}.{' '}
                    {q.options[q.correctIndex]}
                  </div>
                </div>

                <div className="mt-3 rounded-xl bg-slate-50 p-3 text-xs leading-relaxed text-slate-700">
                  <strong className="text-[#0B4F8C]">Giải thích:</strong> {q.explanation}
                  {q.reference && (
                    <span className="ml-1.5 font-semibold text-emerald-700">
                      ({q.reference})
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // ACTIVE QUESTION RUNNER
  if (activeQuiz) {
    const currentQ = activeQuiz.questions[questionIdx];
    const total = activeQuiz.questions.length;
    const currentScore = answers.filter((a) => a.isCorrect).length;
    const isCorrectChoice = confirmed && selectedOption === currentQ.correctIndex;

    return (
      <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Top bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setActiveQuizId(null)}
            className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2 text-xs font-bold text-slate-700 shadow-sm ring-1 ring-slate-200 hover:bg-slate-50 cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            Quay lại danh sách bộ đề
          </button>
          <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3.5 py-1.5 text-xs font-extrabold text-emerald-800 ring-1 ring-emerald-200">
            <Award className="h-4 w-4 text-emerald-600" />
            Điểm hiện tại: {currentScore} / {total}
          </div>
        </div>

        {/* Quiz Card */}
        <div className="mt-5 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-md">
          {/* Progress Header */}
          <div className="border-b border-slate-100 bg-slate-50/80 px-6 py-4">
            <div className="flex items-center justify-between text-xs font-bold text-slate-600">
              <span>{activeQuiz.title}</span>
              <span className="text-[#0B4F8C]">
                Câu {questionIdx + 1} / {total}
              </span>
            </div>
            <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-slate-200">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#0B4F8C] to-emerald-500 transition-all duration-300"
                style={{ width: `${((questionIdx + 1) / total) * 100}%` }}
              />
            </div>
          </div>

          <div className="p-6 sm:p-8">
            <h2 className="text-lg font-extrabold leading-snug text-slate-900 sm:text-xl">
              Câu {questionIdx + 1}: {currentQ.question}
            </h2>

            {/* Options A, B, C, D */}
            <div className="mt-6 space-y-3">
              {currentQ.options.map((opt, idx) => {
                const isSelected = selectedOption === idx;
                const isRightOption = idx === currentQ.correctIndex;

                let cardStyle =
                  'border-slate-200 bg-white hover:border-blue-300 hover:bg-blue-50/40 text-slate-800';
                let badgeStyle = 'bg-slate-100 text-slate-700';

                if (!confirmed && isSelected) {
                  cardStyle = 'border-[#0B4F8C] bg-blue-50 ring-2 ring-blue-100 text-slate-900';
                  badgeStyle = 'bg-[#0B4F8C] text-white';
                } else if (confirmed && isRightOption) {
                  cardStyle =
                    'border-emerald-500 bg-emerald-50 ring-2 ring-emerald-100 text-emerald-950';
                  badgeStyle = 'bg-emerald-600 text-white';
                } else if (confirmed && isSelected && !isRightOption) {
                  cardStyle = 'border-rose-400 bg-rose-50 ring-2 ring-rose-100 text-rose-950';
                  badgeStyle = 'bg-rose-600 text-white';
                } else if (confirmed) {
                  cardStyle = 'border-slate-200 bg-slate-50/60 text-slate-500 opacity-75';
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={confirmed}
                    onClick={() => setSelectedOption(idx)}
                    className={`flex w-full items-start gap-3.5 rounded-2xl border-2 p-4 text-left transition-all ${cardStyle} ${
                      confirmed ? 'cursor-default' : 'cursor-pointer'
                    }`}
                  >
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-sm font-extrabold ${badgeStyle}`}
                    >
                      {OPTION_LABELS[idx]}
                    </span>
                    <span className="flex-1 pt-0.5 text-sm font-semibold leading-relaxed sm:text-base">
                      {opt}
                    </span>
                    {confirmed && isRightOption && (
                      <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-emerald-600" />
                    )}
                    {confirmed && isSelected && !isRightOption && (
                      <XCircle className="mt-1 h-5 w-5 shrink-0 text-rose-600" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Feedback & Explanation Box */}
            {confirmed && (
              <div
                className={`mt-6 rounded-2xl border p-5 ${
                  isCorrectChoice
                    ? 'border-emerald-200 bg-emerald-50'
                    : 'border-rose-200 bg-rose-50'
                }`}
              >
                <div className="flex items-center gap-2 text-base font-extrabold">
                  {isCorrectChoice ? (
                    <>
                      <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                      <span className="text-emerald-800">Chính xác! Bạn trả lời đúng rồi.</span>
                    </>
                  ) : (
                    <>
                      <XCircle className="h-5 w-5 text-rose-600" />
                      <span className="text-rose-800">
                        Chưa chính xác! Đáp án đúng là phương án {OPTION_LABELS[currentQ.correctIndex]}.
                      </span>
                    </>
                  )}
                </div>

                <div className="mt-3 rounded-xl bg-white/90 p-4 text-sm leading-relaxed text-slate-700">
                  <div className="mb-1 flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#0B4F8C]">
                    <BookOpen className="h-3.5 w-3.5" />
                    Giải thích chi tiết
                  </div>
                  <p>{currentQ.explanation}</p>
                  {currentQ.reference && (
                    <div className="mt-2 text-xs font-bold text-emerald-700">
                      Căn cứ tham khảo: {currentQ.reference}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="mt-7 flex justify-end">
              {!confirmed ? (
                <button
                  type="button"
                  disabled={selectedOption === null}
                  onClick={handleConfirm}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0B4F8C] px-6 py-3.5 text-sm font-extrabold text-white shadow-sm transition-all hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
                >
                  <CheckCircle2 className="h-5 w-5" />
                  Xác nhận đáp án
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3.5 text-sm font-extrabold text-white shadow-sm transition-all hover:bg-emerald-700 cursor-pointer"
                >
                  {questionIdx + 1 < total ? 'Câu hỏi tiếp theo' : 'Xem kết quả tổng kết'}
                  <ArrowRight className="h-5 w-5" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // QUIZ SET SELECTOR VIEW
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-teal-700 via-emerald-600 to-[#0B4F8C] p-6 text-white shadow-lg sm:p-10">
        <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-emerald-100">
          <HelpCircle className="h-4 w-4" />
          Chuyên mục 4 • Học tập tương tác ABCD
        </div>
        <h1 className="mt-3 text-2xl font-extrabold sm:text-3xl">
          Câu hỏi tương tác – Trắc nghiệm kiến thức phòng, chống ma túy
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-emerald-50 sm:text-base">
          Chọn một bộ câu hỏi theo chủ đề và cấp độ khó. Mỗi câu hỏi gồm 4 phương án A, B, C, D; hệ
          thống tự động chấm điểm, thông báo đúng/sai và giải thích chi tiết ngay sau khi bạn xác
          nhận.
        </p>
      </div>

      {/* Difficulty Filter */}
      <div className="mt-8 flex flex-wrap items-center gap-2">
        <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
          Lọc cấp độ:
        </span>
        {(['Tất cả', 'Cơ bản', 'Trung bình', 'Nâng cao'] as const).map((diff) => (
          <button
            key={diff}
            type="button"
            onClick={() => setSelectedDifficulty(diff)}
            className={`rounded-full px-4 py-1.5 text-xs font-bold transition-all cursor-pointer ${
              selectedDifficulty === diff
                ? 'bg-[#0B4F8C] text-white shadow-sm'
                : 'bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-blue-50'
            }`}
          >
            {diff}
          </button>
        ))}
      </div>

      {/* Quiz Cards */}
      <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredSets.map((set) => {
          const record = bestScores[set.id];
          return (
            <div
              key={set.id}
              className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-emerald-300 hover:shadow-xl"
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`rounded-full border px-3 py-0.5 text-xs font-bold ${getDifficultyBadge(
                    set.difficulty
                  )}`}
                >
                  Cấp độ: {set.difficulty}
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500">
                  <Clock className="h-3.5 w-3.5" />~{set.estimatedMinutes} phút
                </span>
              </div>

              <h2 className="mt-4 text-lg font-extrabold text-slate-900">{set.title}</h2>
              <div className="mt-1 text-xs font-semibold text-emerald-700">
                Chủ đề: {set.topic}
              </div>
              <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600">
                {set.description}
              </p>

              <div className="mt-4 flex items-center justify-between rounded-xl bg-slate-50 px-3.5 py-2.5 text-xs">
                <span className="font-bold text-slate-700">{set.questions.length} câu hỏi ABCD</span>
                {record ? (
                  <span className="inline-flex items-center gap-1 font-bold text-emerald-700">
                    <Sparkles className="h-3.5 w-3.5" />
                    Cao nhất: {record.bestScore}/{record.total}
                  </span>
                ) : (
                  <span className="text-slate-400">Chưa làm bài</span>
                )}
              </div>

              <button
                type="button"
                disabled={set.questions.length === 0}
                onClick={() => startQuiz(set.id)}
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#0B4F8C] to-emerald-600 px-5 py-3 text-sm font-extrabold text-white shadow-sm transition-opacity hover:opacity-95 disabled:opacity-40 cursor-pointer"
              >
                Bắt đầu làm bài
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
