/**
 * ============================================================================
 * LOGIC TRANG XEM 1 VIDEO KÈM KHÓA CÂU HỎI CHỐNG TUA (assets/js/video-xem.js)
 * ============================================================================
 * Quy tắc hoạt động:
 * 1. Đọc ?id=... từ URL, nạp cấu hình video và danh sách câu hỏi từ JSON.
 * 2. Ban đầu chỉ hiện nội dung câu hỏi; ẩn A, B, C, D kèm thông báo & thanh tiến độ.
 * 3. Tính phần trăm THỰC SỰ ĐÃ XEM (không tính tua):
 *    - MP4: dùng video.played (TimeRanges) cộng dồn các khoảng đã phát + khoảng lưu sẵn.
 *    - YouTube: dùng YouTube IFrame Player API, mỗi giây đang phát ghi nhận giây vào Set.
 * 4. Ngưỡng lấy từ config.js (NGUONG_XEM_VIDEO), cho phép ghi đè bằng trường "nguongXem".
 * 5. Khi đủ ngưỡng -> mở khóa A, B, C, D. Bấm chọn đáp án -> hiện đúng/sai + giải thích.
 * 6. Lưu tiến độ xem & đáp án vào localStorage để tải lại trang không bị mất.
 */

const videoErrorBox = document.getElementById('videoErrorBox');
const videoContentWrap = document.getElementById('videoContentWrap');
const videoTitleEl = document.getElementById('videoTitle');
const videoDescEl = document.getElementById('videoDesc');
const videoSourceBadge = document.getElementById('videoSourceBadge');
const videoThresholdBadge = document.getElementById('videoThresholdBadge');
const playerFrame = document.getElementById('playerFrame');
const watchStatusText = document.getElementById('watchStatusText');
const watchPercentText = document.getElementById('watchPercentText');
const watchProgressFill = document.getElementById('watchProgressFill');
const watchThresholdMarker = document.getElementById('watchThresholdMarker');
const watchDetailText = document.getElementById('watchDetailText');
const resetProgressBtn = document.getElementById('resetProgressBtn');
const questionsContainer = document.getElementById('questionsContainer');
const quizScoreSummary = document.getElementById('quizScoreSummary');

// Trạng thái hiện tại của trang xem video
let currentVideoId = '';
let currentVideoData = null;
let watchThreshold = typeof NGUONG_XEM_VIDEO === 'number' ? NGUONG_XEM_VIDEO : 90;
let watchedPercent = 0;
let isUnlocked = false;
let answeredMap = {}; // { [questionIndex]: 'A' | 'B' | 'C' | 'D' }

// Dữ liệu chống tua cho YouTube và MP4
let ytPlayer = null;
let ytPollTimer = null;
let ytWatchedSet = new Set(); // Tập hợp các giây nguyên đã thực sự phát
let ytDuration = 0;
let ytLastSec = null;
let ytLastTickMs = 0;

let mp4SavedRanges = []; // Mảng các đoạn [start, end] đã phát từ các phiên trước
let mp4Duration = 0;

function getStorageKey() {
  return `vcd_video_progress_${currentVideoId}`;
}

function loadSavedState() {
  try {
    const raw = localStorage.getItem(getStorageKey());
    if (!raw) return;
    const saved = JSON.parse(raw);
    if (Array.isArray(saved.ytWatchedSeconds)) {
      ytWatchedSet = new Set(saved.ytWatchedSeconds);
    }
    if (Array.isArray(saved.mp4Ranges)) {
      mp4SavedRanges = saved.mp4Ranges;
    }
    if (typeof saved.duration === 'number' && saved.duration > 0) {
      ytDuration = saved.duration;
      mp4Duration = saved.duration;
    }
    if (typeof saved.percent === 'number') {
      watchedPercent = Math.min(100, Math.max(0, saved.percent));
    }
    if (saved.unlocked || watchedPercent >= watchThreshold) {
      isUnlocked = true;
    }
    if (saved.answers && typeof saved.answers === 'object') {
      answeredMap = saved.answers;
    }
  } catch (err) {
    console.warn('Không đọc được tiến độ video từ localStorage:', err);
  }
}

function saveState(durationVal) {
  try {
    const payload = {
      percent: Number(watchedPercent.toFixed(2)),
      unlocked: isUnlocked,
      duration: durationVal || ytDuration || mp4Duration || 0,
      ytWatchedSeconds: Array.from(ytWatchedSet),
      mp4Ranges: mp4SavedRanges,
      answers: answeredMap,
      updatedAt: new Date().toISOString(),
    };
    localStorage.setItem(getStorageKey(), JSON.stringify(payload));
  } catch (err) {
    console.warn('Không lưu được tiến độ video vào localStorage:', err);
  }
}

/**
 * Gộp các khoảng thời gian chồng lấn [start, end] và tính tổng số giây đã phát thực tế
 */
function mergeRanges(ranges) {
  if (!ranges.length) return [];
  const sorted = ranges
    .filter((r) => Array.isArray(r) && r.length === 2 && r[1] > r[0])
    .map((r) => [Number(r[0]), Number(r[1])])
    .sort((a, b) => a[0] - b[0]);

  if (!sorted.length) return [];
  const merged = [sorted[0]];
  for (let i = 1; i < sorted.length; i++) {
    const prev = merged[merged.length - 1];
    const curr = sorted[i];
    if (curr[0] <= prev[1] + 0.25) {
      prev[1] = Math.max(prev[1], curr[1]);
    } else {
      merged.push(curr);
    }
  }
  return merged;
}

function sumRangesSeconds(ranges) {
  return ranges.reduce((sum, [s, e]) => sum + Math.max(0, e - s), 0);
}

/**
 * Cập nhật giao diện thanh tiến độ và mở khóa câu hỏi nếu đủ ngưỡng
 */
function updateProgressUI(watchedSec = null, totalSec = null) {
  const wasUnlocked = isUnlocked;
  const pctDisplay = Math.min(100, Math.floor(watchedPercent));

  if (watchedPercent >= watchThreshold) {
    isUnlocked = true;
  }

  watchPercentText.textContent = `${pctDisplay}% / ${watchThreshold}%`;
  watchProgressFill.style.width = `${Math.min(100, watchedPercent)}%`;
  watchThresholdMarker.style.left = `${Math.min(100, watchThreshold)}%`;

  if (isUnlocked) {
    watchProgressFill.classList.add('unlocked');
    watchStatusText.textContent = `🎉 Bạn đã xem đủ ${watchThreshold}% video — Câu hỏi đã được mở khóa!`;
  } else {
    watchProgressFill.classList.remove('unlocked');
    watchStatusText.textContent = `🔒 Hãy xem video ít nhất ${watchThreshold}% để mở câu hỏi`;
  }

  if (watchedSec !== null && totalSec !== null && totalSec > 0) {
    const w = Math.min(Math.round(watchedSec), Math.round(totalSec));
    const t = Math.round(totalSec);
    watchDetailText.textContent = `Đã thực sự xem: ${w} giây / ${t} giây (không tính các đoạn tua bỏ qua).`;
  }

  // Nếu vừa chuyển từ khóa -> mở khóa, vẽ lại khu vực câu hỏi để hiện A, B, C, D
  if (!wasUnlocked && isUnlocked) {
    renderQuestions();
  }
}

/**
 * Cập nhật bảng tổng hợp số câu đã trả lời đúng
 */
function updateQuizSummary() {
  const questions = (currentVideoData && currentVideoData.cauHoi) || [];
  if (!questions.length || !isUnlocked) {
    quizScoreSummary.style.display = 'none';
    return;
  }
  const answeredCount = Object.keys(answeredMap).length;
  if (!answeredCount) {
    quizScoreSummary.style.display = 'none';
    return;
  }
  let correctCount = 0;
  questions.forEach((q, idx) => {
    const chosen = answeredMap[idx];
    const correct = String(q.dapAnDung || '').trim().toUpperCase();
    if (chosen && chosen === correct) correctCount += 1;
  });
  quizScoreSummary.style.display = 'inline-flex';
  quizScoreSummary.textContent = `Đã trả lời: ${answeredCount}/${questions.length} · Đúng: ${correctCount}`;
}

/**
 * Hiển thị danh sách câu hỏi đi kèm video:
 * - Nếu chưa đủ ngưỡng xem: chỉ hiện nội dung câu hỏi, ẩn A/B/C/D và hiện thông báo khóa.
 * - Nếu đã đủ ngưỡng xem: hiện các lựa chọn A/B/C/D; khi chọn thì hiện kết quả & giải thích.
 */
function renderQuestions() {
  const questions = (currentVideoData && currentVideoData.cauHoi) || [];
  if (!questions.length) {
    questionsContainer.innerHTML = `
      <div class="empty-state">
        Video này chưa có bộ câu hỏi trắc nghiệm đi kèm.
      </div>
    `;
    return;
  }

  questionsContainer.innerHTML = questions
    .map((q, idx) => {
      // Trạng thái ĐANG KHÓA: chỉ hiện nội dung câu hỏi, ẩn lựa chọn A, B, C, D
      if (!isUnlocked) {
        return `
          <article class="question-card">
            <p class="question-title">Câu ${idx + 1}: ${escapeHtml(q.noiDung)}</p>
            <div class="locked-notice">
              🔒 <strong>Hãy xem video ít nhất ${watchThreshold}% để mở câu hỏi</strong>
              (hiện tại đã xem ${Math.floor(watchedPercent)}%).
            </div>
          </article>
        `;
      }

      // Trạng thái ĐÃ MỞ KHÓA: hiện các lựa chọn A, B, C, D
      const options = normalizeQuestionOptions(q);
      const chosenKey = answeredMap[idx] || null;
      const correctKey = String(q.dapAnDung || '').trim().toUpperCase();

      const optionsHtml = Object.entries(options)
        .map(([key, text]) => {
          let cls = 'option-btn';
          if (chosenKey) {
            if (key === correctKey) cls += ' is-correct';
            else if (key === chosenKey && chosenKey !== correctKey) cls += ' is-wrong';
          }
          return `
            <button
              type="button"
              class="${cls}"
              data-q-index="${idx}"
              data-opt-key="${escapeHtml(key)}"
              ${chosenKey ? 'disabled' : ''}
            >
              <span class="option-key">${escapeHtml(key)}</span>
              <span>${escapeHtml(text)}</span>
            </button>
          `;
        })
        .join('');

      let feedbackHtml = '';
      if (chosenKey) {
        const isRight = chosenKey === correctKey;
        feedbackHtml = `
          <div class="explanation-box ${isRight ? 'correct' : 'wrong'}">
            <strong>${isRight ? '🎉 Chính xác!' : `❌ Chưa đúng! Đáp án đúng là ${escapeHtml(correctKey)}.`}</strong>
            ${q.giaiThich ? `<div style="margin-top: 6px;">${escapeHtml(q.giaiThich)}</div>` : ''}
          </div>
        `;
      }

      return `
        <article class="question-card">
          <p class="question-title">Câu ${idx + 1}: ${escapeHtml(q.noiDung)}</p>
          <div class="options-list">${optionsHtml}</div>
          ${feedbackHtml}
        </article>
      `;
    })
    .join('');

  // Gắn sự kiện chọn đáp án nếu đã mở khóa
  if (isUnlocked) {
    questionsContainer.querySelectorAll('.option-btn:not([disabled])').forEach((btn) => {
      btn.addEventListener('click', () => {
        const qIdx = Number(btn.getAttribute('data-q-index'));
        const key = btn.getAttribute('data-opt-key');
        answeredMap[qIdx] = key;
        saveState();
        renderQuestions();
      });
    });
  }

  updateQuizSummary();
}

function encodeRelMediaPath(relPath) {
  return String(relPath || '')
    .split('/')
    .map((seg) => (seg === '.' || seg === '..' ? seg : encodeURIComponent(seg)))
    .join('/');
}

/**
 * Khởi tạo trình phát video MP4/WebM và theo dõi chính xác bằng video.played (TimeRanges)
 */
function setupMp4Player(videoSrc) {
  playerFrame.innerHTML = '';
  const videoEl = document.createElement('video');
  videoEl.controls = true;
  videoEl.playsInline = true;
  videoEl.preload = 'metadata';
  // Tắt nút tải xuống trên thanh điều khiển trình phát và chặn chuột phải "Lưu video"
  videoEl.setAttribute('controlsList', 'nodownload');
  videoEl.disablePictureInPicture = true;
  videoEl.addEventListener('contextmenu', (e) => e.preventDefault());
  videoEl.src = encodeRelMediaPath(videoSrc);
  playerFrame.appendChild(videoEl);

  const syncMp4Progress = () => {
    if (!videoEl.duration || !Number.isFinite(videoEl.duration) || videoEl.duration <= 0) return;
    mp4Duration = videoEl.duration;

    // Đọc toàn bộ các đoạn thực sự đã phát từ video.played (TimeRanges)
    const currentPlayed = [];
    for (let i = 0; i < videoEl.played.length; i++) {
      currentPlayed.push([videoEl.played.start(i), videoEl.played.end(i)]);
    }

    // Gộp với các đoạn đã xem từ phiên trước (lưu trong localStorage)
    const combined = mergeRanges([...mp4SavedRanges, ...currentPlayed]);
    mp4SavedRanges = combined;

    const totalWatched = sumRangesSeconds(combined);
    watchedPercent = Math.min(100, (totalWatched / mp4Duration) * 100);

    updateProgressUI(totalWatched, mp4Duration);
    saveState(mp4Duration);
  };

  videoEl.addEventListener('loadedmetadata', () => {
    mp4Duration = videoEl.duration;
    const totalWatched = sumRangesSeconds(mp4SavedRanges);
    if (mp4Duration > 0 && totalWatched > 0) {
      watchedPercent = Math.min(100, (totalWatched / mp4Duration) * 100);
    }
    updateProgressUI(totalWatched, mp4Duration);
  });

  videoEl.addEventListener('timeupdate', syncMp4Progress);
  videoEl.addEventListener('pause', syncMp4Progress);
  videoEl.addEventListener('ended', syncMp4Progress);
}

/**
 * Nạp thư viện YouTube IFrame Player API và theo dõi từng giây đã thực sự phát
 */
function loadYouTubeApi() {
  return new Promise((resolve) => {
    if (window.YT && window.YT.Player) {
      resolve(window.YT);
      return;
    }
    const prevCallback = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      if (typeof prevCallback === 'function') prevCallback();
      resolve(window.YT);
    };

    if (!document.querySelector('script[src*="youtube.com/iframe_api"]')) {
      const script = document.createElement('script');
      script.src = 'https://www.youtube.com/iframe_api';
      document.head.appendChild(script);
    }
  });
}

async function setupYouTubePlayer(youtubeId) {
  playerFrame.innerHTML = '<div id="ytPlayerMount"></div>';
  const YT = await loadYouTubeApi();

  ytPlayer = new YT.Player('ytPlayerMount', {
    videoId: youtubeId,
    playerVars: {
      rel: 0,
      modestbranding: 1,
      playsinline: 1,
    },
    events: {
      onReady: (event) => {
        const d = event.target.getDuration();
        if (d > 0) {
          ytDuration = d;
          recalcYouTubeProgress();
        }
      },
      onStateChange: (event) => {
        if (event.data === YT.PlayerState.PLAYING) {
          ytLastSec = Math.floor(ytPlayer.getCurrentTime());
          ytLastTickMs = Date.now();
          startYouTubePolling();
        } else {
          stopYouTubePolling();
          if (event.data === YT.PlayerState.ENDED) {
            recalcYouTubeProgress();
          }
        }
      },
    },
  });
}

function startYouTubePolling() {
  stopYouTubePolling();
  ytPollTimer = window.setInterval(() => {
    if (!ytPlayer || typeof ytPlayer.getPlayerState !== 'function') return;
    if (ytPlayer.getPlayerState() !== window.YT.PlayerState.PLAYING) return;

    const duration = ytPlayer.getDuration();
    if (!duration || duration <= 0) return;
    ytDuration = duration;

    const nowMs = Date.now();
    const curSec = Math.floor(ytPlayer.getCurrentTime());
    const elapsedSec = (nowMs - ytLastTickMs) / 1000;

    // Chỉ ghi nhận giây đang thực sự phát (không cộng các giây bị tua nhảy cóc)
    if (curSec >= 0 && curSec < Math.ceil(duration)) {
      ytWatchedSet.add(curSec);
      // Nếu phát liên tục (không tua, chỉ trễ 1 giây do timer trình duyệt) thì bù 1 giây giữa
      if (ytLastSec !== null && curSec - ytLastSec === 2 && elapsedSec >= 1.4 && elapsedSec <= 2.8) {
        ytWatchedSet.add(curSec - 1);
      }
    }

    ytLastSec = curSec;
    ytLastTickMs = nowMs;
    recalcYouTubeProgress();
  }, 1000);
}

function stopYouTubePolling() {
  if (ytPollTimer) {
    clearInterval(ytPollTimer);
    ytPollTimer = null;
  }
}

function recalcYouTubeProgress() {
  const totalSec = Math.floor(ytDuration);
  if (totalSec <= 0) return;
  const watchedSec = ytWatchedSet.size;
  watchedPercent = Math.min(100, (watchedSec / totalSec) * 100);
  updateProgressUI(watchedSec, totalSec);
  saveState(ytDuration);
}

/**
 * Đặt lại tiến độ xem & đáp án của video hiện tại
 */
function resetVideoProgress() {
  if (!confirm('Bạn có muốn đặt lại toàn bộ tiến độ xem và câu trả lời của video này không?')) {
    return;
  }
  stopYouTubePolling();
  ytWatchedSet = new Set();
  mp4SavedRanges = [];
  watchedPercent = 0;
  isUnlocked = false;
  answeredMap = {};
  localStorage.removeItem(getStorageKey());
  updateProgressUI(0, ytDuration || mp4Duration || 0);
  renderQuestions();
  // Tải lại player để video.played cũng được làm mới sạch sẽ
  if (currentVideoData.nguon === 'mp4') {
    setupMp4Player(currentVideoData.duongDan);
  } else if (ytPlayer && typeof ytPlayer.seekTo === 'function') {
    ytPlayer.seekTo(0, true);
    ytPlayer.pauseVideo();
  }
}

function showError(msg) {
  videoErrorBox.textContent = msg;
  videoErrorBox.style.display = 'block';
  videoContentWrap.style.display = 'none';
}

async function initVideoWatchPage() {
  const params = new URLSearchParams(window.location.search);
  currentVideoId = (params.get('id') || '').trim();

  if (!currentVideoId) {
    showError('Thiếu tham số ?id=... trên địa chỉ trang. Vui lòng chọn video từ danh sách Video.');
    return;
  }

  try {
    const manifest = await loadManifest();
    const videos = (manifest.sections && manifest.sections.video) || [];
    const entry = videos.find((v) => v.id === currentVideoId);

    if (!entry) {
      showError(`Không tìm thấy video có mã "${currentVideoId}" trong danh sách nội dung.`);
      return;
    }

    // Nạp đầy đủ file .json cùng tên nếu có (chứa cauHoi, nguongXem, youtubeId/duongDan)
    if (entry.jsonPath) {
      const res = await fetch(entry.jsonPath, { cache: 'no-cache' });
      if (!res.ok) throw new Error(`Không tải được tệp câu hỏi ${entry.jsonPath}`);
      currentVideoData = await res.json();
      // Nếu file JSON không ghi duongDan nhưng có file MP4 cùng tên thì tự gán
      if (!currentVideoData.duongDan && entry.mediaPath) {
        currentVideoData.duongDan = entry.mediaPath;
      }
    } else {
      // Trường hợp chỉ có file .mp4/.webm không có .json câu hỏi
      currentVideoData = {
        title: entry.title,
        moTa: '',
        nguon: 'mp4',
        duongDan: entry.mediaPath || entry.path,
        cauHoi: [],
      };
    }

    // Áp dụng ngưỡng xem video: ưu tiên nguongXem của riêng video, nếu không có lấy từ config.js
    watchThreshold =
      typeof currentVideoData.nguongXem === 'number'
        ? Math.min(100, Math.max(1, currentVideoData.nguongXem))
        : (typeof NGUONG_XEM_VIDEO === 'number' ? NGUONG_XEM_VIDEO : 90);

    // Khôi phục tiến độ xem đã lưu trong localStorage
    loadSavedState();

    // Hiển thị thông tin video
    document.title = `${currentVideoData.title} - Vì Cộng Đồng Không Ma Túy`;
    videoTitleEl.textContent = currentVideoData.title;
    videoDescEl.textContent = currentVideoData.moTa || '';
    videoDescEl.style.display = currentVideoData.moTa ? 'block' : 'none';
    videoSourceBadge.textContent = currentVideoData.nguon === 'youtube' ? '📺 Nguồn: YouTube' : '🎞️ Nguồn: Video MP4';
    videoThresholdBadge.textContent = `Ngưỡng mở câu hỏi: ${watchThreshold}%`;

    videoContentWrap.style.display = 'block';
    updateProgressUI();
    renderQuestions();

    // Khởi chạy trình phát tương ứng
    if (currentVideoData.nguon === 'youtube' && currentVideoData.youtubeId) {
      setupYouTubePlayer(currentVideoData.youtubeId);
    } else if (currentVideoData.duongDan) {
      setupMp4Player(currentVideoData.duongDan);
    } else {
      showError('File cấu hình video thiếu "youtubeId" hoặc "duongDan".');
    }
  } catch (err) {
    showError(`Lỗi khi tải video: ${err.message}`);
  }
}

resetProgressBtn.addEventListener('click', resetVideoProgress);
document.addEventListener('DOMContentLoaded', initVideoWatchPage);
