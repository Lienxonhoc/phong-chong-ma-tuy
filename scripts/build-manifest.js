/**
 * ============================================================================
 * SCRIPT TỰ ĐỘNG QUÉT THƯ MỤC NỘI DUNG (scripts/build-manifest.js)
 * ============================================================================
 * Chức năng:
 *   Quét 4 thư mục trong content/ gồm: van-ban, story, video, trac-nghiem
 *   và tạo ra file content/manifest.json để các trang HTML tĩnh đọc bằng fetch().
 *
 * Cách chạy trên máy:
 *   node scripts/build-manifest.js
 *
 * Lưu ý: Chỉ sử dụng thư viện có sẵn của Node.js (fs, path), không cần npm install.
 */

const fs = require('fs');
const path = require('path');

// Đường dẫn thư mục gốc dự án và thư mục content/
const ROOT_DIR = path.resolve(__dirname, '..');
const CONTENT_DIR = path.join(ROOT_DIR, 'content');
const OUTPUT_FILE = path.join(CONTENT_DIR, 'manifest.json');

// Định nghĩa 4 chuyên mục và các đuôi file hợp lệ cho mỗi chuyên mục
const SECTIONS = {
  'van-ban': {
    label: 'Văn bản pháp luật',
    extensions: ['.pdf', '.docx', '.doc', '.json'],
  },
  'story': {
    label: 'Story (PowerPoint)',
    extensions: ['.pptx', '.ppt'],
  },
  'video': {
    label: 'Video tuyên truyền',
    extensions: ['.mp4', '.webm', '.json'],
  },
  'trac-nghiem': {
    label: 'Trắc nghiệm kiến thức',
    extensions: ['.json'],
  },
};

/**
 * Chuyển tên file (không đuôi) thành tiêu đề dễ đọc.
 * Ví dụ: "luat-phong-chong-ma-tuy" -> "Luat phong chong ma tuy"
 */
function fileNameToTitle(fileName) {
  const base = path.parse(fileName).name.normalize('NFC');
  const cleaned = base.replace(/[_]+/g, ' — ').replace(/[-]+/g, ' ').replace(/\s+/g, ' ').trim();
  if (!cleaned) return base;
  return cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
}

/**
 * Đọc file JSON an toàn (tránh crash nếu giáo viên lỡ gõ sai dấu phẩy)
 */
function readJsonSafe(filePath) {
  try {
    const raw = fs.readFileSync(filePath, 'utf8');
    // Bỏ ký tự BOM nếu có (hay gặp khi lưu bằng Notepad trên Windows)
    const cleaned = raw.replace(/^\uFEFF/, '');
    return JSON.parse(cleaned);
  } catch (err) {
    console.warn(`[CẢNH BÁO] Không đọc được JSON hợp lệ tại: ${filePath}`);
    console.warn(`           Chi tiết: ${err.message}`);
    return null;
  }
}

/**
 * Chuẩn hóa đường dẫn tương đối kiểu web (./content/...) dùng dấu gạch chéo "/"
 */
function toRelativeWebPath(absPath) {
  const rel = path.relative(ROOT_DIR, absPath).split(path.sep).join('/');
  return './' + rel;
}

/**
 * Tự động suy đoán loại văn bản từ số hiệu hoặc tiêu đề (nếu file JSON không ghi rõ)
 */
function inferDocCategory(meta, fileName, ext) {
  if (meta && meta.loaiVanBan) return meta.loaiVanBan;
  const text = `${meta?.title || ''} ${meta?.soHieu || ''} ${fileName}`.toLowerCase();
  if (text.includes('luật') || text.includes('qh1') || text.includes('luat')) return 'Luật';
  if (text.includes('nghị định') || text.includes('nđ-cp') || text.includes('nghi-dinh')) return 'Nghị định';
  if (text.includes('quyết định') || text.includes('qđ-ttg') || text.includes('quyet-dinh')) return 'Quyết định';
  if (text.includes('thông tư') || text.includes('tt-') || text.includes('thong-tu')) return 'Thông tư';
  if (ext === '.pdf') return 'Tài liệu PDF';
  if (ext === '.docx' || ext === '.doc') return 'Tài liệu Word';
  return 'Văn bản khác';
}

/**
 * Quét một thư mục con trong content/
 */
function scanSection(sectionKey, config) {
  const dirPath = path.join(CONTENT_DIR, sectionKey);

  // Đảm bảo đường dẫn là thư mục hợp lệ (tránh lỗi nếu lỡ tạo nhầm tệp cùng tên)
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
    return [];
  }
  if (!fs.statSync(dirPath).isDirectory()) {
    console.warn(`[CẢNH BÁO] "${dirPath}" không phải là thư mục. Bỏ qua mục ${sectionKey}.`);
    return [];
  }

  const entries = fs.readdirSync(dirPath, { withFileTypes: true });
  const files = entries
    .filter((entry) => entry.isFile())
    .filter((entry) => !entry.name.startsWith('.') && entry.name.toLowerCase() !== 'readme.md')
    .filter((entry) => {
      const ext = path.extname(entry.name).toLowerCase();
      return config.extensions.includes(ext);
    })
    .sort((a, b) => a.name.localeCompare(b.name, 'vi', { numeric: true }));

  // Xử lý đặc biệt cho thư mục video: ghép cặp file .mp4/.webm với file .json cùng tên
  if (sectionKey === 'video') {
    return buildVideoItems(dirPath, files);
  }

  return files.map((entry) => {
    const absPath = path.join(dirPath, entry.name);
    const stat = fs.statSync(absPath);
    const ext = path.extname(entry.name).toLowerCase();
    const id = path.parse(entry.name).name;
    const relPath = toRelativeWebPath(absPath);

    const item = {
      id,
      fileName: entry.name,
      title: fileNameToTitle(entry.name),
      type: ext.replace('.', ''),
      size: stat.size,
      path: relPath,
    };

    // Đọc thêm thông tin từ file .json nếu có
    if (ext === '.json') {
      const data = readJsonSafe(absPath);
      if (data) {
        if (data.title) item.title = data.title;

        if (sectionKey === 'van-ban') {
          item.soHieu = data.soHieu || '';
          item.ngayBanHanh = data.ngayBanHanh || '';
          item.coQuan = data.coQuan || '';
          item.tomTat = data.tomTat || '';
          item.linkNguon = data.linkNguon || '';
          item.loaiVanBan = inferDocCategory(data, entry.name, ext);
          const statusRaw = String(data.trangThai || '').toLowerCase();
          item.hetHieuLuc = Boolean(data.hetHieuLuc) || statusRaw.includes('hết hiệu lực') || statusRaw.includes('het hieu luc');
          item.trangThai = item.hetHieuLuc ? 'Hết hiệu lực' : (data.trangThai || 'Còn hiệu lực');
        }

        if (sectionKey === 'trac-nghiem') {
          item.capDo = data.capDo || 'Cơ bản';
          item.moTa = data.moTa || '';
          item.soCauHoi = Array.isArray(data.cauHoi) ? data.cauHoi.length : 0;
        }
      }
    } else if (sectionKey === 'van-ban') {
      item.loaiVanBan = inferDocCategory(null, entry.name, ext);
      const lowerName = entry.name.toLowerCase();
      item.hetHieuLuc = lowerName.includes('het-hieu-luc') || lowerName.includes('hết hiệu lực');
      item.trangThai = item.hetHieuLuc ? 'Hết hiệu lực' : 'Còn hiệu lực';
    }

    return item;
  });
}

/**
 * Xử lý riêng cho thư mục content/video/:
 * - Nếu có cả video.mp4 và video.json thì gộp thành 1 mục duy nhất (tránh hiện 2 thẻ trùng nhau)
 * - Nếu chỉ có video.json (nguồn YouTube hoặc trỏ tới MP4) thì dùng thông tin trong JSON
 * - Nếu chỉ có video.mp4/.webm (chưa có JSON câu hỏi) thì vẫn hiển thị để xem bình thường
 */
function buildVideoItems(dirPath, files) {
  const byId = new Map();

  for (const entry of files) {
    const absPath = path.join(dirPath, entry.name);
    const stat = fs.statSync(absPath);
    const ext = path.extname(entry.name).toLowerCase();
    const id = path.parse(entry.name).name;
    const relPath = toRelativeWebPath(absPath);

    if (!byId.has(id)) {
      byId.set(id, {
        id,
        jsonFile: null,
        mediaFile: null,
      });
    }

    const bucket = byId.get(id);
    if (ext === '.json') {
      bucket.jsonFile = { fileName: entry.name, absPath, relPath, size: stat.size, ext };
    } else {
      bucket.mediaFile = { fileName: entry.name, absPath, relPath, size: stat.size, ext };
    }
  }

  const items = [];
  for (const [id, bucket] of byId.entries()) {
    const jsonData = bucket.jsonFile ? readJsonSafe(bucket.jsonFile.absPath) : null;
    const primaryFile = bucket.jsonFile || bucket.mediaFile;

    const nguon =
      (jsonData && jsonData.nguon) ||
      (bucket.mediaFile ? 'mp4' : 'youtube');

    const youtubeId = jsonData && jsonData.youtubeId ? String(jsonData.youtubeId).trim() : '';
    const duongDan =
      (jsonData && jsonData.duongDan) ||
      (bucket.mediaFile ? bucket.mediaFile.relPath : '');

    // Tạo ảnh thu nhỏ tự động cho YouTube nếu không khai báo thumbnail riêng
    const thumbnail =
      (jsonData && jsonData.thumbnail) ||
      (nguon === 'youtube' && youtubeId
        ? `https://img.youtube.com/vi/${youtubeId}/hqdefault.jpg`
        : '');

    items.push({
      id,
      fileName: primaryFile.fileName,
      title: (jsonData && jsonData.title) || fileNameToTitle(primaryFile.fileName),
      type: primaryFile.ext.replace('.', ''),
      size: (bucket.mediaFile ? bucket.mediaFile.size : 0) + (bucket.jsonFile ? bucket.jsonFile.size : 0),
      path: primaryFile.relPath,
      jsonPath: bucket.jsonFile ? bucket.jsonFile.relPath : '',
      mediaPath: bucket.mediaFile ? bucket.mediaFile.relPath : '',
      nguon,
      youtubeId,
      duongDan,
      thumbnail,
      moTa: (jsonData && jsonData.moTa) || '',
      soCauHoi: jsonData && Array.isArray(jsonData.cauHoi) ? jsonData.cauHoi.length : 0,
      nguongXem: jsonData && typeof jsonData.nguongXem === 'number' ? jsonData.nguongXem : null,
    });
  }

  return items;
}

/**
 * Chạy toàn bộ quy trình quét và ghi ra content/manifest.json
 */
function buildManifest() {
  console.log('Đang quét thư mục content/ để tạo manifest.json...');

  const manifest = {
    generatedAt: new Date().toISOString(),
    sections: {},
    counts: {},
  };

  for (const [key, config] of Object.entries(SECTIONS)) {
    const items = scanSection(key, config);
    manifest.sections[key] = items;
    manifest.counts[key] = items.length;
    console.log(`  - ${key} (${config.label}): ${items.length} mục`);
  }

  fs.mkdirSync(CONTENT_DIR, { recursive: true });
  fs.writeFileSync(OUTPUT_FILE, JSON.stringify(manifest, null, 2) + '\n', 'utf8');
  console.log(`Đã tạo thành công: ${OUTPUT_FILE}`);
}

buildManifest();
