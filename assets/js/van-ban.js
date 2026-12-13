/**
 * ============================================================================
 * LOGIC TRANG VĂN BẢN PHÁP LUẬT (assets/js/van-ban.js)
 * ============================================================================
 * Đọc danh sách văn bản từ manifest.json, hỗ trợ tìm kiếm, lọc theo loại văn bản,
 * mở xem PDF trực tiếp trong trình duyệt và mở liên kết nguồn chính thức.
 */

let allDocs = [];

const docSearchEl = document.getElementById('docSearch');
const docTypeFilterEl = document.getElementById('docTypeFilter');
const docListEl = document.getElementById('docList');
const docStatusEl = document.getElementById('docStatus');
const pdfPreviewWrap = document.getElementById('pdfPreviewWrap');
const pdfPreviewTitle = document.getElementById('pdfPreviewTitle');
const pdfPreviewFrame = document.getElementById('pdfPreviewFrame');
const pdfOpenTab = document.getElementById('pdfOpenTab');
const pdfCloseBtn = document.getElementById('pdfCloseBtn');

/**
 * Tạo danh sách tùy chọn bộ lọc theo loại văn bản hiện có
 */
function populateTypeFilter(docs) {
  const types = new Set();
  docs.forEach((doc) => {
    if (doc.loaiVanBan) types.add(doc.loaiVanBan);
  });

  // Giữ lại mục "Tất cả" và thêm các loại phát hiện được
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
 * Mở xem nhanh file PDF ngay trong trang
 */
function openPdfInline(title, filePath) {
  pdfPreviewTitle.textContent = title;
  pdfPreviewFrame.src = filePath;
  pdfOpenTab.href = filePath;
  pdfPreviewWrap.style.display = 'block';
  pdfPreviewWrap.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/**
 * Hiển thị danh sách văn bản sau khi lọc
 */
function renderDocs() {
  const keyword = normalizeVN(docSearchEl.value.trim());
  const selectedType = docTypeFilterEl.value;

  const filtered = allDocs.filter((doc) => {
    const matchType = selectedType === 'all' || doc.loaiVanBan === selectedType;
    if (!matchType) return false;

    if (!keyword) return true;
    const haystack = normalizeVN(
      `${doc.title || ''} ${doc.soHieu || ''} ${doc.coQuan || ''} ${doc.tomTat || ''} ${doc.loaiVanBan || ''}`
    );
    return haystack.includes(keyword);
  });

  docStatusEl.textContent = `Hiển thị ${filtered.length} / ${allDocs.length} văn bản.`;

  if (!filtered.length) {
    docListEl.innerHTML = `
      <div class="empty-state" style="grid-column: 1 / -1;">
        <p style="font-size: 1.05rem; margin-top: 0;">Không tìm thấy văn bản phù hợp với từ khóa đã nhập.</p>
        <p style="margin-bottom: 0;">Thử xóa bộ lọc hoặc tải thêm file <code>.pdf</code>, <code>.docx</code>, <code>.json</code> vào thư mục <code>content/van-ban/</code>.</p>
      </div>
    `;
    return;
  }

  docListEl.innerHTML = filtered
    .map((doc, idx) => {
      const badgeClass =
        doc.loaiVanBan === 'Luật' ? 'badge' :
        doc.loaiVanBan === 'Nghị định' ? 'badge badge-blue' :
        doc.loaiVanBan === 'Quyết định' ? 'badge badge-amber' :
        doc.type === 'pdf' ? 'badge badge-red' : 'badge badge-purple';

      const metaParts = [];
      if (doc.soHieu) metaParts.push(`<span><strong>Số hiệu:</strong> ${escapeHtml(doc.soHieu)}</span>`);
      if (doc.ngayBanHanh) metaParts.push(`<span><strong>Ban hành:</strong> ${escapeHtml(doc.ngayBanHanh)}</span>`);
      if (doc.coQuan) metaParts.push(`<span><strong>Cơ quan:</strong> ${escapeHtml(doc.coQuan)}</span>`);
      if (doc.type !== 'json') metaParts.push(`<span><strong>Định dạng:</strong> ${escapeHtml(doc.type.toUpperCase())} (${formatFileSize(doc.size)})</span>`);

      // Nút thao tác tùy theo loại file (.pdf, .docx hay .json có link nguồn)
      let actionHtml = '';
      if (doc.type === 'pdf') {
        actionHtml = `
          <a href="${escapeHtml(doc.path)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">📄 Mở xem PDF</a>
          <button type="button" class="btn btn-outline btn-sm" data-pdf-idx="${idx}">👁️ Xem nhanh tại đây</button>
          <a href="${escapeHtml(doc.path)}" download class="btn btn-outline btn-sm">⬇ Tải về</a>
        `;
      } else if (doc.type === 'docx' || doc.type === 'doc') {
        actionHtml = `
          <a href="${escapeHtml(doc.path)}" download class="btn btn-primary btn-sm">⬇ Tải tài liệu Word</a>
        `;
      } else if (doc.linkNguon) {
        actionHtml = `
          <a href="${escapeHtml(doc.linkNguon)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">🔗 Xem toàn văn tại nguồn chính thức</a>
        `;
      } else {
        actionHtml = `
          <a href="${escapeHtml(doc.path)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">📄 Xem dữ liệu</a>
        `;
      }

      return `
        <article class="card card-hover">
          <div class="doc-card-header">
            <span class="${badgeClass}">${escapeHtml(doc.loaiVanBan || 'Văn bản')}</span>
            <span style="font-size: 0.82rem; color: var(--text-muted);">${escapeHtml(doc.fileName)}</span>
          </div>
          <h2 class="doc-title">${escapeHtml(doc.title)}</h2>
          <div class="doc-meta-list">${metaParts.join('')}</div>
          <p class="doc-summary">${escapeHtml(doc.tomTat || 'Tài liệu đính kèm trực tiếp trong kho văn bản của nhà trường.')}</p>
          <div class="doc-actions">${actionHtml}</div>
        </article>
      `;
    })
    .join('');

  // Gắn sự kiện cho các nút "Xem nhanh tại đây" của file PDF
  docListEl.querySelectorAll('[data-pdf-idx]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const doc = filtered[Number(btn.getAttribute('data-pdf-idx'))];
      if (doc) openPdfInline(doc.title, doc.path);
    });
  });
}

async function initVanBanPage() {
  try {
    const manifest = await loadManifest();
    allDocs = (manifest.sections && manifest.sections['van-ban']) || [];
    populateTypeFilter(allDocs);
    renderDocs();
  } catch (err) {
    docListEl.innerHTML = `<div class="alert alert-danger" style="grid-column: 1 / -1;">${escapeHtml(err.message)}</div>`;
  }
}

docSearchEl.addEventListener('input', renderDocs);
docTypeFilterEl.addEventListener('change', renderDocs);
pdfCloseBtn.addEventListener('click', () => {
  pdfPreviewWrap.style.display = 'none';
  pdfPreviewFrame.src = 'about:blank';
});

document.addEventListener('DOMContentLoaded', initVanBanPage);
