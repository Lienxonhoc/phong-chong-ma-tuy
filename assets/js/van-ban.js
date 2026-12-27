/**
 * ============================================================================
 * LOGIC TRANG VĂN BẢN PHÁP LUẬT (assets/js/van-ban.js)
 * ============================================================================
 * - Đọc danh sách văn bản từ manifest.json
 * - Hỗ trợ tìm kiếm, lọc theo loại văn bản và trạng thái hiệu lực
 * - Mở xem PDF trực tiếp trong trình duyệt (mã hóa URL an toàn cho tên tiếng Việt)
 * - Bổ sung nút đánh dấu "Hết hiệu lực" và phím "Xóa văn bản đã hết hiệu lực"
 *   (xóa ngay khỏi danh sách hiển thị + hiện liên kết xóa vĩnh viễn từng tệp trên GitHub)
 */

const EXPIRED_STORAGE_KEY = 'vcd_van_ban_expired_override_v1';
const DELETED_STORAGE_KEY = 'vcd_van_ban_deleted_v1';

let allDocs = [];
let expiredOverrides = {}; // { [fileName]: true | false }
let deletedFiles = new Set();

const docSearchEl = document.getElementById('docSearch');
const docTypeFilterEl = document.getElementById('docTypeFilter');
const docStatusFilterEl = document.getElementById('docStatusFilter');
const deleteExpiredBtn = document.getElementById('deleteExpiredBtn');
const restoreDeletedBtn = document.getElementById('restoreDeletedBtn');
const docActionNoticeEl = document.getElementById('docActionNotice');

const docListEl = document.getElementById('docList');
const docStatusEl = document.getElementById('docStatus');
const pdfPreviewWrap = document.getElementById('pdfPreviewWrap');
const pdfPreviewTitle = document.getElementById('pdfPreviewTitle');
const pdfPreviewFrame = document.getElementById('pdfPreviewFrame');
const pdfFullscreenBtn = document.getElementById('pdfFullscreenBtn');
const pdfCloseBtn = document.getElementById('pdfCloseBtn');

function encodeRelativePath(relPath) {
  return String(relPath || '')
    .split('/')
    .map((seg) => (seg === '.' || seg === '..' ? seg : encodeURIComponent(seg)))
    .join('/');
}

function getGitHubDeleteUrl(fileName) {
  const repo =
    (typeof SITE_CONFIG !== 'undefined' && SITE_CONFIG.repoGitHub) ||
    'https://github.com/Lienxonhoc/phong-chong-ma-tuy';
  return `${repo}/delete/main/content/van-ban/${encodeURIComponent(fileName)}`;
}

function loadLocalDocState() {
  try {
    const rawExp = localStorage.getItem(EXPIRED_STORAGE_KEY);
    if (rawExp) expiredOverrides = JSON.parse(rawExp) || {};
    const rawDel = localStorage.getItem(DELETED_STORAGE_KEY);
    if (rawDel) deletedFiles = new Set(JSON.parse(rawDel) || []);
  } catch (err) {
    console.warn('Không đọc được trạng thái văn bản từ localStorage:', err);
  }
}

function saveLocalDocState() {
  try {
    localStorage.setItem(EXPIRED_STORAGE_KEY, JSON.stringify(expiredOverrides));
    localStorage.setItem(DELETED_STORAGE_KEY, JSON.stringify(Array.from(deletedFiles)));
  } catch (err) {
    console.warn('Không lưu được trạng thái văn bản:', err);
  }
}

/**
 * Xác định một văn bản có đang ở trạng thái hết hiệu lực hay không
 */
function isDocExpired(doc) {
  if (Object.prototype.hasOwnProperty.call(expiredOverrides, doc.fileName)) {
    return Boolean(expiredOverrides[doc.fileName]);
  }
  return Boolean(doc.hetHieuLuc);
}

/**
 * Tạo danh sách tùy chọn bộ lọc theo loại văn bản hiện có
 */
function populateTypeFilter(docs) {
  const types = new Set();
  docs.forEach((doc) => {
    if (doc.loaiVanBan) types.add(doc.loaiVanBan);
  });

  docTypeFilterEl.innerHTML = '<option value="all">Tất cả loại văn bản</option>';
  Array.from(types)
    .sort((a, b) => a.localeCompare(b, 'vi'))
    .forEach((type) => {
      const opt = document.createElement('option');
      opt.value = type;
      opt.textContent = type;
      docTypeFilterEl.appendChild(opt);
    });
}

/**
 * Mở xem trực tuyến file PDF (ẩn thanh công cụ tải xuống mặc định của trình duyệt)
 * hoặc file Word (.docx/.doc) qua Office Online ngay trong trang
 */
function openDocInline(doc) {
  const safePath = encodeRelativePath(doc.path);
  pdfPreviewTitle.textContent = doc.title;

  if (doc.type === 'docx' || doc.type === 'doc') {
    const fullUrl = new URL(safePath, window.location.href).href;
    pdfPreviewFrame.src =
      'https://view.officeapps.live.com/op/embed.aspx?src=' +
      encodeURIComponent(fullUrl);
  } else {
    // Thêm #toolbar=0&navpanes=0 để ẩn nút tải về / in của trình xem PDF mặc định
    pdfPreviewFrame.src = `${safePath}#toolbar=0&navpanes=0`;
  }

  pdfPreviewWrap.style.display = 'block';
  pdfPreviewWrap.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/**
 * Hiện thông báo kèm liên kết xóa vĩnh viễn từng tệp trên GitHub (tránh xóa nhầm cả thư mục)
 */
function showGitHubDeleteHelper(removedDocs) {
  if (!removedDocs.length) return;
  const linksHtml = removedDocs
    .map(
      (doc) => `
      <li style="margin: 6px 0;">
        <strong>${escapeHtml(doc.title)}</strong> (<code>${escapeHtml(doc.fileName)}</code>)
        — <a href="${escapeHtml(getGitHubDeleteUrl(doc.fileName))}" target="_blank" rel="noopener noreferrer" style="font-weight: 700; color: #991b1b;">🗑️ Xóa vĩnh viễn tệp này trên GitHub ↗</a>
      </li>
    `
    )
    .join('');

  docActionNoticeEl.className = 'alert alert-warning';
  docActionNoticeEl.innerHTML = `
    <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 10px;">
      <div>
        <strong>✅ Đã xóa ${removedDocs.length} văn bản hết hiệu lực khỏi danh sách hiển thị.</strong>
        <div style="margin-top: 6px; font-size: 0.9rem;">
          Vì website là trang tĩnh trên GitHub Pages, để xóa vĩnh viễn tệp cho tất cả người dùng khác (mà không xóa nhầm cả thư mục <code>content/van-ban</code>), giáo viên bấm liên kết từng tệp dưới đây rồi chọn <em>Commit changes</em> trên GitHub:
        </div>
        <ul style="margin: 8px 0 0 18px; padding: 0; font-size: 0.9rem;">${linksHtml}</ul>
      </div>
      <button type="button" id="closeDocNoticeBtn" class="btn btn-outline btn-sm">✕</button>
    </div>
  `;
  docActionNoticeEl.style.display = 'block';
  document.getElementById('closeDocNoticeBtn')?.addEventListener('click', () => {
    docActionNoticeEl.style.display = 'none';
  });
}

/**
 * Xóa toàn bộ văn bản đang ở trạng thái "Hết hiệu lực"
 */
function handleDeleteAllExpired() {
  const visibleDocs = allDocs.filter((d) => !deletedFiles.has(d.fileName));
  const expiredDocs = visibleDocs.filter((d) => isDocExpired(d));

  if (!expiredDocs.length) {
    docActionNoticeEl.className = 'alert alert-info';
    docActionNoticeEl.innerHTML = `
      <div style="display: flex; justify-content: space-between; align-items: center; gap: 10px;">
        <span>ℹ️ Hiện chưa có văn bản nào được đánh dấu <strong>Hết hiệu lực</strong>. Hãy bấm nút <strong>"⛔ Đánh dấu hết hiệu lực"</strong> trên văn bản cũ cần bỏ, sau đó bấm nút này để xóa.</span>
        <button type="button" id="closeDocNoticeBtn" class="btn btn-outline btn-sm">✕</button>
      </div>
    `;
    docActionNoticeEl.style.display = 'block';
    document.getElementById('closeDocNoticeBtn')?.addEventListener('click', () => {
      docActionNoticeEl.style.display = 'none';
    });
    return;
  }

  const ok = confirm(
    `Bạn có chắc muốn xóa ${expiredDocs.length} văn bản đã hết hiệu lực khỏi danh sách không?`
  );
  if (!ok) return;

  expiredDocs.forEach((doc) => deletedFiles.add(doc.fileName));
  saveLocalDocState();
  showGitHubDeleteHelper(expiredDocs);
  renderDocs();
}

/**
 * Hiển thị danh sách văn bản sau khi lọc
 */
function renderDocs() {
  const keyword = normalizeVN(docSearchEl.value.trim());
  const selectedType = docTypeFilterEl.value;
  const selectedStatus = docStatusFilterEl ? docStatusFilterEl.value : 'all';

  const visibleDocs = allDocs.filter((doc) => !deletedFiles.has(doc.fileName));
  const expiredCount = visibleDocs.filter((doc) => isDocExpired(doc)).length;

  // Cập nhật nút xóa văn bản hết hiệu lực & nút khôi phục
  if (deleteExpiredBtn) {
    deleteExpiredBtn.textContent =
      expiredCount > 0
        ? `🗑️ Xóa văn bản đã hết hiệu lực (${expiredCount})`
        : '🗑️ Xóa văn bản đã hết hiệu lực';
  }
  if (restoreDeletedBtn) {
    const deletedCount = allDocs.filter((d) => deletedFiles.has(d.fileName)).length;
    restoreDeletedBtn.style.display = deletedCount > 0 ? 'inline-flex' : 'none';
    restoreDeletedBtn.textContent = `↺ Khôi phục đã xóa (${deletedCount})`;
  }

  const filtered = visibleDocs.filter((doc) => {
    const expired = isDocExpired(doc);
    if (selectedStatus === 'active' && expired) return false;
    if (selectedStatus === 'expired' && !expired) return false;

    const matchType = selectedType === 'all' || doc.loaiVanBan === selectedType;
    if (!matchType) return false;

    if (!keyword) return true;
    const haystack = normalizeVN(
      `${doc.title || ''} ${doc.soHieu || ''} ${doc.coQuan || ''} ${doc.tomTat || ''} ${doc.loaiVanBan || ''}`
    );
    return haystack.includes(keyword);
  });

  docStatusEl.textContent = `Hiển thị ${filtered.length} / ${visibleDocs.length} văn bản${expiredCount > 0 ? ` (trong đó có ${expiredCount} văn bản hết hiệu lực)` : ''}.`;

  if (!filtered.length) {
    docListEl.innerHTML = `
      <div class="empty-state" style="grid-column: 1 / -1;">
        <p style="font-size: 1.05rem; margin-top: 0;">Không tìm thấy văn bản phù hợp.</p>
        <p style="margin-bottom: 0;">Thử xóa bộ lọc hoặc tải thêm file <code>.pdf</code>, <code>.docx</code>, <code>.json</code> vào thư mục <code>content/van-ban/</code>.</p>
      </div>
    `;
    return;
  }

  docListEl.innerHTML = filtered
    .map((doc, idx) => {
      const expired = isDocExpired(doc);
      const safePath = encodeRelativePath(doc.path);

      const badgeClass =
        doc.loaiVanBan === 'Luật' ? 'badge' :
        doc.loaiVanBan === 'Nghị định' ? 'badge badge-blue' :
        doc.loaiVanBan === 'Quyết định' ? 'badge badge-amber' :
        doc.type === 'pdf' ? 'badge badge-red' : 'badge badge-purple';

      const statusBadge = expired
        ? '<span class="badge badge-red">⛔ Đã hết hiệu lực</span>'
        : '<span class="badge badge-green">✓ Còn hiệu lực</span>';

      const metaParts = [];
      if (doc.soHieu) metaParts.push(`<span><strong>Số hiệu:</strong> ${escapeHtml(doc.soHieu)}</span>`);
      if (doc.ngayBanHanh) metaParts.push(`<span><strong>Ban hành:</strong> ${escapeHtml(doc.ngayBanHanh)}</span>`);
      if (doc.coQuan) metaParts.push(`<span><strong>Cơ quan:</strong> ${escapeHtml(doc.coQuan)}</span>`);
      if (doc.type !== 'json') metaParts.push(`<span><strong>Định dạng:</strong> ${escapeHtml(doc.type.toUpperCase())} (${formatFileSize(doc.size)})</span>`);

      let actionHtml = '';
      if (doc.type === 'pdf') {
        actionHtml = `
          <button type="button" class="btn btn-primary btn-sm" data-view-idx="${idx}">📄 Xem trực tuyến</button>
        `;
      } else if (doc.type === 'docx' || doc.type === 'doc') {
        actionHtml = `
          <button type="button" class="btn btn-primary btn-sm" data-view-idx="${idx}">📄 Xem trực tuyến</button>
        `;
      } else if (doc.linkNguon) {
        actionHtml = `
          <a href="${escapeHtml(doc.linkNguon)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">🔗 Xem toàn văn tại nguồn chính thức</a>
        `;
      } else {
        actionHtml = `
          <button type="button" class="btn btn-outline btn-sm" data-view-idx="${idx}">📄 Xem trực tuyến</button>
        `;
      }

      // Nút đánh dấu hết hiệu lực & nút xóa trực tiếp khi đã hết hiệu lực
      const lifecycleBtns = expired
        ? `
          <button type="button" class="btn btn-danger btn-sm" data-delete-single="${idx}">🗑️ Xóa văn bản này</button>
          <button type="button" class="btn btn-outline btn-sm" data-toggle-expired="${idx}">↺ Còn hiệu lực</button>
        `
        : `
          <button type="button" class="btn btn-outline btn-sm" data-toggle-expired="${idx}">⛔ Đánh dấu hết hiệu lực</button>
        `;

      return `
        <article class="card card-hover" style="${expired ? 'border-color: #fca5a5; background: #fffafb;' : ''}">
          <div class="doc-card-header">
            <div style="display: flex; gap: 6px; flex-wrap: wrap;">
              <span class="${badgeClass}">${escapeHtml(doc.loaiVanBan || 'Văn bản')}</span>
              ${statusBadge}
            </div>
            <span style="font-size: 0.8rem; color: var(--text-muted);">${escapeHtml(doc.fileName)}</span>
          </div>
          <h2 class="doc-title" style="${expired ? 'text-decoration: line-through; color: #7f1d1d;' : ''}">${escapeHtml(doc.title)}</h2>
          <div class="doc-meta-list">${metaParts.join('')}</div>
          <p class="doc-summary">${escapeHtml(doc.tomTat || 'Văn bản pháp luật đính kèm trực tiếp trong kho tài liệu của nhà trường.')}</p>
          <div class="doc-actions">${actionHtml}${lifecycleBtns}</div>
        </article>
      `;
    })
    .join('');

  // Gắn sự kiện xem trực tuyến tài liệu (chỉ xem online, không tải xuống)
  docListEl.querySelectorAll('[data-view-idx]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const doc = filtered[Number(btn.getAttribute('data-view-idx'))];
      if (doc) openDocInline(doc);
    });
  });

  // Gắn sự kiện đánh dấu Hết hiệu lực / Còn hiệu lực
  docListEl.querySelectorAll('[data-toggle-expired]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const doc = filtered[Number(btn.getAttribute('data-toggle-expired'))];
      if (!doc) return;
      expiredOverrides[doc.fileName] = !isDocExpired(doc);
      saveLocalDocState();
      renderDocs();
    });
  });

  // Gắn sự kiện xóa từng văn bản đã hết hiệu lực
  docListEl.querySelectorAll('[data-delete-single]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const doc = filtered[Number(btn.getAttribute('data-delete-single'))];
      if (!doc) return;
      if (!confirm(`Xóa văn bản đã hết hiệu lực "${doc.title}"?`)) return;
      deletedFiles.add(doc.fileName);
      saveLocalDocState();
      showGitHubDeleteHelper([doc]);
      renderDocs();
    });
  });
}

async function initVanBanPage() {
  loadLocalDocState();
  try {
    const manifest = await loadManifest();
    allDocs = (manifest.sections && manifest.sections['van-ban']) || [];
    populateTypeFilter(allDocs);
    renderDocs();

    // Hỗ trợ mở thẳng trình xem trực tuyến qua ?doc=<fileName>
    const params = new URLSearchParams(window.location.search);
    const reqDoc = params.get('doc');
    if (reqDoc) {
      const found = allDocs.find((d) => d.fileName === reqDoc || d.id === reqDoc);
      if (found) openDocInline(found);
    }
  } catch (err) {
    docListEl.innerHTML = `<div class="alert alert-danger" style="grid-column: 1 / -1;">${escapeHtml(err.message)}</div>`;
  }
}

if (pdfFullscreenBtn) {
  pdfFullscreenBtn.addEventListener('click', () => {
    if (!document.fullscreenElement) {
      pdfPreviewWrap.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.();
    }
  });
}

docSearchEl.addEventListener('input', renderDocs);
docTypeFilterEl.addEventListener('change', renderDocs);
if (docStatusFilterEl) docStatusFilterEl.addEventListener('change', renderDocs);
if (deleteExpiredBtn) deleteExpiredBtn.addEventListener('click', handleDeleteAllExpired);
if (restoreDeletedBtn) {
  restoreDeletedBtn.addEventListener('click', () => {
    deletedFiles.clear();
    saveLocalDocState();
    docActionNoticeEl.style.display = 'none';
    renderDocs();
  });
}
pdfCloseBtn.addEventListener('click', () => {
  pdfPreviewWrap.style.display = 'none';
  pdfPreviewFrame.src = 'about:blank';
});

document.addEventListener('DOMContentLoaded', initVanBanPage);
