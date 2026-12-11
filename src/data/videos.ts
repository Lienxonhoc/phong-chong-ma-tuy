import type { AnimationVideo } from '../types';

export const INITIAL_VIDEOS: AnimationVideo[] = [
  {
    id: 'vid-01',
    title: 'Tập 1: Cảnh giác với ma túy "núp bóng" thực phẩm và đồ uống',
    topic: 'Nhận diện ma túy trá hình',
    duration: '04:30',
    description:
      'Phim hoạt hình minh họa cách nhận biết các dạng ma túy tổng hợp mới thường bị ngụy trang thành kẹo dẻo, bánh quy, trà sữa, nước vui ("nước biển") và thuốc lá điện tử không rõ nguồn gốc trước cổng trường và khu vui chơi.',
    keyLessons: [
      'Tuyệt đối không nhận đồ ăn, thức uống mở sẵn hoặc không nhãn mác từ người lạ.',
      'Nhận diện bao bì in hình bắt mắt, tiếng nước ngoài lạ không có tem nhập khẩu hợp pháp.',
      'Thông báo ngay cho thầy cô, phụ huynh nếu phát hiện sản phẩm khả nghi quanh trường học.',
    ],
    targetAudience: 'Học sinh THCS, THPT và Phụ huynh',
    thumbnailPreset: 'school-gate-candy',
    sourceType: 'placeholder',
    updatedAt: '11/12/2026',
  },
  {
    id: 'vid-02',
    title: 'Tập 2: 5 cách nói "KHÔNG" thông minh khi bị bạn bè rủ rê',
    topic: 'Kỹ năng từ chối',
    duration: '03:45',
    description:
      'Tình huống hoạt hình thực tế tại quán trà sữa và tiệc sinh nhật, hướng dẫn thanh thiếu niên 5 mẫu câu từ chối khéo léo nhưng kiên quyết mà không làm mất tự tin, đồng thời biết cách rời khỏi môi trường nguy hiểm kịp thời.',
    keyLessons: [
      'Phân biệt bạn bè thực sự với những người cố tình lôi kéo vào tệ nạn.',
      'Áp dụng công thức: Từ chối thẳng thắn – Đổi chủ đề – Rời khỏi vị trí an toàn.',
      'Không bao giờ chấp nhận lời thách đố "thử một lần cho biết".',
    ],
    targetAudience: 'Thanh thiếu niên từ 12–22 tuổi',
    thumbnailPreset: 'say-no-courage',
    sourceType: 'placeholder',
    updatedAt: '11/12/2026',
  },
  {
    id: 'vid-03',
    title: 'Tập 3: Ma túy tàn phá não bộ và tương lai như thế nào?',
    topic: 'Tác hại của ma túy',
    duration: '05:15',
    description:
      'Giải thích trực quan bằng đồ họa hoạt hình y khoa dễ hiểu về cơ chế gây nghiện của ma túy lên hệ thần kinh trung ương, gây ảo giác, rối loạn tâm thần, suy kiệt thể chất và làm đánh mất tương lai của người trẻ.',
    keyLessons: [
      'Ma túy kích thích giả tạo dopamine và phá hủy tế bào thần kinh khó hồi phục.',
      'Chỉ một lần sử dụng ma túy tổng hợp cũng có thể gây sốc thuốc hoặc loạn thần cấp.',
      'Sức khỏe thể chất, tinh thần và ước mơ là tài sản quý giá nhất cần bảo vệ.',
    ],
    targetAudience: 'Học sinh, Sinh viên và Cộng đồng',
    thumbnailPreset: 'health-damage',
    sourceType: 'placeholder',
    updatedAt: '11/12/2026',
  },
  {
    id: 'vid-04',
    title: 'Tập 4: Thuốc lá điện tử và bóng cười – Cửa ngõ dẫn đến ma túy',
    topic: 'Nhận diện ma túy trá hình',
    duration: '04:10',
    description:
      'Bóc trần sự thật đằng sau các sản phẩm "thời thượng" như pod/vape pha cần sa tổng hợp và khí cười N2O; phổ biến quy định cấm tuyệt đối theo Nghị quyết 173/2024/QH15 của Quốc hội.',
    keyLessons: [
      'Từ năm 2025, Việt Nam cấm sản xuất, kinh doanh, vận chuyển và sử dụng thuốc lá điện tử, thuốc lá nung nóng và khí gây nghiện.',
      'Nhiều loại tinh dầu trôi nổi bị tẩm chất ma túy mới cực độc gây co giật, hôn mê.',
      'Khí cười N2O làm tổn thương tủy sống và dây thần kinh ngoại biên.',
    ],
    targetAudience: 'Học sinh, Sinh viên',
    thumbnailPreset: 'vape-hidden-danger',
    sourceType: 'placeholder',
    updatedAt: '11/12/2026',
  },
  {
    id: 'vid-05',
    title: 'Tập 5: Hiểu đúng pháp luật để tự bảo vệ bản thân',
    topic: 'Pháp luật & Trách nhiệm',
    duration: '04:50',
    description:
      'Hoạt hình phổ biến kiến thức pháp luật ngắn gọn về Luật Phòng, chống ma túy, Bộ luật Hình sự Chương XX và Nghị định 144/2021/NĐ-CP giúp người trẻ hiểu rõ ranh giới pháp lý và tránh bị lợi dụng vận chuyển hàng cấm.',
    keyLessons: [
      'Tuyệt đối không nhận gửi hộ, cầm hộ hoặc giao gói hàng không rõ bên trong cho người khác.',
      'Hành vi tổ chức, lôi kéo người khác sử dụng trái phép chất ma túy bị xử lý hình sự rất nghiêm khắc.',
      'Mọi công dân có trách nhiệm tố giác hành vi vi phạm pháp luật về ma túy.',
    ],
    targetAudience: 'Thanh thiếu niên và Công dân',
    thumbnailPreset: 'police-community',
    sourceType: 'placeholder',
    updatedAt: '11/12/2026',
  },
  {
    id: 'vid-06',
    title: 'Tập 6: Gia đình, nhà trường và đường dây nóng luôn bên bạn',
    topic: 'Gia đình & Nhà trường',
    duration: '04:20',
    description:
      'Câu chuyện ấm áp về sức mạnh của sự lắng nghe trong gia đình, vai trò của phòng tư vấn tâm lý học đường và cách liên hệ Tổng đài Quốc gia 111, Công an 113 khi phát hiện nguy cơ về ma túy.',
    keyLessons: [
      'Chia sẻ sớm với cha mẹ, thầy cô là cách nhanh nhất để hóa giải mọi áp lực và cạm bẫy.',
      'Ghi nhớ số điện thoại khẩn cấp: 111 (Bảo vệ trẻ em) và 113 (Cảnh sát phản ứng nhanh).',
      'Không kỳ thị, cùng cộng đồng hỗ trợ người lầm lỡ làm lại cuộc đời.',
    ],
    targetAudience: 'Gia đình, Giáo viên và Học sinh',
    thumbnailPreset: 'family-embrace',
    sourceType: 'placeholder',
    updatedAt: '11/12/2026',
  },
];
