/**
 * ============================================================================
 * TIỆN ÍCH DÙNG CHUNG CHO TOÀN WEBSITE (assets/js/main.js)
 * ============================================================================
 * - Bật/tắt menu trên điện thoại
 * - Đọc file content/manifest.json
 * - Định dạng kích thước file, ngày giờ, chuẩn hóa chuỗi tiếng Việt
 */

/**
 * Gắn sự kiện bật/tắt menu di động cho nút hamburger
 */
function initMobileMenu() {
  const toggleBtn = document.getElementById('navToggle');
  const mainNav = document.getElementById('mainNav');
  if (!toggleBtn || !mainNav) return;

  toggleBtn.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    toggleBtn.setAttribute('aria-expanded', String(isOpen));
  });

  // Đóng menu khi bấm vào một liên kết trên điện thoại
  mainNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('open');
      toggleBtn.setAttribute('aria-expanded', 'false');
    });
  });
}

/**
 * Tải dữ liệu từ content/manifest.json
 */
async function loadManifest() {
  const url = (typeof SITE_CONFIG !== 'undefined' && SITE_CONFIG.duongDanManifest)
    ? SITE_CONFIG.duongDanManifest
    : './content/manifest.json';

  // Thêm tham số tránh cache cũ khi vừa cập nhật nội dung
  const res = await fetch(url, { cache: 'no-cache' });
  if (!res.ok) {
    throw new Error(`Không tải được ${url} (mã lỗi ${res.status}). Hãy chạy "node scripts/build-manifest.js".`);
  }
  return await res.json();
}

/**
 * Định dạng dung lượng file sang KB / MB dễ đọc
 */
function formatFileSize(bytes) {
  if (!bytes || bytes <= 0) return '0 B';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

/**
 * Định dạng thời gian ISO sang giờ Việt Nam dễ đọc
 */
function formatDateTimeVN(isoStr) {
  if (!isoStr) return 'Chưa rõ';
  const date = new Date(isoStr);
  if (Number.isNaN(date.getTime())) return isoStr;
  return date.toLocaleString('vi-VN', {
    hour: '2-digit',
    minute: '2-digit',
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
}

/**
 * Thoát ký tự HTML đặc biệt để hiển thị nội dung an toàn
 */
function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Bỏ dấu tiếng Việt để tìm kiếm linh hoạt hơn (gõ không dấu vẫn tìm ra)
 */
function normalizeVN(str) {
  return String(str ?? '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd');
}

/**
 * Chuẩn hóa đối tượng lựa chọn A, B, C, D từ câu hỏi JSON
 * Hỗ trợ cả dạng luaChon: { A, B, C, D } lẫn mảng hoặc trường A, B, C, D rời.
 */
function normalizeQuestionOptions(question) {
  const keys = ['A', 'B', 'C', 'D'];
  const result = {};

  if (question && question.luaChon && !Array.isArray(question.luaChon)) {
    keys.forEach((k) => {
      if (question.luaChon[k] !== undefined) result[k] = question.luaChon[k];
    });
  } else if (question && Array.isArray(question.luaChon)) {
    keys.forEach((k, idx) => {
      if (question.luaChon[idx] !== undefined) result[k] = question.luaChon[idx];
    });
  } else if (question) {
    keys.forEach((k) => {
      if (question[k] !== undefined) result[k] = question[k];
    });
  }

  return result;
}

/**
 * Tự động cập nhật số liệu thống kê trên trang chủ nếu có
 */
async function initHomeCounts() {
  const countEls = document.querySelectorAll('[data-manifest-count]');
  if (!countEls.length) return;
  try {
    const manifest = await loadManifest();
    countEls.forEach((el) => {
      const key = el.getAttribute('data-manifest-count');
      const count = manifest.counts && typeof manifest.counts[key] === 'number'
        ? manifest.counts[key]
        : 0;
      const unit = el.getAttribute('data-unit') || 'mục';
      el.textContent = `${count} ${unit}`;
    });
  } catch (err) {
    console.warn('Chưa tải được manifest.json trên trang chủ:', err.message);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  initHomeCounts();
});
