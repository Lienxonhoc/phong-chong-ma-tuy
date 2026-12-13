/**
 * ============================================================================
 * CẤU HÌNH CHUNG CỦA WEBSITE (config.js)
 * ============================================================================
 * Giáo viên có thể sửa các giá trị dưới đây để tùy chỉnh nhanh website
 * mà không cần đụng tới mã nguồn các trang khác.
 */

// Ngưỡng phần trăm thời lượng video phải THỰC SỰ XEM (không tính tua)
// để mở khóa các lựa chọn A, B, C, D của câu hỏi trắc nghiệm đi kèm.
// Đơn vị: % (mặc định là 90). Có thể ghi đè riêng từng video bằng trường "nguongXem" trong file .json của video đó.
const NGUONG_XEM_VIDEO = 90;

// Cấu hình thông tin chung của trang
const SITE_CONFIG = {
  tenTrang: 'Vì Cộng Đồng Không Ma Túy',
  khauHieu: 'Chung tay xây dựng trường học an toàn, gia đình hạnh phúc, cộng đồng không ma túy',
  duongDanManifest: './content/manifest.json',
  repoGitHub: 'https://github.com/Lienxonhoc/phong-chong-ma-tuy',
  duongDayNongTuVan: '111 (Tổng đài Quốc gia bảo vệ trẻ em) · 113 (Cảnh sát phản ứng nhanh)',
};
