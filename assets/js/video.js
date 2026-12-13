/**
 * ============================================================================
 * LOGIC TRANG DANH SÁCH VIDEO (assets/js/video.js)
 * ============================================================================
 * Đọc danh sách video từ manifest.json, hiển thị lưới thẻ video kèm ảnh thu nhỏ,
 * số câu hỏi và tiến độ đã xem lưu trong localStorage.
 */

const videoGridEl = document.getElementById('videoGrid');
const videoStatusEl = document.getElementById('videoStatus');

function encodeRelVideoPath(relPath) {
  return String(relPath || '')
    .split('/')
    .map((seg) => (seg === '.' || seg === '..' ? seg : encodeURIComponent(seg)))
    .join('/');
}

function getSavedProgress(videoId) {
  try {
    const raw = localStorage.getItem(`vcd_video_progress_${videoId}`);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

async function initVideoListPage() {
  try {
    const manifest = await loadManifest();
    const videos = (manifest.sections && manifest.sections.video) || [];

    videoStatusEl.textContent = `Hiện có ${videos.length} video tuyên truyền.`;

    if (!videos.length) {
      videoGridEl.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1;">
          <p>Chưa có video nào trong thư mục <code>content/video/</code>.</p>
          <p style="margin-bottom: 0;">Giáo viên có thể dùng công cụ tạo file JSON video ở <a href="./admin.html">Trang quản trị</a>.</p>
        </div>
      `;
      return;
    }

    videoGridEl.innerHTML = videos
      .map((video) => {
        const saved = getSavedProgress(video.id);
        const percent = saved && typeof saved.percent === 'number' ? Math.round(saved.percent) : 0;
        const threshold = typeof video.nguongXem === 'number' ? video.nguongXem : NGUONG_XEM_VIDEO;
        const isUnlocked = (saved && saved.unlocked) || percent >= threshold;

        const mp4Url = video.duongDan || video.mediaPath || '';
        const thumbHtml = video.thumbnail
          ? `<img src="${escapeHtml(video.thumbnail)}" alt="${escapeHtml(video.title)}" loading="lazy">`
          : video.nguon === 'mp4' && mp4Url
          ? `<video src="${escapeHtml(encodeRelVideoPath(mp4Url))}#t=1" muted preload="metadata" playsinline style="width:100%;height:100%;object-fit:cover;pointer-events:none;"></video>`
          : `<div style="color: #94a3b8; font-size: 3rem;">🎞️</div>`;

        return `
          <a href="./video-xem.html?id=${encodeURIComponent(video.id)}" class="card card-hover video-card">
            <div class="video-thumb">
              ${thumbHtml}
              <div class="video-play-icon" aria-hidden="true">▶</div>
            </div>
            <div class="video-card-body">
              <div style="display: flex; gap: 6px; flex-wrap: wrap;">
                <span class="badge badge-blue">${video.nguon === 'youtube' ? 'YouTube' : 'Video MP4'}</span>
                <span class="badge badge-purple">${video.soCauHoi || 0} câu hỏi</span>
                ${
                  isUnlocked
                    ? '<span class="badge badge-green">✓ Đã mở câu hỏi</span>'
                    : percent > 0
                    ? `<span class="badge badge-amber">Đã xem ${percent}%</span>`
                    : ''
                }
              </div>
              <h3>${escapeHtml(video.title)}</h3>
              ${
                video.moTa
                  ? `<p style="margin: 0; font-size: 0.9rem; color: var(--text-muted);">${escapeHtml(video.moTa)}</p>`
                  : ''
              }
              <div style="margin-top: auto; padding-top: 8px; font-size: 0.88rem; font-weight: 600; color: var(--primary);">
                Xem video & trả lời câu hỏi →
              </div>
            </div>
          </a>
        `;
      })
      .join('');
  } catch (err) {
    videoGridEl.innerHTML = `<div class="alert alert-danger" style="grid-column: 1 / -1;">${escapeHtml(err.message)}</div>`;
  }
}

document.addEventListener('DOMContentLoaded', initVideoListPage);
