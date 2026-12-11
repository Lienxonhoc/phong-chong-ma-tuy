import type { Comic } from '../types';

export const INITIAL_COMICS: Comic[] = [
  {
    id: 'comic-01',
    title: 'Viên Kẹo Lạ Trước Cổng Trường',
    subtitle: 'Cảnh giác với ma túy trá hình dưới dạng bánh kẹo',
    topic: 'Ma túy trá hình',
    targetAge: 'Học sinh Tiểu học & THCS',
    coverPreset: 'school-gate-candy',
    coverAccent: 'from-blue-600 to-cyan-500',
    summary:
      'Minh và Lan gặp một người lạ đứng gần cổng trường mời ăn loại kẹo dẻo màu sắc rực rỡ không nhãn mác tiếng Việt. Nhờ nhớ lời cô giáo dặn, hai bạn đã nhận ra nguy cơ và báo kịp thời cho bảo vệ nhà trường.',
    message:
      'Ma túy ngày nay có thể ngụy trang thành kẹo dẻo, bánh quy hay nước ngọt đầy màu sắc. Tuyệt đối KHÔNG nhận đồ ăn, thức uống từ người lạ hoặc sản phẩm không rõ nguồn gốc!',
    actionTip:
      'Nếu thấy người lạ phát đồ ăn miễn phí đáng ngờ gần trường học, hãy tránh xa và báo ngay cho bảo vệ, thầy cô hoặc cha mẹ.',
    panels: [
      {
        id: 'c1-p1',
        panelNumber: 1,
        narration: 'Buổi chiều tan học, Minh và Lan vừa bước ra khỏi cổng trường thì thấy một thanh niên lạ mặt đứng gần hàng rào.',
        dialogues: [
          { speaker: 'Người lạ', text: 'Này hai em! Kẹo nhập khẩu vị trái cây mới ra, ăn thử miễn phí đi, ngon lắm!', position: 'left', tone: 'warning' },
          { speaker: 'Minh', text: 'Ủa, sao chú lại phát kẹo miễn phí cho bọn cháu ạ?', position: 'right' },
        ],
        scenePreset: 'school-gate-candy',
        sceneMood: 'bright',
        visualLabel: 'Cổng trường giờ tan học',
      },
      {
        id: 'c1-p2',
        panelNumber: 2,
        narration: 'Lan tinh mắt nhìn kỹ gói kẹo: màu sắc lòe loẹt, không có nhãn tiếng Việt, không hạn sử dụng và miệng túi đã bị xé sẵn.',
        dialogues: [
          { speaker: 'Lan', text: 'Khoan đã Minh ơi! Bao bì này lạ lắm, không có tem kiểm định mà lại mở sẵn nữa!', position: 'right', tone: 'warning' },
          { speaker: 'Người lạ', text: 'Cháu cứ ăn một viên đi, đảm bảo vui cực kỳ, tỉnh táo cả buổi tối luôn!', position: 'left' },
        ],
        scenePreset: 'worried-talk',
        sceneMood: 'tense',
        visualLabel: 'Dấu hiệu bao bì khả nghi',
      },
      {
        id: 'c1-p3',
        panelNumber: 3,
        narration: 'Minh chợt nhớ lại tiết sinh hoạt đầu tuần cô giáo vừa cảnh báo về "kẹo tẩm cần sa tổng hợp" đang nhắm vào học sinh.',
        dialogues: [
          { speaker: 'Minh', text: 'Cô giáo nói ma túy trá hình hay giả dạng kẹo dẻo, bánh ngọt để dụ học sinh ăn thử!', position: 'left', tone: 'thought' },
        ],
        scenePreset: 'teacher-guidance',
        sceneMood: 'tense',
        visualLabel: 'Nhớ lại lời cảnh báo của cô giáo',
      },
      {
        id: 'c1-p4',
        panelNumber: 4,
        narration: 'Không chút do dự, cả hai bạn lùi lại bước về phía cổng trường đông người và từ chối dứt khoát.',
        dialogues: [
          { speaker: 'Minh & Lan', text: 'Chúng cháu KHÔNG ăn đâu ạ! Mẹ cháu đang chờ trong sân trường rồi!', position: 'right', tone: 'shout' },
        ],
        scenePreset: 'say-no-courage',
        sceneMood: 'bright',
        visualLabel: 'Dứt khoát nói KHÔNG và lùi về nơi an toàn',
      },
      {
        id: 'c1-p5',
        panelNumber: 5,
        narration: 'Hai bạn chạy nhanh vào báo ngay cho chú bảo vệ và cô tổng phụ trách. Thấy chú bảo vệ bước ra, người lạ vội vã bỏ đi.',
        dialogues: [
          { speaker: 'Lan', text: 'Chú bảo vệ ơi! Có người lạ đứng góc cây mời học sinh ăn kẹo không rõ nguồn gốc ạ!', position: 'left' },
          { speaker: 'Chú bảo vệ', text: 'Các cháu giỏi lắm! Chú sẽ báo ngay Công an phường kiểm tra khu vực này!', position: 'right' },
        ],
        scenePreset: 'police-community',
        sceneMood: 'warm',
        visualLabel: 'Báo kịp thời cho nhà trường & công an',
      },
      {
        id: 'c1-p6',
        panelNumber: 6,
        narration: 'Sáng hôm sau, nhà trường tuyên dương Minh và Lan trước cờ vì sự cảnh giác giúp bảo vệ cả trường học an toàn.',
        dialogues: [
          { speaker: 'Cô giáo', text: 'Nhờ sự tỉnh táo của Minh và Lan, nhiều bạn nhỏ đã tránh được hiểm họa từ thực phẩm lạ!', position: 'center' },
        ],
        scenePreset: 'happy-victory',
        sceneMood: 'hopeful',
        visualLabel: 'Tuyên dương hành động cảnh giác',
      },
    ],
  },
  {
    id: 'comic-02',
    title: 'Lời Rủ Rê Trong Bữa Tiệc Sinh Nhật',
    subtitle: 'Vượt qua cạm bẫy từ bạn bè và áp lực đám đông',
    topic: 'Cạm bẫy từ bạn bè',
    targetAge: 'Học sinh THCS, THPT & Sinh viên',
    coverPreset: 'party-peer-pressure',
    coverAccent: 'from-indigo-600 to-blue-500',
    summary:
      'Trong buổi tiệc sinh nhật của một người bạn mới quen, Hùng bị nhóm bạn khích bác uống "nước vui" pha sẵn. Hùng đứng trước lựa chọn: chiều theo số đông hay bảo vệ chính mình.',
    message:
      'Bạn bè thật sự không bao giờ ép bạn đánh đổi sức khỏe để "chứng tỏ bản thân". Bản lĩnh lớn nhất của tuổi trẻ là dám khác biệt để sống an toàn!',
    actionTip:
      'Luôn tự mở đồ uống của mình ở nơi đông người và chuẩn bị sẵn lý do rời tiệc an toàn khi thấy dấu hiệu bất thường.',
    panels: [
      {
        id: 'c2-p1',
        panelNumber: 1,
        narration: 'Tối thứ Bảy, Hùng đến dự sinh nhật tại một phòng hát cùng vài người bạn mới quen qua mạng xã hội.',
        dialogues: [
          { speaker: 'Tuấn (bạn mới)', text: 'Hùng đến rồi à! Uống ly "nước trái cây đặc biệt" này đi cho bữa tiệc thêm sung!', position: 'left' },
          { speaker: 'Hùng', text: 'Ly này pha gì thế? Sao nhìn bột lợn cợn mà có mùi lạ vậy?', position: 'right' },
        ],
        scenePreset: 'party-peer-pressure',
        sceneMood: 'tense',
        visualLabel: 'Bữa tiệc ồn ào với đồ uống lạ',
      },
      {
        id: 'c2-p2',
        panelNumber: 2,
        narration: 'Thấy Hùng chần chừ, mấy người xung quanh bắt đầu cười cợt và khích bác để tạo áp lực.',
        dialogues: [
          { speaker: 'Nhóm bạn lạ', text: 'Ôi dào, lớn rồi mà nhát thế! Thử một ngụm "nước vui" xem nào, không nghiện đâu mà sợ!', position: 'left', tone: 'warning' },
        ],
        scenePreset: 'worried-talk',
        sceneMood: 'danger',
        visualLabel: 'Áp lực kích động từ đám đông',
      },
      {
        id: 'c2-p3',
        panelNumber: 3,
        narration: 'Hùng nhớ ngay bản tin thời sự gần đây: "nước vui" thực chất là gói bột ma túy tổng hợp pha tan gây ảo giác và ngộ độc cực nhanh.',
        dialogues: [
          { speaker: 'Hùng', text: 'Đây chính là ma túy dạng "nước vui" mà Công an đã cảnh báo! Nếu uống vào sẽ cực kỳ nguy hiểm!', position: 'right', tone: 'thought' },
        ],
        scenePreset: 'health-damage',
        sceneMood: 'danger',
        visualLabel: 'Nhận diện "nước vui" chứa ma túy tổng hợp',
      },
      {
        id: 'c2-p4',
        panelNumber: 4,
        narration: 'Hùng đặt ly nước xuống bàn, ánh mắt bình tĩnh nhìn thẳng và từ chối dứt khoát, không tranh cãi.',
        dialogues: [
          { speaker: 'Hùng', text: 'Mình KHÔNG uống đồ không rõ nguồn gốc. Nếu ép nhau làm chuyện nguy hiểm thì mình xin phép về trước!', position: 'right', tone: 'shout' },
        ],
        scenePreset: 'say-no-courage',
        sceneMood: 'bright',
        visualLabel: 'Giữ vững lập trường và rời khỏi phòng',
      },
      {
        id: 'c2-p5',
        panelNumber: 5,
        narration: 'Hùng gọi điện cho bố đến đón ngay lập tức, đồng thời nhắn tin cảnh báo cậu bạn cùng lớp cũng đang định tới bữa tiệc đó.',
        dialogues: [
          { speaker: 'Hùng', text: 'Bố ơi, bố đón con ở ngã tư gần nhà văn hóa nhé! Ở tiệc có đồ uống lạ con không an tâm.', position: 'left' },
          { speaker: 'Bố Hùng', text: 'Bố ra ngay đây! Con xử lý rất bản lĩnh và tỉnh táo!', position: 'right' },
        ],
        scenePreset: 'family-embrace',
        sceneMood: 'warm',
        visualLabel: 'Gọi người thân hỗ trợ kịp thời',
      },
      {
        id: 'c2-p6',
        panelNumber: 6,
        narration: 'Hôm sau Hùng nghe tin bữa tiệc ấy đã bị lực lượng chức năng kiểm tra vì phát hiện chất cấm. Hùng thở phào vì đã lựa chọn đúng.',
        dialogues: [
          { speaker: 'Hùng', text: 'May quá! Chỉ một giây nể nang có thể đánh đổi cả tương lai rồi.', position: 'center' },
        ],
        scenePreset: 'happy-victory',
        sceneMood: 'hopeful',
        visualLabel: 'An toàn nhờ lựa chọn đúng đắn',
      },
    ],
  },
  {
    id: 'comic-03',
    title: 'Bí Mật Đằng Sau Điếu Thuốc Lá Điện Tử',
    subtitle: 'Nguy cơ ma túy tổng hợp ẩn giấu trong tinh dầu Pod/Vape',
    topic: 'Ma túy trá hình',
    targetAge: 'Học sinh THCS & THPT',
    coverPreset: 'vape-hidden-danger',
    coverAccent: 'from-teal-600 to-emerald-500',
    summary:
      'Nam tò mò muốn thử một cây pod hình thỏi son có mùi xoài ngọt mà anh khóa trên quảng cáo là "hơi nước thơm vô hại". Nhưng sự thật tại phòng y tế đã khiến cả lớp bàng hoàng.',
    message:
      'Thuốc lá điện tử KHÔNG hề vô hại – tinh dầu trôi nổi thường bị tẩm cần sa tổng hợp gây co giật, hôn mê. Từ năm 2025, pháp luật Việt Nam đã CẤM toàn diện thuốc lá điện tử!',
    actionTip:
      'Tuyệt đối không dùng thử, không mua bán hay cất giữ thuốc lá điện tử dưới mọi hình thức.',
    panels: [
      {
        id: 'c3-p1',
        panelNumber: 1,
        narration: 'Sau giờ tập bóng rổ, một người quen đưa ra chiếc ống nhiều màu như chiếc bút nhớ dòng và rỉ tai Nam.',
        dialogues: [
          { speaker: 'Anh khóa trên', text: 'Pod mùi xoài lạnh đấy, toàn hơi nước thơm thôi, hút thử một hơi cho "ngầu" đi em!', position: 'left', tone: 'warning' },
          { speaker: 'Nam', text: 'Thật là chỉ có hơi nước thơm thôi hả anh?', position: 'right' },
        ],
        scenePreset: 'vape-hidden-danger',
        sceneMood: 'tense',
        visualLabel: 'Vẻ ngoài bắt mắt của thuốc lá điện tử',
      },
      {
        id: 'c3-p2',
        panelNumber: 2,
        narration: 'Đúng lúc đó, Khoa – đội trưởng đội bóng rổ – bước tới ngăn lại và kể câu chuyện có thật tuần trước.',
        dialogues: [
          { speaker: 'Khoa', text: 'Dừng lại Nam ơi! Tuần trước có bạn trường bên chỉ hút hai hơi pod "tinh dầu lạ" mà phải đi cấp cứu vì co giật đấy!', position: 'right', tone: 'shout' },
        ],
        scenePreset: 'worried-talk',
        sceneMood: 'danger',
        visualLabel: 'Cảnh báo ngộ độc từ tinh dầu pha chất cấm',
      },
      {
        id: 'c3-p3',
        panelNumber: 3,
        narration: 'Bác sĩ y tế học đường giải thích trong buổi ngoại khóa: tinh dầu trôi nổi chứa nicotine liều cao và có thể bị pha chất ma túy tổng hợp ADB-BUTINACA.',
        dialogues: [
          { speaker: 'Bác sĩ', text: 'Chất ma túy tẩm trong tinh dầu tác động lên não chỉ sau vài giây, gây tim đập loạn nhịp, ảo giác, thậm chí ngừng thở!', position: 'center' },
        ],
        scenePreset: 'health-damage',
        sceneMood: 'danger',
        visualLabel: 'Tác hại trực tiếp lên phổi và não bộ',
      },
      {
        id: 'c3-p4',
        panelNumber: 4,
        narration: 'Cô giáo cũng phổ biến Nghị quyết 173/2024/QH15 của Quốc hội về quy định pháp luật hiện hành.',
        dialogues: [
          { speaker: 'Cô giáo', text: 'Từ năm 2025, Việt Nam chính thức CẤM sản xuất, kinh doanh, vận chuyển, chứa chấp và sử dụng thuốc lá điện tử!', position: 'left' },
        ],
        scenePreset: 'teacher-guidance',
        sceneMood: 'bright',
        visualLabel: 'Pháp luật cấm tuyệt đối thuốc lá điện tử',
      },
      {
        id: 'c3-p5',
        panelNumber: 5,
        narration: 'Hiểu rõ sự thật, Nam kiên quyết từ chối và cùng Khoa đề nghị nhà trường tăng cường tuyên truyền tới các bạn khối dưới.',
        dialogues: [
          { speaker: 'Nam', text: 'Cảm ơn Khoa nhé! Suýt chút nữa mình tin lời quảng cáo sai sự thật rồi!', position: 'left' },
          { speaker: 'Khoa', text: 'Thể thao lành mạnh mới là phong cách thật sự ngầu chứ!', position: 'right' },
        ],
        scenePreset: 'say-no-courage',
        sceneMood: 'warm',
        visualLabel: 'Chọn thể thao thay vì khói độc',
      },
      {
        id: 'c3-p6',
        panelNumber: 6,
        narration: 'Đội bóng rổ của Nam và Khoa khởi xướng chiến dịch "Học đường không khói – Sống khỏe mỗi ngày" được cả trường hưởng ứng.',
        dialogues: [
          { speaker: 'Cả đội bóng', text: 'Nói KHÔNG với thuốc lá điện tử và ma túy trá hình!', position: 'center', tone: 'shout' },
        ],
        scenePreset: 'safe-school',
        sceneMood: 'hopeful',
        visualLabel: 'Lan tỏa lối sống học đường khỏe mạnh',
      },
    ],
  },
  {
    id: 'comic-04',
    title: 'Nói "KHÔNG" Đầy Bản Lĩnh',
    subtitle: 'Bộ kỹ năng 3 bước từ chối ma túy dứt khoát và thông minh',
    topic: 'Nhận diện & từ chối',
    targetAge: 'Thanh thiếu niên 12–18 tuổi',
    coverPreset: 'say-no-courage',
    coverAccent: 'from-sky-600 to-blue-700',
    summary:
      'Thảo luôn lo lắng không biết từ chối thế nào khi bị người khác rủ rê mà không bị trêu chọc. Qua lớp kỹ năng sống, Thảo đã làm chủ công thức 3 bước: Nhận diện – Từ chối – Rời đi.',
    message:
      'Từ chối ma túy không phải là yếu đuối mà là biểu hiện cao nhất của sự tự chủ. Bạn hoàn toàn có quyền bảo vệ tương lai của chính mình!',
    actionTip:
      'Luyện tập trước 3 câu từ chối ngắn gọn: "Không, mình không dùng", "Mình có hẹn với gia đình", và rời đi ngay về phía nơi có người lớn.',
    panels: [
      {
        id: 'c4-p1',
        panelNumber: 1,
        narration: 'Trong giờ kỹ năng sống, thầy giáo đặt ra tình huống thực tế: "Nếu ai đó dúi vào tay em một viên nén lạ ở quán nước, em sẽ làm gì?"',
        dialogues: [
          { speaker: 'Thảo', text: 'Thưa thầy, nhiều khi em ngại làm mất lòng người quen nên lúng túng lắm ạ!', position: 'left' },
          { speaker: 'Thầy giáo', text: 'Hôm nay thầy trò mình sẽ thực hành quy tắc 3 bước "Lá Chắn Bản Lĩnh" nhé!', position: 'right' },
        ],
        scenePreset: 'teacher-guidance',
        sceneMood: 'bright',
        visualLabel: 'Lớp học kỹ năng tự bảo vệ',
      },
      {
        id: 'c4-p2',
        panelNumber: 2,
        narration: 'Bước 1 – NHẬN DIỆN SỚM: Quan sát dấu hiệu bất thường như vật phẩm không nhãn mác, lời rủ rê bí mật, hứa hẹn cảm giác "bay bổng, quên buồn".',
        dialogues: [
          { speaker: 'Thầy giáo', text: 'Hễ ai nói "dùng đi cho hết stress, bí mật thôi nhé", đó chính là đèn đỏ cảnh báo!', position: 'center', tone: 'warning' },
        ],
        scenePreset: 'worried-talk',
        sceneMood: 'tense',
        visualLabel: 'Bước 1: Nhận diện tín hiệu đèn đỏ',
      },
      {
        id: 'c4-p3',
        panelNumber: 3,
        narration: 'Bước 2 – TỪ CHỐI DỨT KHOÁT: Giọng rõ ràng, ánh mắt kiên định, không ấp úng "để xem đã" và không cần giải thích dài dòng.',
        dialogues: [
          { speaker: 'Thảo (thực hành)', text: 'KHÔNG! Mình không sử dụng chất lạ dưới bất kỳ hình thức nào!', position: 'right', tone: 'shout' },
        ],
        scenePreset: 'say-no-courage',
        sceneMood: 'bright',
        visualLabel: 'Bước 2: Nói KHÔNG rõ ràng, dứt khoát',
      },
      {
        id: 'c4-p4',
        panelNumber: 4,
        narration: 'Bước 3 – RỜI ĐI VÀ KẾT NỐI: Rời khỏi khu vực nguy hiểm ngay lập tức, di chuyển đến nơi đông người và báo tin cho người đáng tin cậy.',
        dialogues: [
          { speaker: 'Thảo', text: 'Và nếu họ cố tình níu kéo thì mình rời đi ngay, gọi cho bố mẹ hoặc thầy cô!', position: 'left' },
        ],
        scenePreset: 'helpline-support',
        sceneMood: 'warm',
        visualLabel: 'Bước 3: Rời đi an toàn và liên hệ người tin cậy',
      },
      {
        id: 'c4-p5',
        panelNumber: 5,
        narration: 'Vài tuần sau, khi một đối tượng lạ nhắn tin rủ Thảo nhận "gói hàng nhỏ trả công cao", Thảo áp dụng ngay 3 bước đã học.',
        dialogues: [
          { speaker: 'Thảo', text: 'Chặn ngay tài khoản này và chụp màn hình gửi cho bố và chú công an khu vực!', position: 'right' },
        ],
        scenePreset: 'police-community',
        sceneMood: 'bright',
        visualLabel: 'Áp dụng thực tế trước cạm bẫy trên mạng',
      },
      {
        id: 'c4-p6',
        panelNumber: 6,
        narration: 'Thảo tự tin mỉm cười: kỹ năng phòng vệ cũng giống như chiếc mũ bảo hiểm – luôn giúp ta vững tay lái trên đường đời.',
        dialogues: [
          { speaker: 'Thảo', text: 'Tự tin nói KHÔNG – làm chủ cuộc sống của chính mình!', position: 'center' },
        ],
        scenePreset: 'happy-victory',
        sceneMood: 'hopeful',
        visualLabel: 'Tự tin làm chủ bản thân',
      },
    ],
  },
  {
    id: 'comic-05',
    title: 'Cái Giá Của Một Lần "Thử Cho Biết"',
    subtitle: 'Hiểu sâu sắc tác hại hủy hoại của ma túy đối với sức khỏe và ước mơ',
    topic: 'Tác hại của ma túy',
    targetAge: 'Thanh thiếu niên & Cộng đồng',
    coverPreset: 'health-damage',
    coverAccent: 'from-blue-700 to-slate-700',
    summary:
      'Kiên vốn là một vận động viên điền kinh đầy triển vọng. Chỉ vì một phút tò mò muốn "thử cho biết cảm giác tỉnh táo thức đêm", cuộc sống của Kiên suýt rơi xuống vực thẳm.',
    message:
      'Ma túy không bao giờ mang lại niềm vui thật sự – nó đánh cắp sức khỏe, trí nhớ, danh dự và những ước mơ đẹp nhất của tuổi trẻ chỉ từ một lần tò mò.',
    actionTip:
      'Khi mệt mỏi hoặc căng thẳng học tập, hãy nghỉ ngơi, chơi thể thao và chia sẻ cùng người thân – tuyệt đối không tìm đến chất kích thích.',
    panels: [
      {
        id: 'c5-p1',
        panelNumber: 1,
        narration: 'Kiên từng là niềm tự hào của câu lạc bộ điền kinh với ước mơ trở thành huấn luyện viên thể thao.',
        dialogues: [
          { speaker: 'Kiên', text: 'Năm nay mình nhất định giành huy chương giải thành phố!', position: 'left' },
        ],
        scenePreset: 'happy-victory',
        sceneMood: 'bright',
        visualLabel: 'Ước mơ rực rỡ trên đường chạy',
      },
      {
        id: 'c5-p2',
        panelNumber: 2,
        narration: 'Áp lực thi cử và tập luyện khiến Kiên mất ngủ. Một kẻ xấu lợi dụng lúc Kiên yếu lòng để đưa viên thuốc kích thích.',
        dialogues: [
          { speaker: 'Kẻ xấu', text: 'Uống một viên "kẹo" này đi, thức trắng ôn bài không biết mệt luôn! Thử một lần thôi!', position: 'left', tone: 'warning' },
          { speaker: 'Kiên', text: 'Chỉ một lần duy nhất chắc không sao đâu nhỉ...', position: 'right' },
        ],
        scenePreset: 'party-peer-pressure',
        sceneMood: 'tense',
        visualLabel: 'Phút yếu lòng trước lời dụ dỗ',
      },
      {
        id: 'c5-p3',
        panelNumber: 3,
        narration: 'Nhưng ngay sau lần đầu tiên, Kiên rơi vào trạng thái tim đập dữ dội, mồ hôi lạnh, đầu óc quay cuồng và mất ngủ triền miên.',
        dialogues: [
          { speaker: 'Kiên', text: 'Đầu mình đau quá... tim như muốn nhảy ra khỏi lồng ngực! Mình không kiểm soát được nữa!', position: 'center', tone: 'warning' },
        ],
        scenePreset: 'health-damage',
        sceneMood: 'danger',
        visualLabel: 'Sốc thuốc và suy kiệt thể chất',
      },
      {
        id: 'c5-p4',
        panelNumber: 4,
        narration: 'Chỉ vài tuần sau đó, thành tích chạy của Kiên lao dốc, ánh mắt lờ đờ, hay cáu gắt và bắt đầu nói dối gia đình.',
        dialogues: [
          { speaker: 'Huấn luyện viên', text: 'Kiên, dạo này em sao vậy? Em hãy thành thật với thầy để thầy và gia đình giúp em!', position: 'left' },
        ],
        scenePreset: 'worried-talk',
        sceneMood: 'tense',
        visualLabel: 'Sức khỏe và tương lai tụt dốc',
      },
      {
        id: 'c5-p5',
        panelNumber: 5,
        narration: 'Được thầy huấn luyện viên và gia đình đưa đi thăm khám y tế kịp thời, bác sĩ chỉ cho Kiên thấy hình ảnh tổn thương não bộ do ma túy tổng hợp.',
        dialogues: [
          { speaker: 'Bác sĩ', text: 'Rất may em đã dừng lại sớm và hợp tác điều trị. Tiếp tục dùng thêm, tế bào thần kinh sẽ tổn thương không thể phục hồi!', position: 'right' },
        ],
        scenePreset: 'helpline-support',
        sceneMood: 'warm',
        visualLabel: 'Kịp thời điều trị và thức tỉnh',
      },
      {
        id: 'c5-p6',
        panelNumber: 6,
        narration: 'Sau thời gian kiên trì phục hồi, Kiên trở lại sân tập và trở thành tuyên truyền viên tích cực kể lại bài học của chính mình.',
        dialogues: [
          { speaker: 'Kiên', text: 'Đừng bao giờ đánh đổi ước mơ chỉ vì một chữ "THỬ"! Tránh xa ma túy ngay từ đầu!', position: 'center', tone: 'shout' },
        ],
        scenePreset: 'fresh-start',
        sceneMood: 'hopeful',
        visualLabel: 'Bài học cảnh tỉnh cho giới trẻ',
      },
    ],
  },
  {
    id: 'comic-06',
    title: 'Bóng Cười, Cỏ Mỹ – Không Hề "Vô Hại"',
    subtitle: 'Bóc trần sự thật về khí cười N2O và ma túy thế hệ mới',
    topic: 'Tác hại của ma túy',
    targetAge: 'Học sinh THPT & Sinh viên',
    coverPreset: 'laughing-gas-warning',
    coverAccent: 'from-emerald-600 to-teal-600',
    summary:
      'Quân cho rằng "bóng cười" và "cỏ Mỹ" chỉ là trò giải trí nhẹ nhàng ở quán xá. Nhưng chứng kiến người bạn bị tê liệt hai chân sau nhiều lần hít khí N2O đã giúp Quân hiểu rõ hiểm họa.',
    message:
      '"Bóng cười" (khí N2O) tàn phá tủy sống và dây thần kinh, còn "cỏ Mỹ" chứa cần sa tổng hợp cực độc gây loạn thần. Đừng bị đánh lừa bởi tên gọi nghe có vẻ vui vẻ!',
    actionTip:
      'Nói không với bóng cười, shisha không rõ nguồn gốc và các gói "thảo mộc thư giãn" trôi nổi.',
    panels: [
      {
        id: 'c6-p1',
        panelNumber: 1,
        narration: 'Tối cuối tuần đi ngang phố đông, Quân thấy vài thanh niên cầm quả bóng bay lớn hít vào rồi cười ngặt nghẽo.',
        dialogues: [
          { speaker: 'Bạn cùng nhóm', text: 'Bóng cười đấy, hít cho vui vài giây thôi chứ có phải ma túy đâu mà lo!', position: 'left', tone: 'warning' },
          { speaker: 'Quân', text: 'Nghe nhiều người bảo vậy, không biết thực hư thế nào?', position: 'right' },
        ],
        scenePreset: 'laughing-gas-warning',
        sceneMood: 'tense',
        visualLabel: 'Ngộ nhận về "bóng cười" vô hại',
      },
      {
        id: 'c6-p2',
        panelNumber: 2,
        narration: 'Ngày hôm sau, Quân cùng chị gái (là sinh viên y khoa) đi thăm một anh bạn học cũ đang phải điều trị tại bệnh viện.',
        dialogues: [
          { speaker: 'Anh bạn', text: 'Anh cũng từng nghĩ bóng cười chỉ để vui... Nhưng hít nhiều quá, giờ hai chân anh tê bì, không tự đứng vững nổi nữa!', position: 'left', tone: 'warning' },
        ],
        scenePreset: 'health-damage',
        sceneMood: 'danger',
        visualLabel: 'Hậu quả tổn thương tủy sống do khí N2O',
      },
      {
        id: 'c6-p3',
        panelNumber: 3,
        narration: 'Chị gái Quân giải thích cặn kẽ cơ chế gây hại của khí cười N2O và "cỏ Mỹ".',
        dialogues: [
          { speaker: 'Chị gái (Y khoa)', text: 'Khí N2O phá hủy vitamin B12, gây thoái hóa tủy sống và thiếu oxy não. Còn "cỏ Mỹ" thực chất là thảo mộc tẩm cần sa tổng hợp thuộc danh mục ma túy cấm!', position: 'right' },
        ],
        scenePreset: 'teacher-guidance',
        sceneMood: 'bright',
        visualLabel: 'Sự thật khoa học đằng sau tên gọi',
      },
      {
        id: 'c6-p4',
        panelNumber: 4,
        narration: 'Không chỉ nguy hại sức khỏe, chị gái còn cho Quân xem Nghị quyết 173/2024/QH15 và Nghị định 90/2024/NĐ-CP.',
        dialogues: [
          { speaker: 'Quân', text: 'Ồ! Pháp luật đã cấm khí, chất gây nghiện gây hại cho sức khỏe và cập nhật liên tục các chất ma túy mới vào danh mục cấm!', position: 'left' },
        ],
        scenePreset: 'police-community',
        sceneMood: 'bright',
        visualLabel: 'Quy định nghiêm minh của pháp luật',
      },
      {
        id: 'c6-p5',
        panelNumber: 5,
        narration: 'Quân quay về kể ngay sự thật cho nhóm bạn và rủ cả nhóm chuyển sang đi đạp xe, chơi cầu lông mỗi cuối tuần.',
        dialogues: [
          { speaker: 'Quân', text: 'Tiếng cười thật sự đến từ sức khỏe và tình bạn lành mạnh, không đến từ quả bóng chứa khí độc đâu các cậu ạ!', position: 'right', tone: 'shout' },
        ],
        scenePreset: 'say-no-courage',
        sceneMood: 'warm',
        visualLabel: 'Thức tỉnh bạn bè chọn giải trí lành mạnh',
      },
      {
        id: 'c6-p6',
        panelNumber: 6,
        narration: 'Cả nhóm bạn cùng thiết kế tờ rơi infographic cảnh báo tác hại bóng cười và cỏ Mỹ chia sẻ trong câu lạc bộ sinh viên.',
        dialogues: [
          { speaker: 'Nhóm bạn Quân', text: 'Nói KHÔNG với bóng cười và ma túy thế hệ mới!', position: 'center' },
        ],
        scenePreset: 'happy-victory',
        sceneMood: 'hopeful',
        visualLabel: 'Lan tỏa thông điệp đúng tới cộng đồng',
      },
    ],
  },
  {
    id: 'comic-07',
    title: 'Vòng Tay Gia Đình – Lá Chắn Đầu Tiên',
    subtitle: 'Trách nhiệm lắng nghe, quan tâm và đồng hành của cha mẹ',
    topic: 'Gia đình & Nhà trường',
    targetAge: 'Phụ huynh & Học sinh',
    coverPreset: 'family-embrace',
    coverAccent: 'from-emerald-600 to-green-500',
    summary:
      'Bố mẹ bận rộn ít trò chuyện khiến An cảm thấy cô đơn và suýt kết bạn với nhóm thanh niên xấu trên mạng. Một bữa cơm tối đầy yêu thương và lắng nghe đã thay đổi tất cả.',
    message:
      'Sự quan tâm, lắng nghe không phán xét của cha mẹ là "vắc-xin" tinh thần mạnh mẽ nhất giúp con cái miễn nhiễm trước mọi cám dỗ của tệ nạn xã hội.',
    actionTip:
      'Mỗi ngày dành ít nhất 20 phút trò chuyện cởi mở giữa cha mẹ và con cái về trường lớp, bạn bè và những điều con đang băn khoăn.',
    panels: [
      {
        id: 'c7-p1',
        panelNumber: 1,
        narration: 'Dạo gần đây An học hành căng thẳng, điểm kiểm tra giảm sút, trong khi bố mẹ lại thường xuyên tăng ca về muộn.',
        dialogues: [
          { speaker: 'An', text: 'Ở nhà chẳng ai có thời gian nghe mình nói... Mình buồn quá!', position: 'center', tone: 'thought' },
        ],
        scenePreset: 'worried-talk',
        sceneMood: 'tense',
        visualLabel: 'Khoảng trống cô đơn của tuổi mới lớn',
      },
      {
        id: 'c7-p2',
        panelNumber: 2,
        narration: 'Trên mạng xã hội, một tài khoản lạ liên tục nhắn tin vỗ về An rồi rủ An đi "tụ tập giải sầu" vào buổi tối.',
        dialogues: [
          { speaker: 'Người lạ online', text: 'Đi với hội anh đi, có đồ "xả stress" cực đỉnh, quên hết áp lực thi cử ngay!', position: 'left', tone: 'warning' },
        ],
        scenePreset: 'party-peer-pressure',
        sceneMood: 'danger',
        visualLabel: 'Kẻ xấu lợi dụng lúc trẻ cô đơn',
      },
      {
        id: 'c7-p3',
        panelNumber: 3,
        narration: 'Mẹ An nhận thấy con ít nói hơn, tối nào cũng đóng cửa phòng nhìn điện thoại lo lắng. Mẹ quyết định gõ cửa ngồi tâm sự cùng con.',
        dialogues: [
          { speaker: 'Mẹ An', text: 'An ơi, dạo này mẹ bận quá nên ít hỏi han con. Có chuyện gì làm con buồn hay lo lắng không? Kể mẹ nghe nhé!', position: 'left' },
        ],
        scenePreset: 'family-embrace',
        sceneMood: 'warm',
        visualLabel: 'Mẹ chủ động lắng nghe không trách mắng',
      },
      {
        id: 'c7-p4',
        panelNumber: 4,
        narration: 'Cảm nhận được sự dịu dàng của mẹ, An mở lòng kể hết áp lực học tập và cả tin nhắn rủ rê khả nghi trên mạng.',
        dialogues: [
          { speaker: 'An', text: 'Mẹ ơi, có người lạ cứ nhắn rủ con đi chơi tối và nói có đồ giải sầu... Con thấy hơi sợ!', position: 'right' },
          { speaker: 'Bố An', text: 'Cảm ơn con đã tin tưởng kể với bố mẹ! Đó là chiêu dụ dỗ dùng chất kích thích đấy con ạ!', position: 'left' },
        ],
        scenePreset: 'family-embrace',
        sceneMood: 'warm',
        visualLabel: 'Sự tin cậy hóa giải nguy cơ kịp thời',
      },
      {
        id: 'c7-p5',
        panelNumber: 5,
        narration: 'Bố mẹ cùng An chặn tài khoản xấu, báo cáo nhà trường để cảnh báo các bạn khác, và lập lịch sinh hoạt gia đình cuối tuần.',
        dialogues: [
          { speaker: 'Bố An', text: 'Từ nay tối thứ Sáu là "Giờ Gia Đình" – cả nhà cùng nấu ăn, chơi thể thao và chia sẻ mọi chuyện nhé!', position: 'left' },
        ],
        scenePreset: 'police-community',
        sceneMood: 'bright',
        visualLabel: 'Gia đình cùng đồng hành bảo vệ con',
      },
      {
        id: 'c7-p6',
        panelNumber: 6,
        narration: 'Tinh thần An vui vẻ trở lại, kết quả học tập tiến bộ rõ rệt. Em hiểu rằng gia đình luôn là điểm tựa an toàn nhất.',
        dialogues: [
          { speaker: 'An', text: 'Có bố mẹ luôn lắng nghe, con chẳng bao giờ thấy cô đơn nữa!', position: 'center' },
        ],
        scenePreset: 'happy-victory',
        sceneMood: 'hopeful',
        visualLabel: 'Hạnh phúc từ vòng tay gia đình',
      },
    ],
  },
  {
    id: 'comic-08',
    title: 'Mái Trường An Toàn – Không Ma Túy',
    subtitle: 'Trách nhiệm phối hợp giữa nhà trường, thầy cô và học sinh',
    topic: 'Gia đình & Nhà trường',
    targetAge: 'Giáo viên, Học sinh & Cộng đồng',
    coverPreset: 'safe-school',
    coverAccent: 'from-blue-600 to-emerald-600',
    summary:
      'Trường THCS Bình Minh triển khai mô hình "Hòm thư An toàn", Câu lạc bộ Pháp luật và sự phối hợp cùng Công an xã, giúp ngăn chặn kịp thời điểm bán hàng trôi nổi quanh trường.',
    message:
      'Xây dựng trường học không ma túy cần sự chung tay của cả tập thể: thầy cô tận tâm, phụ huynh đồng hành, học sinh chủ động và lực lượng chức năng sát cánh.',
    actionTip:
      'Tích cực tham gia câu lạc bộ tuyên truyền pháp luật tại trường và mạnh dạn phản ánh nguy cơ mất an toàn qua kênh của nhà trường.',
    panels: [
      {
        id: 'c8-p1',
        panelNumber: 1,
        narration: 'Đầu năm học mới, Trường Bình Minh phát động phong trào "Mái trường xanh – sạch – an toàn – không ma túy" theo Quyết định 140/QĐ-TTg.',
        dialogues: [
          { speaker: 'Thầy Hiệu trưởng', text: 'Mỗi thầy cô và mỗi học sinh là một chiến sĩ giữ gìn mái trường trong sạch, an toàn!', position: 'center' },
        ],
        scenePreset: 'safe-school',
        sceneMood: 'bright',
        visualLabel: 'Phát động trường học không ma túy',
      },
      {
        id: 'c8-p2',
        panelNumber: 2,
        narration: 'Nhà trường đặt "Hòm thư Lắng nghe & An toàn" (cả trực tiếp và trực tuyến) để học sinh có thể phản ánh bảo mật mọi dấu hiệu bất thường.',
        dialogues: [
          { speaker: 'Chi (Lớp trưởng)', text: 'Có Hòm thư An toàn bảo mật thông tin, bạn nào thấy chuyện đáng ngờ cũng dám báo thầy cô ngay!', position: 'left' },
        ],
        scenePreset: 'teacher-guidance',
        sceneMood: 'warm',
        visualLabel: 'Kênh tiếp nhận thông tin an toàn, bảo mật',
      },
      {
        id: 'c8-p3',
        panelNumber: 3,
        narration: 'Một buổi sáng, qua Hòm thư An toàn, nhà trường nhận được tin báo có quán nhỏ cuối ngõ lén bán thuốc lá điện tử và gói bột lạ cho học sinh.',
        dialogues: [
          { speaker: 'Cô Tổng phụ trách', text: 'Thông tin rất kịp thời! Nhà trường lập tức phối hợp với Công an phường và Ban đại diện Cha mẹ học sinh!', position: 'right', tone: 'warning' },
        ],
        scenePreset: 'worried-talk',
        sceneMood: 'tense',
        visualLabel: 'Phát hiện nguy cơ từ quán hàng trôi nổi',
      },
      {
        id: 'c8-p4',
        panelNumber: 4,
        narration: 'Ngay chiều hôm đó, lực lượng Công an phường kiểm tra, xử lý dứt điểm tụ điểm bán hàng cấm và tuần tra định kỳ giờ tan trường.',
        dialogues: [
          { speaker: 'Cán bộ Công an', text: 'Cảm ơn nhà trường và các em học sinh đã cung cấp tin báo chính xác để bảo vệ an toàn khu vực trường học!', position: 'left' },
        ],
        scenePreset: 'police-community',
        sceneMood: 'bright',
        visualLabel: 'Lực lượng chức năng xử lý dứt điểm',
      },
      {
        id: 'c8-p5',
        panelNumber: 5,
        narration: 'Cuối tuần, Câu lạc bộ Pháp luật học đường tổ chức hội thi "Rung chuông vàng – Em hiểu luật phòng, chống ma túy" vô cùng sôi nổi.',
        dialogues: [
          { speaker: 'Học sinh', text: 'Học pháp luật qua trò chơi và truyện tranh vừa dễ nhớ lại vừa thiết thực quá!', position: 'right' },
        ],
        scenePreset: 'safe-school',
        sceneMood: 'warm',
        visualLabel: 'Sân chơi ngoại khóa giáo dục pháp luật',
      },
      {
        id: 'c8-p6',
        panelNumber: 6,
        narration: 'Cổng trường Bình Minh giờ đây luôn rộn ràng tiếng cười, bình yên trong vòng tay gắn kết của Gia đình – Nhà trường – Xã hội.',
        dialogues: [
          { speaker: 'Tập thể trường', text: 'Chung tay xây dựng mái trường hạnh phúc, không ma túy!', position: 'center', tone: 'shout' },
        ],
        scenePreset: 'happy-victory',
        sceneMood: 'hopeful',
        visualLabel: 'Bình yên dưới mái trường không ma túy',
      },
    ],
  },
  {
    id: 'comic-09',
    title: 'Gõ Cửa Tìm Sự Trợ Giúp',
    subtitle: 'Cách tìm sự giúp đỡ đúng lúc cho bản thân hoặc bạn bè',
    topic: 'Tìm kiếm sự trợ giúp',
    targetAge: 'Học sinh, Thanh thiếu niên',
    coverPreset: 'helpline-support',
    coverAccent: 'from-cyan-600 to-blue-600',
    summary:
      'Phát hiện bạn thân Đức bị một nhóm xấu ép dùng thử chất lạ và đe dọa không được kể với ai, Huy đã dũng cảm gọi Tổng đài Quốc gia 111 và báo thầy giáo để cứu bạn thoát hiểm.',
    message:
      'Im lặng trước mối đe dọa chỉ khiến kẻ xấu lấn tới. Luôn nhớ các địa chỉ tin cậy: Cha mẹ, Thầy cô, Tổng đài Bảo vệ Trẻ em 111 và Cảnh sát 113!',
    actionTip:
      'Lưu sẵn số 111 (miễn phí 24/7) và 113 vào điện thoại; khi bạn bè gặp nguy hiểm, tìm người lớn giúp ngay lập tức.',
    panels: [
      {
        id: 'c9-p1',
        panelNumber: 1,
        narration: 'Huy nhận thấy cậu bạn thân tên Đức mấy hôm nay rất hoảng sợ, hay giật mình mỗi khi có tin nhắn đến.',
        dialogues: [
          { speaker: 'Huy', text: 'Đức ơi, có chuyện gì thế? Cậu cứ nói thật với tớ đi!', position: 'left' },
          { speaker: 'Đức', text: 'Huy đừng nói với ai nhé... Mấy anh ngoài tiệm net ép tớ cầm gói hàng lạ, dọa nếu báo ai sẽ chặn đường đánh!', position: 'right', tone: 'warning' },
        ],
        scenePreset: 'worried-talk',
        sceneMood: 'danger',
        visualLabel: 'Bạn thân bị đe dọa và ép buộc',
      },
      {
        id: 'c9-p2',
        panelNumber: 2,
        narration: 'Đức rất sợ bị trả thù nếu báo người lớn, nhưng Huy bình tĩnh trấn an bạn: tự mình gánh chịu một mình mới là nguy hiểm nhất.',
        dialogues: [
          { speaker: 'Huy', text: 'Đức nghe tớ này! Cậu không làm gì sai cả. Nếu im lặng, họ sẽ còn ép cậu làm việc phạm pháp nặng hơn!', position: 'left' },
        ],
        scenePreset: 'say-no-courage',
        sceneMood: 'tense',
        visualLabel: 'Khuyên bạn không im lặng trước cái xấu',
      },
      {
        id: 'c9-p3',
        panelNumber: 3,
        narration: 'Huy cùng Đức đến phòng tư vấn học đường gặp cô giáo tâm lý và gọi điện tới Tổng đài Quốc gia bảo vệ trẻ em 111 để được hướng dẫn.',
        dialogues: [
          { speaker: 'Tư vấn viên 111', text: 'Tổng đài 111 xin nghe! Các cháu làm rất đúng khi gọi ngay. Mọi thông tin của các cháu sẽ được bảo mật và kết nối công an bảo vệ ngay!', position: 'right' },
        ],
        scenePreset: 'helpline-support',
        sceneMood: 'bright',
        visualLabel: 'Kết nối Tổng đài 111 và tư vấn học đường',
      },
      {
        id: 'c9-p4',
        panelNumber: 4,
        narration: 'Cô giáo lập tức mời bố mẹ Đức đến và phối hợp cùng Công an địa phương (113) xử lý nhóm đối tượng đe dọa học sinh.',
        dialogues: [
          { speaker: 'Cán bộ Công an', text: 'Cháu cứ yên tâm đi học bình thường. Lực lượng Công an sẽ bảo vệ an toàn cho cháu và xử lý nghiêm nhóm đối tượng kia!', position: 'left' },
        ],
        scenePreset: 'police-community',
        sceneMood: 'warm',
        visualLabel: 'Cơ quan chức năng bảo vệ học sinh',
      },
      {
        id: 'c9-p5',
        panelNumber: 5,
        narration: 'Bố mẹ Đức ôm con đầy xúc động và cảm ơn Huy đã không im lặng trước nguy hiểm của bạn mình.',
        dialogues: [
          { speaker: 'Mẹ Đức', text: 'Cảm ơn cháu Huy nhiều lắm! Nhờ hai cháu dũng cảm lên tiếng mà Đức đã được an toàn!', position: 'left' },
          { speaker: 'Đức', text: 'Từ nay có chuyện gì con sẽ nói ngay với bố mẹ và thầy cô ạ!', position: 'right' },
        ],
        scenePreset: 'family-embrace',
        sceneMood: 'warm',
        visualLabel: 'Thoát khỏi nguy hiểm nhờ lên tiếng đúng lúc',
      },
      {
        id: 'c9-p6',
        panelNumber: 6,
        narration: 'Trên tấm bảng lớp, hai bạn cùng ghi thật to: "Khi cần giúp đỡ – Đừng im lặng! Gọi 111 hoặc 113!"',
        dialogues: [
          { speaker: 'Huy & Đức', text: 'Tìm sự trợ giúp đúng lúc chính là hành động dũng cảm nhất!', position: 'center' },
        ],
        scenePreset: 'happy-victory',
        sceneMood: 'hopeful',
        visualLabel: 'Ghi nhớ địa chỉ trợ giúp tin cậy',
      },
    ],
  },
  {
    id: 'comic-10',
    title: 'Khởi Đầu Mới Sau Vấp Ngã',
    subtitle: 'Không kỳ thị – Đồng hành hỗ trợ cai nghiện và tái hòa nhập cộng đồng',
    topic: 'Tìm kiếm sự trợ giúp',
    targetAge: 'Thanh thiếu niên & Cộng đồng',
    coverPreset: 'fresh-start',
    coverAccent: 'from-green-600 to-emerald-500',
    summary:
      'Anh Hải từng lầm lỡ vướng vào ma túy nhưng quyết tâm đi cai nghiện tự nguyện. Khi trở về địa phương, sự bao dung của gia đình, tổ dân phố và một xưởng mộc đã mở ra tương lai mới cho anh.',
    message:
      'Người lầm lỡ hoàn toàn có thể làm lại cuộc đời nếu có ý chí cai nghiện và vòng tay không kỳ thị của cộng đồng. Chung tay hỗ trợ tái hòa nhập là cách bền vững để đẩy lùi ma túy!',
    actionTip:
      'Tôn trọng, động viên người đang cai nghiện hoặc sau cai; tuyệt đối không kỳ thị, xa lánh để giúp họ tự tin xây dựng cuộc sống mới.',
    panels: [
      {
        id: 'c10-p1',
        panelNumber: 1,
        narration: 'Sau một thời gian tuổi trẻ bồng bột sa vào ma túy, anh Hải nhận ra sai lầm và chủ động đăng ký cai nghiện tự nguyện theo quy định pháp luật.',
        dialogues: [
          { speaker: 'Anh Hải', text: 'Tôi muốn làm lại cuộc đời, muốn khỏe mạnh trở về phụng dưỡng mẹ!', position: 'left' },
          { speaker: 'Bác sĩ tư vấn', text: 'Quyết tâm của anh là bước khởi đầu quan trọng nhất! Chúng tôi sẽ đồng hành cùng anh qua từng giai đoạn điều trị.', position: 'right' },
        ],
        scenePreset: 'helpline-support',
        sceneMood: 'warm',
        visualLabel: 'Quyết tâm cai nghiện tự nguyện',
      },
      {
        id: 'c10-p2',
        panelNumber: 2,
        narration: 'Tại cơ sở cai nghiện, anh Hải kiên trì vượt qua giai đoạn cắt cơn, tham gia tư vấn tâm lý và chăm chỉ học nghề mộc.',
        dialogues: [
          { speaker: 'Anh Hải', text: 'Khó khăn thật đấy, nhưng mỗi ngày cố gắng một chút mình lại thấy tương lai sáng hơn!', position: 'center' },
        ],
        scenePreset: 'fresh-start',
        sceneMood: 'bright',
        visualLabel: 'Kiên trì phục hồi và học nghề mới',
      },
      {
        id: 'c10-p3',
        panelNumber: 3,
        narration: 'Ngày hoàn thành cai nghiện trở về khu phố, anh Hải không khỏi lo âu sợ hàng xóm e ngại, xa lánh.',
        dialogues: [
          { speaker: 'Anh Hải', text: 'Liệu mọi người có còn tin tưởng và cho mình cơ hội làm việc không...', position: 'left', tone: 'thought' },
        ],
        scenePreset: 'worried-talk',
        sceneMood: 'tense',
        visualLabel: 'Nỗi lo ánh nhìn định kiến khi trở về',
      },
      {
        id: 'c10-p4',
        panelNumber: 4,
        narration: 'Thật ấm áp! Cán bộ phường, Đoàn thanh niên và bác chủ xưởng mộc gần nhà đã chủ động đến thăm hỏi, động viên và giới thiệu việc làm cho anh.',
        dialogues: [
          { speaker: 'Bác chủ xưởng mộc', text: 'Ai cũng có lúc vấp ngã, quan trọng là biết đứng dậy! Cháu có tay nghề rồi, mai sang xưởng bác làm việc nhé!', position: 'right' },
        ],
        scenePreset: 'family-embrace',
        sceneMood: 'warm',
        visualLabel: 'Vòng tay bao dung và cơ hội việc làm',
      },
      {
        id: 'c10-p5',
        panelNumber: 5,
        narration: 'Có công việc ổn định, thu nhập lương thiện và sự động viên của cộng đồng, anh Hải cắt đứt hoàn toàn với bạn xấu và sống rất tích cực.',
        dialogues: [
          { speaker: 'Cán bộ Đoàn', text: 'Anh Hải nay còn giúp phường hướng dẫn nghề cho các thanh niên khác nữa, thật đáng quý!', position: 'left' },
        ],
        scenePreset: 'police-community',
        sceneMood: 'bright',
        visualLabel: 'Sống có ích và phòng ngừa tái nghiện',
      },
      {
        id: 'c10-p6',
        panelNumber: 6,
        narration: 'Trong ngày hội Toàn dân phòng, chống ma túy, anh Hải mỉm cười chia sẻ câu chuyện vượt qua bóng tối để tiếp thêm niềm tin cho mọi người.',
        dialogues: [
          { speaker: 'Anh Hải', text: 'Đừng bao giờ thử ma túy! Và nếu ai lỡ vấp ngã, hãy dũng cảm tìm sự giúp đỡ – cộng đồng luôn dang rộng vòng tay!', position: 'center', tone: 'shout' },
        ],
        scenePreset: 'happy-victory',
        sceneMood: 'hopeful',
        visualLabel: 'Khởi đầu mới tươi sáng cùng cộng đồng',
      },
    ],
  },
];
