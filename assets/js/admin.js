/**
 * ============================================================================
 * LOGIC TRANG QUẢN TRỊ NỘI DUNG (assets/js/admin.js)
 * ============================================================================
 * 1. Đọc manifest.json và liệt kê toàn bộ 4 nhóm thư mục kèm liên kết mở thẳng.
 * 2. Tìm kiếm chung across tất cả 4 nhóm, hiển thị số lượng và thời gian tạo manifest.
 * 3. Công cụ biểu mẫu tạo nhanh file .json câu hỏi cho video và tải về máy.
 */

const adminSearchEl = document.getElementById('adminSearch');
const manifestTimeEl = document.getElementById('manifestTime');
const adminGroupsEl = document.getElementById('adminGroups');

const countVanBanEl = document.getElementById('countVanBan');
const countStoryEl = document.getElementById('countStory');
const countVideoEl = document.getElementById('countVideo');
const countQuizEl = document.getElementById('countQuiz');

let manifestData = null;

function encodeRelPath(relPath) {
  return String(relPath || '')
    .split('/')
    .map((seg) => (seg === '.' || seg === '..' ? seg : encodeURIComponent(seg)))
    .join('/');
}

function getGitHubFileDeleteUrl(folder, fileName) {
  const repo =
    (typeof SITE_CONFIG !== 'undefined' && SITE_CONFIG.repoGitHub) ||
    'https://github.com/Lienxonhoc/phong-chong-ma-tuy';
  return `${repo}/delete/main/${folder}${encodeURIComponent(fileName)}`;
}

const GROUP_META = [
  {
    key: 'van-ban',
    title: '📜 1. Văn bản pháp luật',
    folder: 'content/van-ban/',
    pageUrl: './van-ban.html',
    getItemLink: (item) => {
      if (item.type === 'pdf' || item.type === 'docx' || item.type === 'doc') {
        return { href: `./van-ban.html?doc=${encodeURIComponent(item.fileName)}`, label: 'Xem trực tuyến', external: false };
      }
      if (item.linkNguon) return { href: item.linkNguon, label: 'Mở nguồn', external: true };
      return { href: './van-ban.html', label: 'Xem trên trang', external: false };
    },
  },
  {
    key: 'story',
    title: '📖 2. Story (PowerPoint)',
    folder: 'content/story/',
    pageUrl: './story.html',
    getItemLink: (item) => ({
      href: `./story.html?file=${encodeURIComponent(item.fileName)}`,
      label: 'Mở trình xem Office',
      external: false,
    }),
  },
  {
    key: 'video',
    title: '🎬 3. Video tuyên truyền',
    folder: 'content/video/',
    pageUrl: './video.html',
    getItemLink: (item) => ({
      href: `./video-xem.html?id=${encodeURIComponent(item.id)}`,
      label: 'Mở trang xem video',
      external: false,
    }),
  },
  {
    key: 'trac-nghiem',
    title: '✅ 4. Trắc nghiệm kiến thức',
    folder: 'content/trac-nghiem/',
    pageUrl: './trac-nghiem.html',
    getItemLink: (item) => ({
      href: `./trac-nghiem.html?de=${encodeURIComponent(item.id)}`,
      label: 'Làm bộ đề này',
      external: false,
    }),
  },
];

function renderAdminGroups() {
  if (!manifestData) return;
  const keyword = normalizeVN(adminSearchEl.value.trim());

  adminGroupsEl.innerHTML = GROUP_META.map((group) => {
    const items = (manifestData.sections && manifestData.sections[group.key]) || [];
    const filtered = items.filter((item) => {
      if (!keyword) return true;
      const text = normalizeVN(`${item.title || ''} ${item.fileName || ''} ${item.soHieu || ''} ${item.capDo || ''}`);
      return text.includes(keyword);
    });

    const listHtml = filtered.length
      ? `<ul class="admin-group-list">
          ${filtered
            .map((item) => {
              const link = group.getItemLink(item);
              const targetAttr = link.external ? ' target="_blank" rel="noopener noreferrer"' : '';
              return `
                <li class="admin-item">
                  <div class="admin-item-info">
                    <a href="${escapeHtml(link.href)}"${targetAttr} class="admin-item-title">${escapeHtml(item.title)}</a>
                    <span class="admin-item-meta">
                      ${escapeHtml(item.fileName)} · ${formatFileSize(item.size)}
                      ${item.soCauHoi ? ` · ${item.soCauHoi} câu hỏi` : ''}
                    </span>
                  </div>
                  <div style="display: flex; gap: 6px; flex-wrap: wrap;">
                    <a href="${escapeHtml(link.href)}"${targetAttr} class="btn btn-outline btn-sm">${escapeHtml(link.label)} →</a>
                    <a href="${escapeHtml(getGitHubFileDeleteUrl(group.folder, item.fileName))}" target="_blank" rel="noopener noreferrer" class="btn btn-danger btn-sm" title="Mở trang xóa riêng tệp này trên GitHub">🗑️ Xóa tệp</a>
                  </div>
                </li>
              `;
            })
            .join('')}
        </ul>`
      : `<div class="empty-state" style="padding: 20px;">
          ${items.length ? 'Không có mục nào khớp từ khóa tìm kiếm.' : `Chưa có tệp nào trong <code>${group.folder}</code>.`}
        </div>`;

    return `
      <section class="card">
        <div style="display: flex; justify-content: space-between; align-items: center; gap: 10px; margin-bottom: 14px; flex-wrap: wrap;">
          <div>
            <h2 style="margin: 0; font-size: 1.15rem;">${group.title}</h2>
            <span style="font-size: 0.82rem; color: var(--text-muted);">Thư mục: <code>${group.folder}</code></span>
          </div>
          <span class="badge">${filtered.length} / ${items.length} mục</span>
        </div>
        ${listHtml}
      </section>
    `;
  }).join('');
}

async function initAdminPage() {
  try {
    manifestData = await loadManifest();
    manifestTimeEl.textContent = `Cập nhật manifest: ${formatDateTimeVN(manifestData.generatedAt)}`;

    const c = manifestData.counts || {};
    countVanBanEl.textContent = `${c['van-ban'] || 0} mục`;
    countStoryEl.textContent = `${c.story || 0} mục`;
    countVideoEl.textContent = `${c.video || 0} mục`;
    countQuizEl.textContent = `${c['trac-nghiem'] || 0} mục`;

    renderAdminGroups();
  } catch (err) {
    manifestTimeEl.textContent = 'Lỗi tải manifest.json';
    adminGroupsEl.innerHTML = `<div class="alert alert-danger" style="grid-column: 1 / -1;">${escapeHtml(err.message)}</div>`;
  }
}

adminSearchEl.addEventListener('input', renderAdminGroups);

/* ============================================================================
 * CÔNG CỤ TẠO FILE .JSON CÂU HỎI CHO VIDEO
 * ============================================================================ */
const videoJsonForm = document.getElementById('videoJsonForm');
const vjTitle = document.getElementById('vjTitle');
const vjSource = document.getElementById('vjSource');
const vjYoutubeWrap = document.getElementById('vjYoutubeWrap');
const vjYoutube = document.getElementById('vjYoutube');
const vjMp4Wrap = document.getElementById('vjMp4Wrap');
const vjMp4Path = document.getElementById('vjMp4Path');
const vjThreshold = document.getElementById('vjThreshold');
const vjFileName = document.getElementById('vjFileName');
const vjDesc = document.getElementById('vjDesc');
const questionEditors = document.getElementById('questionEditors');
const addQuestionBtn = document.getElementById('addQuestionBtn');
const copyJsonBtn = document.getElementById('copyJsonBtn');
const jsonPreview = document.getElementById('jsonPreview');

let editorQuestions = [
  {
    noiDung: '',
    A: '',
    B: '',
    C: '',
    D: '',
    dapAnDung: 'A',
    giaiThich: '',
  },
];

/**
 * Tự động tách YouTube ID nếu giáo viên dán cả đường dẫn đầy đủ
 */
function extractYouTubeId(input) {
  const val = String(input || '').trim();
  if (!val) return '';
  const match = val.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/);
  return match ? match[1] : val;
}

/**
 * Tạo slug tên file an toàn từ tiêu đề tiếng Việt
 */
function slugifyFileName(str) {
  return normalizeVN(str)
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'video-tuyen-truyen';
}

function buildVideoJsonObject() {
  const nguon = vjSource.value;
  const obj = {
    title: vjTitle.value.trim() || 'Tiêu đề video tuyên truyền',
    moTa: vjDesc.value.trim(),
    nguon,
  };

  if (nguon === 'youtube') {
    obj.youtubeId = extractYouTubeId(vjYoutube.value);
  } else {
    obj.duongDan = vjMp4Path.value.trim() || `./content/video/${slugifyFileName(obj.title)}.mp4`;
  }

  const th = Number(vjThreshold.value);
  if (vjThreshold.value !== '' && Number.isFinite(th) && th >= 1 && th <= 100) {
    obj.nguongXem = Math.round(th);
  }

  obj.cauHoi = editorQuestions.map((q) => ({
    noiDung: q.noiDung.trim(),
    luaChon: {
      A: q.A.trim(),
      B: q.B.trim(),
      C: q.C.trim(),
      D: q.D.trim(),
    },
    dapAnDung: q.dapAnDung || 'A',
    giaiThich: q.giaiThich.trim(),
  }));

  return obj;
}

function updateJsonPreview() {
  const jsonText = JSON.stringify(buildVideoJsonObject(), null, 2);
  jsonPreview.textContent = jsonText;
}

function renderQuestionEditors() {
  questionEditors.innerHTML = editorQuestions
    .map(
      (q, idx) => `
      <div class="question-editor-block" data-editor-idx="${idx}">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
          <strong>Câu hỏi ${idx + 1}</strong>
          ${
            editorQuestions.length > 1
              ? `<button type="button" class="btn btn-danger btn-sm" data-remove-q="${idx}">✕ Xóa</button>`
              : ''
          }
        </div>
        <div class="form-grid">
          <div class="form-field full">
            <label>Nội dung câu hỏi *</label>
            <input type="text" class="input" data-field="noiDung" value="${escapeHtml(q.noiDung)}" placeholder="Nhập câu hỏi kiểm tra...">
          </div>
          <div class="form-field">
            <label>Lựa chọn A *</label>
            <input type="text" class="input" data-field="A" value="${escapeHtml(q.A)}" placeholder="Đáp án A">
          </div>
          <div class="form-field">
            <label>Lựa chọn B *</label>
            <input type="text" class="input" data-field="B" value="${escapeHtml(q.B)}" placeholder="Đáp án B">
          </div>
          <div class="form-field">
            <label>Lựa chọn C *</label>
            <input type="text" class="input" data-field="C" value="${escapeHtml(q.C)}" placeholder="Đáp án C">
          </div>
          <div class="form-field">
            <label>Lựa chọn D *</label>
            <input type="text" class="input" data-field="D" value="${escapeHtml(q.D)}" placeholder="Đáp án D">
          </div>
          <div class="form-field">
            <label>Đáp án đúng *</label>
            <select class="select" data-field="dapAnDung">
              ${['A', 'B', 'C', 'D']
                .map((k) => `<option value="${k}" ${q.dapAnDung === k ? 'selected' : ''}>Đáp án ${k}</option>`)
                .join('')}
            </select>
          </div>
          <div class="form-field">
            <label>Giải thích (hiện sau khi học sinh trả lời)</label>
            <input type="text" class="input" data-field="giaiThich" value="${escapeHtml(q.giaiThich)}" placeholder="Giải thích ngắn gọn lý do đúng...">
          </div>
        </div>
      </div>
    `
    )
    .join('');

  questionEditors.querySelectorAll('.question-editor-block').forEach((block) => {
    const idx = Number(block.getAttribute('data-editor-idx'));
    block.querySelectorAll('[data-field]').forEach((input) => {
      const handler = () => {
        const field = input.getAttribute('data-field');
        editorQuestions[idx][field] = input.value;
        updateJsonPreview();
      };
      input.addEventListener('input', handler);
      input.addEventListener('change', handler);
    });
  });

  questionEditors.querySelectorAll('[data-remove-q]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.getAttribute('data-remove-q'));
      editorQuestions.splice(idx, 1);
      renderQuestionEditors();
      updateJsonPreview();
    });
  });
}

vjSource.addEventListener('change', () => {
  const isYt = vjSource.value === 'youtube';
  vjYoutubeWrap.style.display = isYt ? 'flex' : 'none';
  vjMp4Wrap.style.display = isYt ? 'none' : 'flex';
  updateJsonPreview();
});

[vjTitle, vjYoutube, vjMp4Path, vjThreshold, vjDesc].forEach((el) => {
  el.addEventListener('input', updateJsonPreview);
});

addQuestionBtn.addEventListener('click', () => {
  editorQuestions.push({ noiDung: '', A: '', B: '', C: '', D: '', dapAnDung: 'A', giaiThich: '' });
  renderQuestionEditors();
  updateJsonPreview();
});

videoJsonForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const dataObj = buildVideoJsonObject();
  const jsonString = JSON.stringify(dataObj, null, 2) + '\n';
  const rawName = vjFileName.value.trim() || slugifyFileName(dataObj.title);
  const fileName = rawName.endsWith('.json') ? rawName : `${rawName}.json`;

  const blob = new Blob([jsonString], { type: 'application/json;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
});

copyJsonBtn.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(jsonPreview.textContent);
    copyJsonBtn.textContent = '✓ Đã sao chép!';
    setTimeout(() => { copyJsonBtn.textContent = '📋 Sao chép JSON'; }, 1500);
  } catch {
    alert('Không thể sao chép tự động, vui lòng bôi đen khung xem trước JSON.');
  }
});

document.addEventListener('DOMContentLoaded', () => {
  initAdminPage();
  renderQuestionEditors();
  updateJsonPreview();
});
