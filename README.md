# Vì Cộng Đồng Không Ma Túy – Website Giáo Dục, Tuyên Truyền Phòng, Chống Ma Túy

> **Thông điệp:** *"Chung tay phòng, chống ma túy – Vì một cộng đồng khỏe mạnh, an toàn"*

Nền tảng web giáo dục và tuyên truyền trực tuyến về phòng, chống ma túy dành cho học sinh, thanh thiếu niên, gia đình, nhà trường và cộng đồng.

## Các chuyên mục chính

1. **Văn bản pháp luật về phòng, chống ma túy**: Tra cứu 13 văn bản pháp luật chính thống (Luật Phòng, chống ma túy `120/2025/QH15`, Nghị quyết `173/2024/QH15`, Nghị quyết `163/2024/QH15`, Quyết định `140/QĐ-TTg`, Nghị định `57/2022/NĐ-CP`, `90/2024/NĐ-CP`, `144/2021/NĐ-CP`, Thông tư `18/2021/TT-BYT`...), có tìm kiếm, bộ lọc và liên kết nguồn chính thống (`vanban.chinhphu.vn`, `vbpl.vn`).
2. **10 Truyện tranh tuyên truyền**: 10 bộ truyện giáo dục minh họa sinh động (6 khung tranh/truyện) với chế độ đọc từng trang hoặc toàn trang và thông điệp cuối truyện.
3. **Phim hoạt hình tuyên truyền**: Kho video phân loại theo chủ đề, hỗ trợ nhúng YouTube hoặc tải tệp MP4/WebM trực tiếp kèm trình phát toàn màn hình.
4. **Câu hỏi tương tác – Trắc nghiệm kiến thức ABCD**: 3 bộ đề (30 câu hỏi theo cấp độ Cơ bản – Trung bình – Nâng cao), phản hồi đúng/sai tức thì kèm giải thích chi tiết và bảng tổng kết điểm.
5. **Trang Quản trị nội dung (CMS)**: Thêm, sửa, xóa dữ liệu thực tế cho cả 4 chuyên mục; hỗ trợ xuất/nhập bản sao lưu JSON.

## Chạy cục bộ (Local Development)

```bash
npm install
npm run dev
```

## Triển khai trực tuyến với GitHub Pages

Dự án đã được cấu hình sẵn **GitHub Actions** tại `.github/workflows/deploy.yml` và `base: './'` trong `vite.config.ts`.

1. Đẩy mã nguồn lên nhánh `main` của repository trên GitHub.
2. Vào **Settings → Pages → Build and deployment → Source**, chọn **GitHub Actions**.
3. Sau khoảng 1–2 phút, website sẽ tự động trực tuyến tại `https://<ten-tai-khoan>.github.io/<ten-repository>/`.
