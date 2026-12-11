import type { QuizSet } from '../types';

export const INITIAL_QUIZ_SETS: QuizSet[] = [
  {
    id: 'quiz-basics',
    title: 'Bộ đề 1: Kiến thức nền tảng về ma túy và tác hại',
    topic: 'Kiến thức chung & Sức khỏe',
    difficulty: 'Cơ bản',
    description:
      'Giúp học sinh và người dân nắm vững khái niệm ma túy, cơ chế gây nghiện, tác hại đối với sức khỏe thể chất, tinh thần và cộng đồng.',
    estimatedMinutes: 6,
    questions: [
      {
        id: 'q1-1',
        question: 'Theo quy định pháp luật Việt Nam, chất ma túy được hiểu chính xác là gì?',
        options: [
          'Chỉ bao gồm heroin và thuốc phiện có nguồn gốc tự nhiên.',
          'Chất gây nghiện, chất hướng thần được quy định trong danh mục chất ma túy do Chính phủ ban hành.',
          'Mọi loại thuốc giảm đau bán tại hiệu thuốc thông thường.',
          'Chỉ những chất ở dạng bột trắng hoặc viên nén màu sắc sặc sỡ.',
        ],
        correctIndex: 1,
        explanation:
          'Chất ma túy bao gồm chất gây nghiện và chất hướng thần (có nguồn gốc tự nhiên, bán tổng hợp hoặc tổng hợp) được quy định trong danh mục chất ma túy do Chính phủ ban hành (Nghị định 57/2022/NĐ-CP và Nghị định 90/2024/NĐ-CP).',
        reference: 'Luật Phòng, chống ma túy & Nghị định 57/2022/NĐ-CP',
      },
      {
        id: 'q1-2',
        question: 'Quan điểm "chỉ thử ma túy một lần cho biết thì sẽ không nghiện" là đúng hay sai?',
        options: [
          'Đúng, vì phải dùng ít nhất 10 lần mới có thể bị nghiện.',
          'Đúng, nếu chỉ sử dụng các loại ma túy tổng hợp dạng nhẹ.',
          'Hoàn toàn sai, vì chỉ một lần dùng cũng có thể gây ngộ độc cấp, sốc thuốc và kích hoạt cơ chế lệ thuộc tâm lý nhanh chóng.',
          'Đúng, nếu người sử dụng có thể lực khỏe mạnh và chơi thể thao.',
        ],
        correctIndex: 2,
        explanation:
          'Không có mức sử dụng ma túy nào là an toàn. Ngay từ lần thử đầu tiên, ma túy tổng hợp đã tác động mạnh lên hệ thần kinh trung ương, có thể gây ảo giác, co giật, sốc thuốc nguy hiểm tính mạng và tạo cảm giác thôi thúc dùng lại.',
      },
      {
        id: 'q1-3',
        question: 'Ma túy tổng hợp (như ma túy đá, thuốc lắc, ketamin) tác động nguy hiểm nhất lên cơ quan nào của cơ thể?',
        options: [
          'Hệ thần kinh trung ương và não bộ, gây loạn thần, hoang tưởng, ảo giác.',
          'Chỉ gây ảnh hưởng nhẹ đến da và tóc.',
          'Không ảnh hưởng đến não bộ mà chỉ làm giảm cân nhanh.',
          'Chỉ gây mệt mỏi thoáng qua rồi tự hết sau một đêm ngủ.',
        ],
        correctIndex: 0,
        explanation:
          'Ma túy tổng hợp phá hủy trực tiếp tế bào thần kinh, gây rối loạn hành vi, mất kiểm soát cảm xúc, hoang tưởng bị hại ("ngáo đá"), trầm cảm nặng, tổn thương tim mạch và có thể dẫn đến đột quỵ.',
      },
      {
        id: 'q1-4',
        question: 'Theo Thông tư 18/2021/TT-BYT của Bộ Y tế, có bao nhiêu tiêu chuẩn chẩn đoán tình trạng nghiện ma túy?',
        options: [
          '3 tiêu chuẩn, phải có đủ cả 3 tiêu chuẩn.',
          '6 tiêu chuẩn, xác định nghiện khi có ít nhất 3 tiêu chuẩn xuất hiện đồng thời trong ít nhất 01 tháng.',
          '10 tiêu chuẩn, chỉ cần có 1 tiêu chuẩn là nghiện.',
          '2 tiêu chuẩn là cân nặng giảm và thức khuya.',
        ],
        correctIndex: 1,
        explanation:
          'Điều 3 Thông tư 18/2021/TT-BYT quy định 6 tiêu chuẩn lâm sàng (ham muốn mạnh mẽ, khó kiểm soát hành vi, hội chứng cai, dung nạp tăng liều, thờ ơ hoạt động khác, tiếp tục dùng dù biết hại). Có từ 3/6 tiêu chuẩn trong ít nhất 1 tháng được chẩn đoán nghiện.',
        reference: 'Thông tư 18/2021/TT-BYT',
      },
      {
        id: 'q1-5',
        question: 'Hiện tượng "dung nạp" ở người sử dụng ma túy có nghĩa là gì?',
        options: [
          'Cơ thể đã hoàn toàn thích nghi và không còn bị ma túy gây hại.',
          'Người sử dụng phải ngày càng tăng liều lượng mới đạt được cảm giác như ban đầu.',
          'Người sử dụng có thể dễ dàng tự bỏ ma túy mà không cần hỗ trợ.',
          'Cơ thể tự đào thải hoàn toàn ma túy trong vài phút.',
        ],
        correctIndex: 1,
        explanation:
          'Dung nạp là dấu hiệu điển hình của sự lệ thuộc: cơ thể đòi hỏi liều lượng ma túy ngày càng cao hơn và tần suất dày hơn, làm tăng vọt nguy cơ quá liều và tử vong.',
      },
      {
        id: 'q1-6',
        question: 'Tác hại của ma túy đối với gia đình người nghiện thường biểu hiện rõ nhất ở điểm nào?',
        options: [
          'Không ảnh hưởng gì nếu người nghiện tự kiếm tiền.',
          'Gây kiệt quệ kinh tế, đổ vỡ hạnh phúc, mất an toàn cho người thân và tạo gánh nặng tâm lý nặng nề.',
          'Chỉ ảnh hưởng đến chi phí đi lại hằng ngày.',
          'Giúp gia đình gắn kết hơn khi sống khép kín.',
        ],
        correctIndex: 1,
        explanation:
          'Ma túy là nguyên nhân hàng đầu làm suy kiệt tài sản gia đình, phát sinh mâu thuẫn, bạo lực gia đình, ảnh hưởng trực tiếp tới tương lai học tập và tâm lý của trẻ em trong nhà.',
      },
      {
        id: 'q1-7',
        question: 'Dấu hiệu nào sau đây giúp gia đình và thầy cô sớm nghi ngờ học sinh có nguy cơ tiếp xúc chất gây nghiện?',
        options: [
          'Thường xuyên tham gia hoạt động thể thao và sinh hoạt Đoàn, Đội.',
          'Thay đổi thất thường tính cách, hay cáu gắt, bỏ học, sa sút học tập, xin tiền bất thường và giao du với nhóm bạn lạ.',
          'Tích cực đặt câu hỏi trong giờ học và ngủ đủ giấc.',
          'Thích đọc sách và tham gia câu lạc bộ kỹ năng sống.',
        ],
        correctIndex: 1,
        explanation:
          'Sự thay đổi đột ngột về giờ giấc sinh hoạt, kết quả học tập, nhu cầu chi tiêu bất thường, che giấu vật dụng lạ (pod, gói bột, thảo mộc) và lánh mặt gia đình là những tín hiệu cảnh báo cần quan tâm, trò chuyện sớm.',
      },
      {
        id: 'q1-8',
        question: 'Sử dụng chung bơm kim tiêm khi tiêm chích ma túy làm gia tăng nguy cơ lây nhiễm bệnh nguy hiểm nào?',
        options: [
          'Bệnh cận thị và đau dạ dày.',
          'HIV/AIDS, viêm gan B, viêm gan C và các nhiễm trùng máu nguy hiểm.',
          'Cảm cúm thông thường theo mùa.',
          'Không lây nhiễm bệnh nào nếu rửa qua bằng nước lã.',
        ],
        correctIndex: 1,
        explanation:
          'Dùng chung kim tiêm truyền trực tiếp máu mang mầm bệnh từ người này sang người khác, là con đường lây truyền rất cao của HIV, virus viêm gan B, C và nhiễm khuẩn huyết.',
      },
      {
        id: 'q1-9',
        question: 'Khi phát hiện bạn thân đang có dấu hiệu bị lôi kéo dùng chất lạ nghi là ma túy, em nên làm gì?',
        options: [
          'Im lặng che giấu vì sợ bạn giận.',
          'Thử dùng cùng bạn để hiểu cảm giác của bạn.',
          'Khuyên ngăn bạn tránh xa và báo ngay cho thầy cô, phụ huynh hoặc người lớn đáng tin cậy để giúp bạn kịp thời.',
          'Đăng lên mạng xã hội để chê cười bạn.',
        ],
        correctIndex: 2,
        explanation:
          'Giúp bạn đúng cách không phải là bao che sai lầm, mà là báo sớm cho người lớn có trách nhiệm (cha mẹ, giáo viên, tư vấn học đường) để bảo vệ bạn an toàn trước khi quá muộn.',
      },
      {
        id: 'q1-10',
        question: 'Đường dây nóng Quốc gia bảo vệ trẻ em hỗ trợ miễn phí 24/7 khi trẻ em, học sinh gặp nguy cơ xâm hại hoặc bị lôi kéo tệ nạn là số nào?',
        options: ['111', '114', '115', '1080'],
        correctIndex: 0,
        explanation:
          'Tổng đài Quốc gia bảo vệ trẻ em 111 hoạt động 24/7, hoàn toàn miễn phí cước gọi, tiếp nhận thông tin, tư vấn và kết nối hỗ trợ kịp thời cho trẻ em và thanh thiếu niên. Khi cần báo tin khẩn cấp về tội phạm, gọi 113.',
      },
    ],
  },
  {
    id: 'quiz-disguised-skills',
    title: 'Bộ đề 2: Nhận diện ma túy trá hình & Kỹ năng phòng tránh',
    topic: 'Ma túy thế hệ mới & Kỹ năng sống',
    difficulty: 'Trung bình',
    description:
      'Tập trung vào các thủ đoạn ngụy trang ma túy tinh vi (kẹo, nước vui, thuốc lá điện tử, bóng cười) và kỹ năng xử lý tình huống thực tế.',
    estimatedMinutes: 7,
    questions: [
      {
        id: 'q2-1',
        question: 'Ma túy "núp bóng" thực phẩm và đồ uống thường được ngụy trang dưới hình thức nào sau đây?',
        options: [
          'Bánh quy, kẹo dẻo, sô-cô-la, gói bột pha nước ("nước vui", "trà sữa") có bao bì bắt mắt, không rõ nguồn gốc.',
          'Chỉ ở dạng lá khô dễ nhận biết bằng mắt thường.',
          'Chỉ có trong các chai thủy tinh màu đen.',
          'Không bao giờ tồn tại ma túy trong thực phẩm.',
        ],
        correctIndex: 0,
        explanation:
          'Tội phạm ma túy thường trộn chất ma túy tổng hợp hoặc cần sa tổng hợp vào bánh kẹo, nước giải khát đóng gói bắt mắt nhằm đánh lừa học sinh, sinh viên và qua mắt lực lượng chức năng.',
      },
      {
        id: 'q2-2',
        question: 'Vì sao thuốc lá điện tử (vape, pod) trôi nổi đặc biệt nguy hiểm đối với học sinh hiện nay?',
        options: [
          'Chỉ tốn tiền mua tinh dầu, ngoài ra hoàn toàn vô hại.',
          'Ngoài nicotine gây nghiện mạnh và hóa chất độc hại, tinh dầu trôi nổi rất dễ bị pha trộn cần sa tổng hợp hoặc ma túy thế hệ mới gây ngộ độc cấp.',
          'Giúp giảm căng thẳng hiệu quả hơn việc nghỉ ngơi.',
          'Không gây ảnh hưởng đến phổi và tim mạch của người trẻ.',
        ],
        correctIndex: 1,
        explanation:
          'Thực tế đã ghi nhận nhiều ca học sinh nhập viện cấp cứu vì ngộ độc ma túy tổng hợp pha trong tinh dầu thuốc lá điện tử. Quốc hội đã ban hành Nghị quyết 173/2024/QH15 cấm toàn diện thuốc lá điện tử từ năm 2025.',
        reference: 'Nghị quyết 173/2024/QH15',
      },
      {
        id: 'q2-3',
        question: 'Hít "bóng cười" (chứa khí N2O) nhiều lần có thể gây hậu quả nghiêm trọng nào cho sức khỏe?',
        options: [
          'Hoàn toàn vô hại vì chỉ tạo tiếng cười trong vài giây.',
          'Tổn thương hệ thần kinh, tê bì tay chân, thoái hóa tủy sống, rối loạn nhịp tim và có thể tử vong do thiếu oxy.',
          'Giúp tăng cường trí nhớ khi ôn thi.',
          'Chỉ làm khô họng nhẹ rồi hết.',
        ],
        correctIndex: 1,
        explanation:
          'Khí N2O làm bất hoạt vitamin B12, dẫn đến tổn thương myelin bọc dây thần kinh và tủy sống, gây yếu liệt chi, rối loạn cảm giác, thậm chí ngừng thở hoặc rối loạn tâm thần.',
      },
      {
        id: 'q2-4',
        question: 'Trong bữa tiệc sinh nhật, một người quen đưa cho em ly nước đã mở sẵn và nói "uống đi cho vui, nước trái cây đặc biệt đấy". Em nên xử lý thế nào?',
        options: [
          'Uống ngay để tỏ ra hòa đồng và không làm mất lòng.',
          'Nhấp một ngụm nhỏ xem có vị lạ không.',
          'Lịch sự nhưng dứt khoát từ chối, chỉ sử dụng đồ uống tự tay mình mở nắp hoặc do người thân tin cậy chuẩn bị.',
          'Đưa cho bạn bên cạnh uống thử trước.',
        ],
        correctIndex: 2,
        explanation:
          'Nguyên tắc an toàn cốt lõi nơi đông người là không uống đồ uống đã mở sẵn hoặc để khuất tầm mắt. Từ chối dứt khoát và giữ đồ uống của mình luôn trong tầm kiểm soát giúp phòng tránh bị bỏ chất cấm.',
      },
      {
        id: 'q2-5',
        question: 'Khi bị nhóm bạn khích bác "Không dám thử là nhát gan!", cách phản ứng nào thể hiện bản lĩnh đúng đắn nhất?',
        options: [
          'Thử ngay để chứng minh mình không nhát gan.',
          'Cãi nhau to tiếng và xô xát ngay tại chỗ.',
          'Giữ bình tĩnh, nói rõ "Mình không dùng chất này và không cần chứng minh bằng cách tự hại mình", sau đó rời đi cùng người đáng tin cậy.',
          'Cầm lấy rồi giấu vào cặp mang về nhà.',
        ],
        correctIndex: 2,
        explanation:
          'Bản lĩnh thực sự là biết bảo vệ sức khỏe và tương lai của mình trước áp lực đám đông. Tránh tranh cãi căng thẳng, khẳng định lập trường ngắn gọn và rời khỏi tình huống rủi ro là chiến lược an toàn nhất.',
      },
      {
        id: 'q2-6',
        question: 'Một người lạ trên mạng xã hội nhờ em nhận hoặc giao một bưu kiện nhỏ với tiền công rất cao (2 triệu đồng cho 15 phút). Em cần làm gì?',
        options: [
          'Nhận lời ngay vì đây là việc nhẹ lương cao.',
          'Từ chối tuyệt đối và chặn liên hệ, đồng thời báo người lớn hoặc công an nếu thấy dấu hiệu khả nghi vì có thể bị lợi dụng vận chuyển ma túy.',
          'Nhờ bạn thân đi giao hộ để chia đôi tiền công.',
          'Nhận gói hàng nhưng không hỏi bên trong có gì.',
        ],
        correctIndex: 1,
        explanation:
          'Tội phạm ma túy thường lợi dụng học sinh, sinh viên làm "người giao hàng" bằng lời mời việc nhẹ lương cao. Vận chuyển trái phép chất ma túy dù chỉ giao hộ vẫn có thể phải chịu trách nhiệm pháp lý cực kỳ nghiêm trọng.',
      },
      {
        id: 'q2-7',
        question: '"Cỏ Mỹ", "Tobaco" hay "thảo mộc thư giãn" không rõ nguồn gốc thực chất có nguy cơ chứa gì?',
        options: [
          'Chỉ là lá trà xanh sấy khô tự nhiên.',
          'Các chất cần sa tổng hợp cực mạnh thuộc danh mục ma túy cấm, gây ảo giác dữ dội và loạn thần.',
          'Thảo dược giúp dễ ngủ được Bộ Y tế cấp phép.',
          'Gia vị nấu ăn thông thường.',
        ],
        correctIndex: 1,
        explanation:
          '"Cỏ Mỹ" là hỗn hợp thảo mộc được phun tẩm hóa chất cần sa tổng hợp có độc tính mạnh gấp nhiều lần cần sa tự nhiên, gây kích động, co giật, hoang tưởng và tổn thương não nghiêm trọng.',
      },
      {
        id: 'q2-8',
        question: 'Nếu một người bạn bất ngờ có biểu hiện tim đập nhanh, chóng mặt, buồn nôn, nói nhảm sau khi ăn kẹo lạ hoặc hút pod, em cần làm gì đầu tiên?',
        options: [
          'Giấu bạn vào phòng kín để chờ tự tỉnh lại.',
          'Quay video đăng mạng xã hội hỏi mọi người.',
          'Báo ngay cho người lớn, nhân viên y tế nhà trường hoặc gọi cấp cứu 115, đồng thời giữ lại vỏ bao bì/vật dụng khả nghi để bác sĩ xử lý ngộ độc.',
          'Bỏ về nhà ngay để tránh liên lụy.',
        ],
        correctIndex: 2,
        explanation:
          'Ngộ độc ma túy tổng hợp diễn tiến rất nhanh và có thể đe dọa tính mạng. Gọi cấp cứu 115/báo y tế ngay lập tức và cung cấp thông tin về sản phẩm đã dùng giúp bác sĩ cứu chữa kịp thời.',
      },
      {
        id: 'q2-9',
        question: 'Cách tốt nhất để phòng ngừa nguy cơ ma túy từ phía gia đình là gì?',
        options: [
          'Cấm con không được ra khỏi nhà và không nói chuyện về ma túy.',
          'Thường xuyên lắng nghe, đồng hành, trang bị kiến thức nhận diện nguy cơ và tạo sự tin cậy để con sẵn sàng chia sẻ mọi khó khăn.',
          'Giao toàn bộ trách nhiệm giáo dục cho nhà trường.',
          'Chỉ quan tâm khi con đã vi phạm.',
        ],
        correctIndex: 1,
        explanation:
          'Gia đình là lá chắn đầu tiên và bền vững nhất. Khi cha mẹ lắng nghe không phán xét và đồng hành cùng con, trẻ có điểm tựa tinh thần vững chắc và ít bị lôi kéo vào các nhóm xấu.',
      },
      {
        id: 'q2-10',
        question: 'Học sinh có thể góp phần xây dựng "Trường học không ma túy" bằng hành động thiết thực nào?',
        options: [
          'Tham gia các hoạt động ngoại khóa, thể thao, tuyên truyền kiến thức đúng cho bạn bè và mạnh dạn báo thầy cô khi thấy dấu hiệu bất thường quanh trường.',
          'Chỉ tập trung học bài, mặc kệ các bạn xung quanh.',
          'Tò mò tìm mua thử các sản phẩm lạ để tự kiểm tra.',
          'Chia sẻ các bài viết quảng cáo thuốc lá điện tử trên mạng xã hội.',
        ],
        correctIndex: 0,
        explanation:
          'Sống lành mạnh, lan tỏa thông điệp tích cực và chủ động phối hợp với thầy cô giữ gìn môi trường học đường an toàn là đóng góp thiết thực của mỗi học sinh.',
      },
    ],
  },
  {
    id: 'quiz-law',
    title: 'Bộ đề 3: Pháp luật về phòng, chống ma túy',
    topic: 'Pháp luật & Trách nhiệm công dân',
    difficulty: 'Nâng cao',
    description:
      'Kiểm tra hiểu biết chính xác về Luật Phòng, chống ma túy, Nghị quyết 173/2024/QH15, Bộ luật Hình sự và Nghị định xử phạt hành chính.',
    estimatedMinutes: 8,
    questions: [
      {
        id: 'q3-1',
        question: 'Luật Phòng, chống ma túy số 120/2025/QH15 được Quốc hội thông qua vào thời điểm nào và có hiệu lực từ ngày nào?',
        options: [
          'Thông qua 30/03/2021, hiệu lực 01/01/2022.',
          'Thông qua 10/12/2025, có hiệu lực thi hành từ 01/07/2026 (thay thế Luật số 73/2021/QH14).',
          'Thông qua 01/01/2020, hiệu lực 01/01/2021.',
          'Chưa được Quốc hội ban hành.',
        ],
        correctIndex: 1,
        explanation:
          'Quốc hội khóa XV đã thông qua Luật Phòng, chống ma túy số 120/2025/QH15 ngày 10/12/2025, chính thức có hiệu lực từ 01/07/2026, thay thế Luật Phòng, chống ma túy năm 2021 (73/2021/QH14).',
        reference: 'Luật số 120/2025/QH15',
      },
      {
        id: 'q3-2',
        question: 'Theo Nghị quyết số 173/2024/QH15 của Quốc hội, quy định đối với thuốc lá điện tử và thuốc lá nung nóng từ năm 2025 là gì?',
        options: [
          'Cho phép bán tự do cho người trên 18 tuổi.',
          'Chỉ cấm quảng cáo trên truyền hình, vẫn được sử dụng nơi công cộng.',
          'Cấm sản xuất, kinh doanh, nhập khẩu, chứa chấp, vận chuyển và sử dụng từ năm 2025.',
          'Chỉ hạn chế tại khu vực trường tiểu học.',
        ],
        correctIndex: 2,
        explanation:
          'Tại Nghị quyết 173/2024/QH15 (ban hành 30/11/2024), Quốc hội thống nhất cấm sản xuất, kinh doanh, nhập khẩu, chứa chấp, vận chuyển, sử dụng thuốc lá điện tử, thuốc lá nung nóng và các loại khí, chất gây nghiện gây hại sức khỏe từ năm 2025.',
        reference: 'Nghị quyết 173/2024/QH15',
      },
      {
        id: 'q3-3',
        question: 'Theo Khoản 1 Điều 23 Nghị định 144/2021/NĐ-CP, hành vi sử dụng trái phép chất ma túy bị xử phạt vi phạm hành chính như thế nào?',
        options: [
          'Không bị xử phạt nếu sử dụng tại nhà riêng.',
          'Phạt cảnh cáo hoặc phạt tiền từ 1.000.000 đồng đến 2.000.000 đồng.',
          'Chỉ nhắc nhở bằng miệng.',
          'Phạt tiền từ 100.000 đồng đến 200.000 đồng.',
        ],
        correctIndex: 1,
        explanation:
          'Khoản 1 Điều 23 Nghị định 144/2021/NĐ-CP quy định phạt cảnh cáo hoặc phạt tiền từ 1.000.000 đồng đến 2.000.000 đồng đối với hành vi sử dụng trái phép chất ma túy, đồng thời áp dụng biện pháp quản lý người sử dụng theo luật định.',
        reference: 'Nghị định 144/2021/NĐ-CP',
      },
      {
        id: 'q3-4',
        question: 'Hành vi rủ rê, dụ dỗ, xúi giục hoặc bằng thủ đoạn khác lôi kéo người khác sử dụng trái phép chất ma túy có thể bị xử lý về tội danh nào trong Bộ luật Hình sự?',
        options: [
          'Không bị truy cứu trách nhiệm hình sự nếu người kia tự nguyện.',
          'Tội lôi kéo người khác sử dụng trái phép chất ma túy (Điều 258 Bộ luật Hình sự).',
          'Chỉ bị phạt hành chính về gây rối trật tự công cộng.',
          'Chỉ bị kiểm điểm trước lớp.',
        ],
        correctIndex: 1,
        explanation:
          'Điều 258 Bộ luật Hình sự 2015 (sửa đổi, bổ sung 2017) quy định nghiêm khắc về Tội lôi kéo người khác sử dụng trái phép chất ma túy, với mức phạt tăng nặng đặc biệt nếu phạm tội đối với người từ đủ 13 tuổi đến dưới 18 tuổi hoặc người dưới 13 tuổi.',
        reference: 'Điều 258 Bộ luật Hình sự',
      },
      {
        id: 'q3-5',
        question: 'Hành vi tổ chức cho bạn bè cùng sử dụng trái phép chất ma túy tại phòng trọ hoặc quán karaoke bị xử lý theo Điều nào của Bộ luật Hình sự?',
        options: [
          'Điều 255 – Tội tổ chức sử dụng trái phép chất ma túy (khung hình phạt từ 02 năm tù đến tù chung thân).',
          'Chỉ bị xử phạt vi phạm hành chính 500.000 đồng.',
          'Không bị xử lý nếu tất cả đều góp tiền mua chung.',
          'Chỉ chủ quán karaoke mới bị xử lý.',
        ],
        correctIndex: 0,
        explanation:
          'Tổ chức sử dụng trái phép chất ma túy là tội phạm đặc biệt nghiêm trọng theo Điều 255 Bộ luật Hình sự. Việc chuẩn bị địa điểm, dụng cụ, cung cấp ma túy để nhiều người cùng sử dụng đều cấu thành tội phạm.',
        reference: 'Điều 255 Bộ luật Hình sự',
      },
      {
        id: 'q3-6',
        question: 'Nghị định số 90/2024/NĐ-CP của Chính phủ (ngày 17/07/2024) có nội dung trọng tâm là gì?',
        options: [
          'Quy định mức thu học phí trường công lập.',
          'Sửa đổi, bổ sung Danh mục chất ma túy và tiền chất ban hành kèm theo Nghị định 57/2022/NĐ-CP (thêm 15 chất ma túy mới nổi).',
          'Quy định về xử phạt vi phạm giao thông đường bộ.',
          'Quy định về bảo hiểm y tế học sinh.',
        ],
        correctIndex: 1,
        explanation:
          'Nghị định 90/2024/NĐ-CP cập nhật, bổ sung 15 chất ma túy tổng hợp và chất hướng thần thế hệ mới vào Danh mục II và III của Nghị định 57/2022/NĐ-CP nhằm kịp thời ngăn chặn ma túy mới.',
        reference: 'Nghị định 90/2024/NĐ-CP',
      },
      {
        id: 'q3-7',
        question: 'Quyết định số 140/QĐ-TTg ngày 02/02/2024 của Thủ tướng Chính phủ ban hành chương trình nào sau đây?',
        options: [
          'Chương trình phòng, chống ma túy trong thanh, thiếu niên đến năm 2030.',
          'Chương trình xây dựng đường cao tốc Bắc – Nam.',
          'Chương trình chuyển đổi số nông nghiệp.',
          'Chương trình phát triển du lịch sinh thái.',
        ],
        correctIndex: 0,
        explanation:
          'Quyết định 140/QĐ-TTg ban hành Chương trình phòng, chống ma túy trong thanh, thiếu niên đến năm 2030, hướng tới ngăn chặn, đẩy lùi ma túy khỏi học đường và đời sống giới trẻ.',
        reference: 'Quyết định 140/QĐ-TTg',
      },
      {
        id: 'q3-8',
        question: 'Theo pháp luật phòng, chống ma túy, cá nhân và gia đình có trách nhiệm gì khi phát hiện người thân sử dụng trái phép chất ma túy?',
        options: [
          'Che giấu tuyệt đối không cho cơ quan y tế và chính quyền biết.',
          'Phối hợp với cơ quan chức năng, cơ sở y tế để quản lý, giáo dục, hỗ trợ cai nghiện tự nguyện và phòng ngừa tái nghiện.',
          'Đuổi người thân ra khỏi nhà để tự xoay xở.',
          'Tự mua thuốc không rõ nguồn gốc trên mạng để tự cai.',
        ],
        correctIndex: 1,
        explanation:
          'Pháp luật quy định rõ trách nhiệm của gia đình trong việc tuyên truyền, quản lý thành viên, khai báo trung thực và phối hợp với cơ quan có thẩm quyền, cơ sở y tế để hỗ trợ cai nghiện đúng quy trình khoa học.',
        reference: 'Luật Phòng, chống ma túy & Nghị định 116/2021/NĐ-CP',
      },
      {
        id: 'q3-9',
        question: 'Theo Nghị định 116/2021/NĐ-CP, quy trình cai nghiện ma túy đầy đủ gồm bao nhiêu giai đoạn?',
        options: [
          '2 giai đoạn: Cắt cơn và về nhà.',
          '5 giai đoạn: Tiếp nhận phân loại; Điều trị cắt cơn giải độc; Giáo dục tư vấn phục hồi hành vi; Lao động trị liệu học nghề; Chuẩn bị tái hòa nhập cộng đồng.',
          '1 giai đoạn duy nhất là uống thuốc giảm đau.',
          'Chỉ gồm lao động công ích.',
        ],
        correctIndex: 1,
        explanation:
          'Cai nghiện hiệu quả đòi hỏi quy trình toàn diện 5 giai đoạn theo Nghị định 116/2021/NĐ-CP, kết hợp y tế, phục hồi tâm lý, đào tạo nghề và hỗ trợ tái hòa nhập cộng đồng bền vững.',
        reference: 'Nghị định 116/2021/NĐ-CP',
      },
      {
        id: 'q3-10',
        question: 'Thái độ đúng đắn của cộng đồng đối với người đã hoàn thành cai nghiện ma túy và đang tái hòa nhập xã hội là gì?',
        options: [
          'Kỳ thị, xa lánh và không bao giờ tạo cơ hội việc làm.',
          'Không kỳ thị, tôn trọng, động viên, tạo điều kiện học nghề, việc làm và giúp họ hòa nhập cộng đồng bền vững.',
          'Bàn tán, công khai quá khứ của họ trên mạng xã hội.',
          'Phó mặc hoàn toàn cho họ tự đối mặt với cám dỗ cũ.',
        ],
        correctIndex: 1,
        explanation:
          'Luật Phòng, chống ma túy nghiêm cấm hành vi kỳ thị người sử dụng trái phép chất ma túy, người cai nghiện và người sau cai. Sự đồng hành, bao dung của cộng đồng là yếu tố quyết định giúp phòng chống tái nghiện.',
        reference: 'Luật Phòng, chống ma túy',
      },
    ],
  },
];
