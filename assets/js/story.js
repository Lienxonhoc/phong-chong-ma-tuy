/**
 * ============================================================================
 * LOGIC TRANG STORY / POWERPOINT (assets/js/story.js)
 * ============================================================================
 * - Quét danh sách file .pptx từ manifest.json
 * - Mở trình xem PowerPoint ngay trong trang qua Office Online Embed
 * - Cảnh báo rõ khi chạy ở localhost
 * - Hỗ trợ Toàn màn hình và Tải về dự phòng
 */

const localhostWarningEl = document.getElementById('localhostWarning');
const storyViewerBox = document.getElementById('storyViewerBox');
const viewerTitleEl = document.getElementById('viewerTitle');
const viewerFrameWrap = document.getElementById('viewerFrameWrap');
const officeIframe = document.getElementById('officeIframe');
const fullscreenBtn = document.getElementById('fullscreenBtn');
const downloadBtn = document.getElementById('downloadBtn');
const closeViewerBtn = document.getElementById('closeViewerBtn');
const storyStatusEl = document.getElementById('storyStatus');
const storyListEl = document.getElementById('storyList');

/**
 * Kiểm tra xem trang có đang chạy cục bộ (localhost / 127.0.0.1 / file:) hay không
 */
function isRunningLocally() {
  const host = window.location.hostname;
  return (
    window.location.protocol === 'file:' ||
    host === 'localhost' ||
    host === '127.0.0.1' ||
    host === '::1' ||
    host === ''
  );
}

/**
 * Mở một bài trình chiếu PowerPoint trong khung Office Online
 */
function openStoryViewer(item) {
  // Tạo địa chỉ công khai tuyệt đối từ đường dẫn tương đối rồi mã hóa URL
  const fullFileUrl = new URL(item.path, window.location.href).href;
  const officeEmbedUrl =
    'https://view.officeapps.live.com/op/embed.aspx?src=' +
    encodeURIComponent(fullFileUrl);

  viewerTitleEl.textContent = item.title;
  downloadBtn.href = item.path;
  downloadBtn.setAttribute('download', item.fileName);

  // Luôn gán đúng địa chỉ nhúng Office Online
  officeIframe.src = officeEmbedUrl;
  storyViewerBox.style.display = 'block';
  storyViewerBox.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/**
 * Bật chế độ toàn màn hình cho khung trình xem
 */
function toggleFullscreen() {
  const target = storyViewerBox;
  if (!document.fullscreenElement) {
    if (target.requestFullscreen) {
      target.requestFullscreen().catch((err) => {
        console.warn('Không bật được toàn màn hình:', err);
      });
    }
  } else if (document.exitFullscreen) {
    document.exitFullscreen();
  }
}

async function initStoryPage() {
  // Hiện thông báo khi đang chạy ở localhost
  if (isRunningLocally()) {
    localhostWarningEl.style.display = 'block';
  }

  try {
    const manifest = await loadManifest();
    const stories = (manifest.sections && manifest.sections.story) || [];

    storyStatusEl.textContent = `Hiện có ${stories.length} bài trình chiếu PowerPoint trong thư mục content/story/.`;

    if (!stories.length) {
      storyListEl.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1;">
          <p style="font-size: 1.15rem; font-weight: 700; color: var(--text); margin-top: 0;">
            Chưa có file PowerPoint (.pptx) nào trong thư mục <code>content/story/</code>
          </p>
          <p>
            Giáo viên chỉ cần tải file bài giảng <code>.pptx</code> (khuyến nghị dung lượng nhỏ hơn 10 MB) vào thư mục
            <code>content/story/</code> trên GitHub rồi đợi 1–2 phút, danh sách thẻ truyện sẽ tự động xuất hiện tại đây.
          </p>
          <a href="./admin.html" class="btn btn-outline btn-sm">⚙️ Xem hướng dẫn tại Trang quản trị</a>
        </div>
      `;
      return;
    }

    storyListEl.innerHTML = stories
      .map(
        (item, index) => `
        <article class="card card-hover" style="cursor: pointer;" data-story-index="${index}">
          <div class="doc-card-header">
            <span class="badge badge-amber">📊 PowerPoint (${escapeHtml(item.type.toUpperCase())})</span>
            <span style="font-size: 0.84rem; color: var(--text-muted);">${formatFileSize(item.size)}</span>
          </div>
          <h2 class="doc-title">${escapeHtml(item.title)}</h2>
          <p class="doc-summary" style="font-size: 0.9rem;">
            Tệp tin: <code>${escapeHtml(item.fileName)}</code><br>
            Bấm để mở trình chiếu trực tiếp bằng Office Online hoặc tải về máy.
          </p>
          <div class="doc-actions">
            <button type="button" class="btn btn-primary btn-sm" data-open-index="${index}">▶ Mở trình xem</button>
            <a href="${escapeHtml(item.path)}" download="${escapeHtml(item.fileName)}" class="btn btn-outline btn-sm" onclick="event.stopPropagation()">⬇ Tải về</a>
          </div>
        </article>
      `
      )
      .join('');

    // Bấm vào thẻ hoặc nút đều mở trình xem
    storyListEl.querySelectorAll('[data-story-index]').forEach((card) => {
      card.addEventListener('click', () => {
        const idx = Number(card.getAttribute('data-story-index'));
        if (stories[idx]) openStoryViewer(stories[idx]);
      });
    });

    // Nếu mở từ trang quản trị có kèm ?file=... thì tự động mở đúng bài đó
    const params = new URLSearchParams(window.location.search);
    const requestedFile = params.get('file');
    if (requestedFile) {
      const found = stories.find(
        (s) => s.id === requestedFile || s.fileName === requestedFile
      );
      if (found) openStoryViewer(found);
    }
  } catch (err) {
    storyListEl.innerHTML = `<div class="alert alert-danger" style="grid-column: 1 / -1;">${escapeHtml(err.message)}</div>`;
  }
}

fullscreenBtn.addEventListener('click', toggleFullscreen);
closeViewerBtn.addEventListener('click', () => {
  storyViewerBox.style.display = 'none';
  officeIframe.src = 'about:blank';
});

document.addEventListener('DOMContentLoaded', initStoryPage);
