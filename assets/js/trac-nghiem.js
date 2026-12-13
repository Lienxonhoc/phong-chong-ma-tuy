/**
 * ============================================================================
 * LOGIC TRANG TRẮC NGHIỆM KIẾN THỨC (assets/js/trac-nghiem.js)
 * ============================================================================
 * - Tải danh sách bộ đề .json từ manifest.json
 * - Cho phép chọn bộ đề, làm từng câu có phản hồi đúng/sai + giải thích ngay
 * - Hiển thị bảng tổng kết điểm cuối bài và cho làm lại
 */

const quizSelectionView = document.getElementById('quizSelectionView');
const quizPlayView = document.getElementById('quizPlayView');
const quizResultView = document.getElementById('quizResultView');
const quizListEl = document.getElementById('quizList');

const activeQuizTitleEl = document.getElementById('activeQuizTitle');
const quizBadgeEl = document.getElementById('quizBadge');
const questionCounterEl = document.getElementById('questionCounter');
const liveScoreEl = document.getElementById('liveScore');
const quizProgressFillEl = document.getElementById('quizProgressFill');
const questionBoxEl = document.getElementById('questionBox');
const nextQuestionBtn = document.getElementById('nextQuestionBtn');

const scoreCircleEl = document.getElementById('scoreCircle');
const resultHeadingEl = document.getElementById('resultHeading');
const resultRemarkEl = document.getElementById('resultRemark');
const resultSummaryListEl = document.getElementById('resultSummaryList');

let allQuizSets = [];
let currentQuizData = null;
let currentQuizItem = null;
let currentIndex = 0;
let score = 0;
let userAnswers = [];

function getLevelBadgeClass(capDo) {
  const level = normalizeVN(capDo || '');
  if (level.includes('nang cao')) return 'badge badge-purple';
  if (level.includes('trung binh')) return 'badge badge-amber';
  return 'badge badge-green';
}

function showView(viewName) {
  quizSelectionView.style.display = viewName === 'select' ? 'block' : 'none';
  quizPlayView.style.display = viewName === 'play' ? 'block' : 'none';
  quizResultView.style.display = viewName === 'result' ? 'block' : 'none';
}

/**
 * Tải nội dung một bộ đề và bắt đầu làm bài
 */
async function startQuiz(item) {
  try {
    const res = await fetch(item.path, { cache: 'no-cache' });
    if (!res.ok) throw new Error('Không thể tải file bộ đề.');
    const data = await res.json();

    if (!Array.isArray(data.cauHoi) || !data.cauHoi.length) {
      alert('Bộ đề này chưa có câu hỏi nào.');
      return;
    }

    currentQuizItem = item;
    currentQuizData = data;
    currentIndex = 0;
    score = 0;
    userAnswers = [];

    activeQuizTitleEl.textContent = data.title || item.title;
    quizBadgeEl.className = getLevelBadgeClass(data.capDo);
    quizBadgeEl.textContent = `Cấp độ: ${data.capDo || 'Cơ bản'}`;

    showView('play');
    renderCurrentQuestion();
  } catch (err) {
    alert(`Lỗi khi mở bộ đề: ${err.message}`);
  }
}

/**
 * Hiển thị câu hỏi hiện tại
 */
function renderCurrentQuestion() {
  const questions = currentQuizData.cauHoi;
  const q = questions[currentIndex];
  const options = normalizeQuestionOptions(q);
  const total = questions.length;

  questionCounterEl.textContent = `Câu ${currentIndex + 1} / ${total}`;
  liveScoreEl.textContent = `Điểm hiện tại: ${score}`;
  quizProgressFillEl.style.width = `${Math.round((currentIndex / total) * 100)}%`;
  nextQuestionBtn.style.display = 'none';

  const optionHtml = Object.entries(options)
    .map(
      ([key, text]) => `
      <button type="button" class="option-btn" data-key="${escapeHtml(key)}">
        <span class="option-key">${escapeHtml(key)}</span>
        <span>${escapeHtml(text)}</span>
      </button>
    `
    )
    .join('');

  questionBoxEl.innerHTML = `
    <p class="question-title">Câu ${currentIndex + 1}: ${escapeHtml(q.noiDung)}</p>
    <div class="options-list">${optionHtml}</div>
    <div id="answerFeedback"></div>
  `;

  // Xử lý khi học sinh bấm chọn một đáp án
  questionBoxEl.querySelectorAll('.option-btn').forEach((btn) => {
    btn.addEventListener('click', () => handleAnswerSelect(btn.getAttribute('data-key'), q));
  });
}

/**
 * Chấm điểm ngay khi người học chọn đáp án
 */
function handleAnswerSelect(chosenKey, question) {
  const correctKey = String(question.dapAnDung || '').trim().toUpperCase();
  const isCorrect = chosenKey === correctKey;

  if (isCorrect) score += 1;
  userAnswers.push({
    noiDung: question.noiDung,
    chosenKey,
    correctKey,
    isCorrect,
    giaiThich: question.giaiThich || '',
  });

  liveScoreEl.textContent = `Điểm hiện tại: ${score}`;
  quizProgressFillEl.style.width = `${Math.round(((currentIndex + 1) / currentQuizData.cauHoi.length) * 100)}%`;

  // Khóa toàn bộ nút và tô màu đáp án đúng / sai
  questionBoxEl.querySelectorAll('.option-btn').forEach((btn) => {
    btn.disabled = true;
    const key = btn.getAttribute('data-key');
    if (key === correctKey) {
      btn.classList.add('is-correct');
    } else if (key === chosenKey && !isCorrect) {
      btn.classList.add('is-wrong');
    }
  });

  // Hiện nhận xét và giải thích
  const feedbackEl = document.getElementById('answerFeedback');
  feedbackEl.innerHTML = `
    <div class="explanation-box ${isCorrect ? 'correct' : 'wrong'}">
      <strong>${isCorrect ? '🎉 Chính xác!' : `❌ Chưa đúng! Đáp án đúng là ${escapeHtml(correctKey)}.`}</strong>
      ${question.giaiThich ? `<div style="margin-top: 6px;">${escapeHtml(question.giaiThich)}</div>` : ''}
    </div>
  `;

  nextQuestionBtn.textContent =
    currentIndex + 1 < currentQuizData.cauHoi.length ? 'Câu tiếp theo →' : '📊 Xem bảng tổng kết';
  nextQuestionBtn.style.display = 'inline-flex';
}

/**
 * Hiện màn hình tổng kết điểm cuối bài
 */
function showResult() {
  const total = currentQuizData.cauHoi.length;
  const percent = Math.round((score / total) * 100);

  scoreCircleEl.textContent = `${score}/${total}`;
  resultHeadingEl.textContent = `Bạn đạt ${score}/${total} điểm (${percent}%)`;

  if (percent >= 90) {
    resultRemarkEl.textContent = 'Xuất sắc! Bạn nắm rất vững kiến thức và kỹ năng phòng, chống ma túy. Hãy chia sẻ điều này với bạn bè nhé!';
  } else if (percent >= 70) {
    resultRemarkEl.textContent = 'Làm rất tốt! Bạn đã hiểu phần lớn kiến thức quan trọng. Hãy xem lại những câu chưa đúng để nhớ chắc hơn.';
  } else {
    resultRemarkEl.textContent = 'Cố gắng thêm nhé! Bạn có thể xem lại phần giải thích bên dưới hoặc xem thêm chuyên mục Video và Văn bản rồi làm lại.';
  }

  resultSummaryListEl.innerHTML = `
    <h3 style="margin: 0 0 12px;">Chi tiết từng câu trả lời</h3>
    ${userAnswers
      .map(
        (ans, idx) => `
      <div class="alert ${ans.isCorrect ? 'alert-success' : 'alert-danger'}" style="margin-bottom: 10px;">
        <div><strong>Câu ${idx + 1}:</strong> ${escapeHtml(ans.noiDung)}</div>
        <div style="font-size: 0.9rem; margin-top: 4px;">
          Bạn chọn: <strong>${escapeHtml(ans.chosenKey)}</strong> ·
          Đáp án đúng: <strong>${escapeHtml(ans.correctKey)}</strong>
          ${ans.isCorrect ? ' ✅' : ' ❌'}
        </div>
        ${ans.giaiThich ? `<div style="font-size: 0.88rem; margin-top: 4px;">💡 ${escapeHtml(ans.giaiThich)}</div>` : ''}
      </div>
    `
      )
      .join('')}
  `;

  showView('result');
}

/**
 * Hiển thị lưới các bộ đề trắc nghiệm
 */
function renderQuizList() {
  if (!allQuizSets.length) {
    quizListEl.innerHTML = `
      <div class="empty-state" style="grid-column: 1 / -1;">
        <p>Chưa có bộ đề nào trong thư mục <code>content/trac-nghiem/</code>.</p>
      </div>
    `;
    return;
  }

  quizListEl.innerHTML = allQuizSets
    .map(
      (item, idx) => `
      <article class="card card-hover">
        <div class="doc-card-header">
          <span class="${getLevelBadgeClass(item.capDo)}">${escapeHtml(item.capDo || 'Cơ bản')}</span>
          <span style="font-size: 0.85rem; color: var(--text-muted);">${item.soCauHoi || 0} câu hỏi</span>
        </div>
        <h2 class="doc-title">${escapeHtml(item.title)}</h2>
        <p class="doc-summary">${escapeHtml(item.moTa || 'Bộ câu hỏi trắc nghiệm kiến thức phòng, chống ma túy.')}</p>
        <button type="button" class="btn btn-primary" data-start-quiz="${idx}">▶ Bắt đầu làm bài</button>
      </article>
    `
    )
    .join('');

  quizListEl.querySelectorAll('[data-start-quiz]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.getAttribute('data-start-quiz'));
      if (allQuizSets[idx]) startQuiz(allQuizSets[idx]);
    });
  });
}

async function initTracNghiemPage() {
  try {
    const manifest = await loadManifest();
    allQuizSets = (manifest.sections && manifest.sections['trac-nghiem']) || [];
    renderQuizList();

    // Hỗ trợ mở thẳng một bộ đề qua ?de=<id> (từ trang quản trị)
    const params = new URLSearchParams(window.location.search);
    const deId = params.get('de');
    if (deId) {
      const found = allQuizSets.find((q) => q.id === deId);
      if (found) startQuiz(found);
    }
  } catch (err) {
    quizListEl.innerHTML = `<div class="alert alert-danger" style="grid-column: 1 / -1;">${escapeHtml(err.message)}</div>`;
  }
}

nextQuestionBtn.addEventListener('click', () => {
  if (currentIndex + 1 < currentQuizData.cauHoi.length) {
    currentIndex += 1;
    renderCurrentQuestion();
  } else {
    showResult();
  }
});

document.getElementById('backToListBtn').addEventListener('click', () => showView('select'));
document.getElementById('chooseAnotherBtn').addEventListener('click', () => showView('select'));
document.getElementById('retryQuizBtn').addEventListener('click', () => {
  if (currentQuizItem) startQuiz(currentQuizItem);
});

document.addEventListener('DOMContentLoaded', initTracNghiemPage);
