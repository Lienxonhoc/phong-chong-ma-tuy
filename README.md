# 🛡️ Vì Cộng Đồng Không Ma Túy

Website tĩnh tuyên truyền giáo dục phòng, chống ma túy dành cho **học sinh, phụ huynh và nhà trường**.
Trang sử dụng 100% **HTML, CSS, JavaScript thuần** (không cần framework, không cần máy chủ backend hay cơ sở dữ liệu), tối ưu hiển thị trên điện thoại, máy tính bảng và máy chiếu lớp học.

- **Địa chỉ triển khai dự kiến:** `https://lienxonhoc.github.io/phong-chong-ma-tuy/`
- **Kho GitHub:** `Lienxonhoc/phong-chong-ma-tuy`

---

## 📁 Cấu trúc thư mục

```text
/
├─ index.html                  # Trang chủ giới thiệu & 4 thẻ chuyên mục
├─ van-ban.html                # Chuyên mục 1: Văn bản pháp luật (tìm kiếm, lọc, xem PDF)
├─ story.html                  # Chuyên mục 2: Truyện & bài giảng PowerPoint (Office Online)
├─ video.html                  # Chuyên mục 3: Danh sách video tuyên truyền
├─ video-xem.html              # Trang xem 1 video kèm câu hỏi chống tua (?id=...)
├─ trac-nghiem.html            # Chuyên mục 4: Trắc nghiệm theo 3 cấp độ
├─ boc-tham.html               # Chuyên mục 5: Bốc thăm học sinh bằng cử chỉ tay (nền thiên hà)
├─ admin.html                  # Trang quản trị & công cụ tạo file .json câu hỏi video
├─ config.js                   # Cấu hình chung (ngưỡng % xem video...)
├─ .nojekyll                   # Tắt xử lý Jekyll của GitHub Pages
├─ assets/
│   ├─ css/style.css           # Bảng kiểu giao diện chung
│   └─ js/*.js                 # Mã xử lý cho từng trang
├─ content/
│   ├─ van-ban/                # File .pdf, .docx hoặc .json mô tả văn bản kèm link nguồn
│   ├─ story/                  # File .pptx trình chiếu PowerPoint
│   ├─ video/                  # File .mp4/.webm và/hoặc .json chứa link YouTube + câu hỏi
│   ├─ trac-nghiem/            # Mỗi bộ đề là một file .json
│   └─ manifest.json           # Tự động tạo bởi scripts/build-manifest.js
├─ scripts/
│   └─ build-manifest.js       # Script Node.js quét thư mục content/ (không cần cài thư viện ngoài)
└─ .github/
    └─ workflows/deploy.yml    # GitHub Actions tự động quét file & đẩy lên GitHub Pages
```

---

## 💻 Cách chạy thử trên máy tính

Yêu cầu: máy đã cài [Node.js](https://nodejs.org/).

1. Mở Terminal / PowerShell tại thư mục gốc dự án và chạy script quét thư mục nội dung:
   ```bash
   node scripts/build-manifest.js
   ```
   Lệnh này sẽ tự động tạo hoặc cập nhật file `content/manifest.json`.

2. Chạy một máy chủ tĩnh để mở trang (không mở trực tiếp bằng `file://` vì trình duyệt chặn `fetch()`):
   ```bash
   npx serve .
   ```
   Sau đó mở địa chỉ hiển thị trên màn hình (thường là `http://localhost:3000`).

---

## ➕ Cách thêm nội dung mới (dành cho giáo viên)

Giáo viên **không cần sửa mã HTML/JS**. Chỉ cần tải file vào đúng thư mục trong `content/` trên GitHub (**Add file → Upload files → Commit changes**), đợi **1 đến 2 phút** để GitHub Actions tự chạy `build-manifest.js` và cập nhật website!

### 1. Thêm Văn bản pháp luật (`content/van-ban/`)
- **Cách 1 (tải file trực tiếp):** Tải file `.pdf` hoặc `.docx` vào `content/van-ban/`. File PDF sẽ mở xem trực tiếp trong trình duyệt.
- **Cách 2 (tạo file `.json` trỏ tới nguồn chính thức):** Tạo file `.json` với cấu trúc:
  ```json
  {
    "title": "Tên văn bản",
    "loaiVanBan": "Luật",
    "soHieu": "73/2021/QH14",
    "ngayBanHanh": "30/03/2021",
    "coQuan": "Quốc hội",
    "tomTat": "Tóm tắt nội dung chính...",
    "linkNguon": "https://vbpl.vn/..."
  }
  ```

### 2. Thêm Story PowerPoint (`content/story/`)
- Tải trực tiếp file `.pptx` vào thư mục `content/story/`.
- **Lưu ý quan trọng:** File `.pptx` nên có dung lượng **nhỏ hơn 10 MB** để trình xem Office Online tải nhanh và mượt trên lớp học.
- Trình xem Office Online **chỉ hoạt động khi trang đã đưa lên GitHub Pages** (có địa chỉ công khai). Khi chạy thử ở `localhost`, giáo viên vẫn có thể bấm nút **Tải về** dự phòng.

### 3. Thêm Video kèm câu hỏi (`content/video/`)
- Mở trang `./admin.html` trên trình duyệt, điền biểu mẫu ở mục **Công cụ tạo file .json câu hỏi cho Video** rồi bấm **Tải file .json về**.
- Tải file `.json` vừa tạo (và file `.mp4` cùng tên nếu dùng video tự tải lên) vào thư mục `content/video/`.
- Cấu trúc chuẩn của file `.json` video:
  ```json
  {
    "title": "Tiêu đề video",
    "moTa": "Mô tả ngắn",
    "nguon": "youtube",
    "youtubeId": "A_frdvO7f44",
    "nguongXem": 90,
    "cauHoi": [
      {
        "noiDung": "Nội dung câu hỏi...",
        "luaChon": {
          "A": "Đáp án A",
          "B": "Đáp án B",
          "C": "Đáp án C",
          "D": "Đáp án D"
        },
        "dapAnDung": "B",
        "giaiThich": "Giải thích chi tiết..."
      }
    ]
  }
  ```

### 4. Thêm bộ đề Trắc nghiệm (`content/trac-nghiem/`)
- Tạo file `.json` mới trong `content/trac-nghiem/` gồm các trường: `title`, `capDo` (`"Cơ bản"`, `"Trung bình"`, hoặc `"Nâng cao"`), `moTa` và mảng `cauHoi` giống định dạng trên.

---

## ⚙️ Cách đổi ngưỡng phần trăm xem video

Mở file `config.js` ở thư mục gốc và sửa số `90` thành phần trăm mong muốn (từ `1` đến `100`):

```javascript
const NGUONG_XEM_VIDEO = 90;
```

Ngoài ra, bạn có thể đặt ngưỡng riêng cho từng video bằng cách thêm trường `"nguongXem": 80` vào file `.json` của riêng video đó (sẽ tự động ghi đè ngưỡng mặc định trong `config.js`).

---

## ✨ Hướng dẫn sử dụng trang Bốc thăm học sinh (`boc-tham.html`)

- **Không có tay trong khung hình:** Các vì sao bay tự do, tự đổi hướng mượt sau mỗi ~3 giây.
- **Giơ ngón trỏ chỉ hướng:** Dòng sao bay theo hướng ngón trỏ.
- **Nắm tay lại:** Toàn bộ sao tụ thành thiên hà xoắn ốc kiểu ảnh Hubble/JWST xoay chậm.
- **Xòe đủ 5 ngón tay:** Nổ sao lấp lánh và hiển thị tên (hoặc ảnh) học sinh được bốc ngẫu nhiên ở giữa màn hình. Sau khi bốc, cần nắm tay lại hoặc đưa tay ra khỏi khung hình rồi xòe 5 ngón để bốc lượt mới.
- **Dự phòng không cần webcam:** Có thể bấm nút **Bốc thăm** hoặc nhấn phím **Space** bất cứ lúc nào.

---

## 🚀 Cách triển khai lên GitHub Pages

1. Đẩy toàn bộ mã nguồn lên nhánh `main` của kho GitHub `Lienxonhoc/phong-chong-ma-tuy`.
2. **Bước bắt buộc làm một lần duy nhất:**
   - Vào kho GitHub → chọn tab **Settings** → mục **Pages** (cột bên trái).
   - Tại phần **Build and deployment** → mục **Source**, chọn **GitHub Actions**.
   - *(⚠️ Lưu ý: Nếu chưa chọn Source là **GitHub Actions**, bước deploy trong workflow sẽ báo lỗi **404 Not Found**.)*
3. Mỗi khi bạn đẩy file mới lên nhánh `main` (hoặc bấm chạy tay ở tab **Actions → Triển khai website lên GitHub Pages → Run workflow**), hệ thống sẽ tự động chạy `node scripts/build-manifest.js` và xuất bản trang lên:
   `https://lienxonhoc.github.io/phong-chong-ma-tuy/`
