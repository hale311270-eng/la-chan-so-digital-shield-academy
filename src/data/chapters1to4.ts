import type { Chapter } from './types';

export const CHAPTERS_1_TO_4: Chapter[] = [
  {
    id: 'ch1',
    number: 1,
    slug: 'tong-quan-an-toan-thong-tin',
    title: 'Tổng quan về An toàn thông tin',
    shortTitle: 'Kiến thức nền tảng',
    level: 'Nhập môn',
    estimatedHours: '45 phút',
    description:
      'Xây dựng nền tảng tư duy đúng đắn về an toàn thông tin, vai trò trong học tập đại học, mô hình CIA và các mối đe dọa phổ biến nhất trên không gian mạng.',
    objectives: [
      'Hiểu đúng khái niệm an toàn thông tin và phân biệt với an ninh mạng.',
      'Giải thích được ba trụ cột CIA: Bí mật, Toàn vẹn và Sẵn sàng.',
      'Nhận diện các rủi ro thường gặp đối với sinh viên đại học.',
    ],
    cover: {
      kind: 'image',
      src: '/src/assets/images/ch1_cyber_foundations_1797485689034.jpg',
      alt: 'Nữ sinh viên đại học ghi chép kiến thức an toàn thông tin bên máy tính xách tay trong thư viện hiện đại',
      focus: 'top',
    },
    quizId: 'quiz-ch1',
    lessons: [
      {
        id: 'l1-1',
        chapterId: 'ch1',
        order: 1,
        title: 'Khái niệm an toàn thông tin',
        durationMin: 10,
        summary:
          'Làm rõ an toàn thông tin là gì, phạm vi bảo vệ dữ liệu số lẫn vật lý và mối liên hệ với đời sống học tập hằng ngày.',
        diagram: 'cia-triad',
        sections: [
          {
            heading: 'An toàn thông tin là gì?',
            body: 'An toàn thông tin (Information Security – InfoSec) là tập hợp các nguyên tắc, thói quen, công cụ và quy trình nhằm bảo vệ thông tin khỏi việc truy cập trái phép, sử dụng sai mục đích, chỉnh sửa, tiết lộ hoặc phá hủy. Thông tin ở đây không chỉ nằm trong máy tính mà còn bao gồm hồ sơ giấy, ảnh chụp thẻ sinh viên, bảng điểm, tin nhắn và dữ liệu lưu trên đám mây.',
          },
          {
            heading: 'Phân biệt an toàn thông tin và an ninh mạng',
            body: 'Hai khái niệm thường được dùng thay thế nhau nhưng có phạm vi khác biệt rõ rệt:',
            bullets: [
              'An toàn thông tin bao trùm mọi dạng thông tin (số và vật lý) ở mọi trạng thái: đang lưu trữ, đang xử lý và đang truyền tải.',
              'An ninh mạng (Cybersecurity) là một nhánh quan trọng tập trung bảo vệ hệ thống máy tính, mạng Internet và dữ liệu số trước các cuộc tấn công mạng.',
            ],
          },
          {
            heading: 'Ba yếu tố tạo nên một hệ thống an toàn',
            body: 'Bảo mật không chỉ là cài phần mềm diệt virus. Trong thực tế, an toàn thông tin là sự cân bằng giữa Con người (nhận thức, thói quen), Quy trình (cách xác minh, sao lưu, xử lý sự cố) và Công nghệ (mật khẩu mạnh, mã hóa, tường lửa).',
          },
        ],
        realWorldExample: {
          title: 'Bức ảnh thẻ sinh viên và bài tập nhóm',
          scenario:
            'Minh chụp ảnh thẻ sinh viên kèm CCCD để đăng ký tài khoản ngân hàng, sau đó vô tình gửi nhầm vào một nhóm chat công khai của câu lạc bộ.',
          lessonLearned:
            'Dù không hề có hacker tấn công kỹ thuật, thông tin cá nhân vẫn bị lộ do sơ suất trong thói quen sử dụng. Con người luôn là mắt xích đầu tiên của an toàn thông tin.',
        },
        keyTakeaways: [
          'An toàn thông tin bảo vệ cả dữ liệu số lẫn tài liệu vật lý.',
          'An ninh mạng là một phần của an toàn thông tin.',
          'Hiệu quả bảo mật phụ thuộc vào Con người + Quy trình + Công nghệ.',
        ],
        quickCheck: {
          question: 'Phát biểu nào sau đây mô tả đúng nhất về an toàn thông tin?',
          options: [
            'Chỉ là việc cài đặt phần mềm diệt virus trên máy tính cá nhân.',
            'Bảo vệ mọi dạng thông tin khỏi truy cập, sửa đổi, tiết lộ hoặc phá hủy trái phép.',
            'Chỉ áp dụng cho lập trình viên và chuyên gia quản trị hệ thống.',
            'Chỉ bảo vệ dữ liệu khi đang gửi qua mạng Wi-Fi công cộng.',
          ],
          correctIndex: 1,
          explanation:
            'An toàn thông tin bao quát việc bảo vệ thông tin ở mọi dạng (số và vật lý) và mọi trạng thái khỏi các hành vi trái phép.',
        },
      },
      {
        id: 'l1-2',
        chapterId: 'ch1',
        order: 2,
        title: 'Vai trò và tầm quan trọng',
        durationMin: 10,
        summary:
          'Tại sao sinh viên mọi ngành học — không riêng CNTT — đều cần trang bị kỹ năng tự bảo vệ trên không gian số.',
        diagram: 'threat-landscape',
        sections: [
          {
            heading: 'Vì sao sinh viên là nhóm dễ bị nhắm tới?',
            body: 'Sinh viên thường xuyên sử dụng Internet cho học trực tuyến, tìm việc làm thêm, săn học bổng, mua sắm và kết nối mạng xã hội. Tuy nhiên, nhiều bạn vẫn có tâm lý chủ quan cho rằng "mình không có gì quan trọng để kẻ xấu lấy". Thực tế, danh tính số, tài khoản email trường học, tài khoản mạng xã hội và ví điện tử đều mang giá trị khai thác cao.',
          },
          {
            heading: 'Tác động khi xảy ra sự cố',
            body: 'Một sự cố bảo mật nhỏ có thể kéo theo nhiều hệ lụy dây chuyền:',
            bullets: [
              'Tài chính: mất tiền trong tài khoản, bị lừa chuyển khoản qua kịch bản mượn tiền hoặc việc nhẹ lương cao.',
              'Học tập: mất toàn bộ khóa luận do mã độc tống tiền hoặc ổ cứng hỏng không sao lưu.',
              'Uy tín cá nhân: kẻ gian chiếm tài khoản để nhắn tin lừa đảo bạn bè, người thân, giảng viên.',
              'Pháp lý: bị lợi dụng thông tin cá nhân đăng ký dịch vụ vay nóng hoặc tài khoản ảo.',
            ],
          },
          {
            heading: 'Năng lực thiết yếu cho nghề nghiệp tương lai',
            body: 'Bất kể bạn làm trong lĩnh vực kinh tế, y tế, truyền thông, luật hay kỹ thuật, doanh nghiệp đều yêu cầu nhân sự biết bảo mật dữ liệu khách hàng và tuân thủ quy định nội bộ. Rèn luyện thói quen an toàn số ngay từ giảng đường là lợi thế dài hạn.',
          },
        ],
        realWorldExample: {
          title: 'Tài khoản mạng xã hội bị chiếm quyền trước kỳ thi',
          scenario:
            'Lan đăng nhập Facebook qua một đường link "bình chọn ảnh dự thi". Ngay tối đó, tài khoản của Lan nhắn tin mượn tiền hơn 20 người bạn thân.',
          lessonLearned:
            'Dù Lan không bị mất tiền trực tiếp, sự cố gây ảnh hưởng lớn đến uy tín, tâm lý ôn thi và tài chính của những người xung quanh.',
        },
        keyTakeaways: [
          'Danh tính số, email học tập và mối quan hệ bạn bè đều là tài sản có giá trị.',
          'Sự cố bảo mật ảnh hưởng cả tài chính, học tập lẫn uy tín cá nhân.',
          'Kỹ năng an toàn thông tin là năng lực số nền tảng cho mọi ngành nghề.',
        ],
        quickCheck: {
          question: 'Quan niệm "sinh viên không có nhiều tiền nên không cần quan tâm bảo mật" sai ở điểm nào?',
          options: [
            'Kẻ gian chỉ nhắm vào sinh viên ngành CNTT.',
            'Danh tính cá nhân, tài liệu học tập và tài khoản mạng xã hội đều có thể bị khai thác để trục lợi.',
            'Sinh viên bắt buộc phải tự viết tường lửa để học đại học.',
            'Trường đại học chịu trách nhiệm cho mọi tài khoản mạng xã hội của sinh viên.',
          ],
          correctIndex: 1,
          explanation:
            'Kẻ tấn công có thể lợi dụng tài khoản để lừa đảo bạn bè, đánh cắp danh tính hoặc tống tiền dữ liệu học tập.',
        },
      },
      {
        id: 'l1-3',
        chapterId: 'ch1',
        order: 3,
        title: 'Ba nguyên tắc CIA: Confidentiality, Integrity, Availability',
        durationMin: 12,
        summary:
          'Tìm hiểu bộ ba nguyên tắc cốt lõi làm chuẩn mực đánh giá mọi giải pháp và sự cố an toàn thông tin.',
        diagram: 'cia-triad',
        sections: [
          {
            heading: '1. Tính bí mật (Confidentiality)',
            body: 'Đảm bảo thông tin chỉ được truy cập bởi những cá nhân hoặc hệ thống được cấp phép. Ví dụ: mật khẩu, mã hóa dữ liệu, quyền riêng tư trên Google Drive giúp chỉ nhóm bạn mới xem được bài thuyết trình nội bộ.',
          },
          {
            heading: '2. Tính toàn vẹn (Integrity)',
            body: 'Đảm bảo thông tin chính xác, đầy đủ và không bị sửa đổi trái phép trong quá trình lưu trữ hay truyền đi. Ví dụ: điểm thi trên cổng đào tạo không bị ai tự ý chỉnh sửa; tệp cài đặt phần mềm khớp mã kiểm tra gốc.',
          },
          {
            heading: '3. Tính sẵn sàng (Availability)',
            body: 'Đảm bảo hệ thống và dữ liệu luôn truy cập được khi người dùng hợp lệ cần. Ví dụ: cổng đăng ký tín chỉ hoạt động ổn định trong giờ mở lớp; bản sao lưu khóa luận có thể mở lại ngay khi máy tính gặp sự cố.',
          },
        ],
        realWorldExample: {
          title: 'Cổng điểm đại học dưới góc nhìn CIA',
          scenario:
            'Hãy xét hệ thống xem điểm trực tuyến: (C) chỉ bạn và giảng viên xem được điểm chi tiết của bạn; (I) điểm 8.5 không thể bị sửa thành 4.0 hay 10.0 trái phép; (A) bạn mở xem được bảng điểm khi cần nộp hồ sơ học bổng.',
          lessonLearned:
            'Mọi sự cố bảo mật đều vi phạm ít nhất một trong ba trụ cột C, I hoặc A. Nắm vững mô hình này giúp bạn phân tích rủi ro nhanh chóng.',
        },
        keyTakeaways: [
          'C (Bí mật): Đúng người mới được xem.',
          'I (Toàn vẹn): Dữ liệu đúng nguyên bản, không bị sửa đổi trái phép.',
          'A (Sẵn sàng): Hệ thống và dữ liệu truy cập được đúng lúc cần.',
        ],
        quickCheck: {
          question: 'Một cuộc tấn công làm sập trang web đăng ký tín chỉ khiến sinh viên không thể truy cập đã vi phạm trực tiếp nguyên tắc nào?',
          options: [
            'Tính bí mật (Confidentiality)',
            'Tính toàn vẹn (Integrity)',
            'Tính sẵn sàng (Availability)',
            'Tính ẩn danh (Anonymity)',
          ],
          correctIndex: 2,
          explanation:
            'Khi người dùng hợp lệ không thể truy cập dịch vụ hoặc dữ liệu đúng lúc cần, tính sẵn sàng (Availability) bị vi phạm.',
        },
      },
      {
        id: 'l1-4',
        chapterId: 'ch1',
        order: 4,
        title: 'Các nguy cơ phổ biến trên không gian mạng',
        durationMin: 13,
        summary:
          'Điểm mặt 5 nhóm nguy cơ hàng đầu sinh viên thường đối mặt và cách thức chúng tiếp cận nạn nhân.',
        diagram: 'threat-landscape',
        sections: [
          {
            heading: 'Kỹ nghệ xã hội (Social Engineering) & Lừa đảo (Phishing)',
            body: 'Thay vì phá khóa kỹ thuật phức tạp, kẻ xấu thao túng tâm lý (sợ hãi, gấp gáp, ham lợi, tò mò) để khiến người dùng tự cung cấp mật khẩu, mã OTP hoặc chuyển tiền.',
          },
          {
            heading: 'Mã độc (Malware) và phần mềm bẻ khóa',
            body: 'Virus, trojan, spyware và ransomware thường ẩn nấp trong các bộ cài phần mềm "crack", tệp đính kèm email lạ hoặc tiện ích trình duyệt không rõ nguồn gốc.',
          },
          {
            heading: 'Chiếm đoạt tài khoản & Rò rỉ dữ liệu',
            body: 'Việc dùng chung một mật khẩu cho nhiều dịch vụ khiến kẻ xấu dễ dàng thử đăng nhập hàng loạt (credential stuffing) mỗi khi một trang web bất kỳ bị rò rỉ cơ sở dữ liệu.',
          },
          {
            heading: 'Mất an toàn mạng & Giả mạo bằng AI',
            body: 'Sử dụng Wi-Fi công cộng không bảo vệ để giao dịch nhạy cảm, hoặc đối mặt với các cuộc gọi video/giọng nói giả mạo (Deepfake) là những mối nguy đang ngày càng phổ biến.',
          },
        ],
        realWorldExample: {
          title: 'Phần mềm đồ họa miễn phí từ trang không chính thống',
          scenario:
            'Hùng tải bản cài đặt chỉnh sửa ảnh "miễn phí vĩnh viễn" từ một đường link trong phần mô tả video. Sau khi tắt tường lửa để cài, máy tính chạy chậm và nhiều tài khoản mạng xã hội bị đăng nhập lạ.',
          lessonLearned:
            'Phần mềm bẻ khóa là con đường phổ biến nhất phát tán mã độc đánh cắp cookie và mật khẩu trình duyệt.',
        },
        keyTakeaways: [
          'Kỹ nghệ xã hội đánh vào cảm xúc gấp gáp, sợ hãi hoặc tò mò.',
          'Tránh tải phần mềm bẻ khóa và không tắt công cụ bảo mật theo hướng dẫn lạ.',
          'Dùng lại mật khẩu tạo hiệu ứng domino khi một dịch vụ bị lộ dữ liệu.',
        ],
        quickCheck: {
          question: 'Tấn công "kỹ nghệ xã hội" (Social Engineering) chủ yếu khai thác điểm yếu nào?',
          options: [
            'Lỗi phần cứng của bộ vi xử lý',
            'Tâm lý và sự cả tin của con người',
            'Tốc độ đường truyền cáp quang',
            'Dung lượng bộ nhớ RAM thấp',
          ],
          correctIndex: 1,
          explanation:
            'Kỹ nghệ xã hội lợi dụng cảm xúc và thói quen của con người (vội vàng, sợ hãi, tin tưởng) để qua mặt hàng rào bảo mật.',
        },
      },
    ],
  },
  {
    id: 'ch2',
    number: 2,
    slug: 'bao-mat-tai-khoan',
    title: 'Bảo mật tài khoản và mật khẩu',
    shortTitle: 'Tài khoản & mật khẩu',
    level: 'Cơ bản',
    estimatedHours: '45 phút',
    description:
      'Làm chủ cách tạo cụm mật khẩu mạnh dễ nhớ, thiết lập xác thực đa yếu tố (MFA), sử dụng trình quản lý mật khẩu và bảo vệ các tài khoản trọng yếu.',
    objectives: [
      'Xây dựng được mật khẩu/cụm mật khẩu dài, độc nhất và chống đoán hiệu quả.',
      'Hiểu cơ chế và lựa chọn đúng phương thức xác thực đa yếu tố (MFA).',
      'Biết cách dùng trình quản lý mật khẩu và kiểm tra nguy cơ rò rỉ tài khoản.',
    ],
    cover: {
      kind: 'image',
      src: '/src/assets/images/course_account_security_1797398458034.jpg',
      alt: 'Ổ khóa kim loại xanh navy, khóa bảo mật USB và điện thoại xác thực',
      focus: 'center',
    },
    quizId: 'quiz-ch2',
    lessons: [
      {
        id: 'l2-1',
        chapterId: 'ch2',
        order: 1,
        title: 'Mật khẩu mạnh và cụm mật khẩu (Passphrase)',
        durationMin: 12,
        summary:
          'Vì sao độ dài quan trọng hơn ký tự rối rắm và cách tạo cụm mật khẩu vừa dễ nhớ vừa cực khó bẻ khóa.',
        diagram: 'password-layers',
        sections: [
          {
            heading: 'Độ dài là yếu tố quyết định',
            body: 'Một mật khẩu 8 ký tự có chữ hoa, số và ký hiệu vẫn có thể bị máy tính hiện đại dò ra nhanh hơn nhiều so với một cụm mật khẩu dài 16–20 ký tự. Theo khuyến nghị hiện đại (như NIST), hãy ưu tiên tối thiểu 12–16 ký tự và kết hợp nhiều loại ký tự tự nhiên.',
          },
          {
            heading: 'Phương pháp cụm mật khẩu (Passphrase)',
            body: 'Thay vì cố nhớ chuỗi khó hiểu như "P@55w0rd!", hãy ghép 3–4 từ ngẫu nhiên không liên quan đến thông tin cá nhân của bạn, phân tách bằng dấu gạch nối hoặc số:',
            bullets: [
              'Ví dụ minh họa (không dùng làm mật khẩu thật): TraSua-MayTinh-49-NangSom!',
              'Tuyệt đối tránh: ngày sinh, số điện thoại, tên lớp, mã số sinh viên, "12345678", "qwerty", "iloveyou".',
            ],
          },
          {
            heading: 'Nguyên tắc vàng: Một tài khoản – Một mật khẩu',
            body: 'Nếu bạn dùng cùng mật khẩu cho email chính, ngân hàng và một diễn đàn game nhỏ, khi diễn đàn bị rò rỉ, kẻ xấu sẽ thử ngay cặp email/mật khẩu đó ở mọi dịch vụ khác.',
          },
        ],
        realWorldExample: {
          title: 'Hiệu ứng domino từ một tài khoản diễn đàn cũ',
          scenario:
            'Nam dùng chung một mật khẩu cho trang tải tài liệu miễn phí và tài khoản Gmail chính. Hai năm sau, trang tài liệu bị lộ dữ liệu và Gmail của Nam nhận cảnh báo đăng nhập từ thiết bị lạ.',
          lessonLearned:
            'Mỗi dịch vụ quan trọng — đặc biệt là email gốc, ngân hàng và mạng xã hội — phải có mật khẩu hoàn toàn riêng biệt.',
        },
        keyTakeaways: [
          'Ưu tiên độ dài từ 12–16 ký tự trở lên; kết hợp chữ hoa, thường, số, ký tự đặc biệt.',
          'Dùng cụm mật khẩu ngẫu nhiên (Passphrase) giúp dễ nhớ và an toàn hơn.',
          'Không dùng thông tin cá nhân công khai và không tái sử dụng mật khẩu.',
        ],
        quickCheck: {
          question: 'Trong các mật khẩu mẫu dưới đây, lựa chọn nào an toàn nhất về mặt cấu trúc?',
          options: [
            'NguyenVanA2005',
            'Abc@1234',
            'DenBan-CuaSo-73-MuaThu!',
            'matkhaucuatoi',
          ],
          correctIndex: 2,
          explanation:
            'Cụm mật khẩu dài 23 ký tự, kết hợp chữ hoa/thường, số, ký hiệu và không chứa thông tin cá nhân hay chuỗi phổ biến.',
        },
      },
      {
        id: 'l2-2',
        chapterId: 'ch2',
        order: 2,
        title: 'Xác thực đa yếu tố (MFA / 2FA)',
        durationMin: 12,
        summary:
          'Thêm lớp khóa thứ hai để ngay cả khi mật khẩu bị lộ, kẻ xấu vẫn không thể mở cửa tài khoản.',
        diagram: 'mfa-flow',
        sections: [
          {
            heading: 'MFA hoạt động như thế nào?',
            body: 'Xác thực đa yếu tố yêu cầu bạn chứng minh danh tính bằng ít nhất hai trong ba nhóm yếu tố độc lập:',
            bullets: [
              'Thứ bạn BIẾT: mật khẩu, mã PIN.',
              'Thứ bạn CÓ: điện thoại cài ứng dụng xác thực (Authenticator), khóa bảo mật vật lý (Security Key), SIM.',
              'Thứ thuộc về CHÍNH BẠN: vân tay, khuôn mặt (sinh trắc học).',
            ],
          },
          {
            heading: 'So sánh mức độ an toàn các hình thức MFA',
            body: 'Không phải mọi phương thức MFA đều mạnh như nhau: ứng dụng tạo mã (Google Authenticator, Microsoft Authenticator, Authy) an toàn hơn mã SMS vì tránh rủi ro đánh cắp SIM; khóa bảo mật phần cứng / Passkey là mức bảo vệ cao nhất và chống được cả web giả mạo.',
          },
          {
            heading: 'Lưu trữ mã dự phòng (Backup Codes)',
            body: 'Khi bật 2FA, hệ thống thường cung cấp 8–10 mã khôi phục dùng một lần. Hãy ghi lại và cất ở nơi an toàn (sổ tay cá nhân hoặc két bảo mật) phòng trường hợp mất điện thoại.',
          },
        ],
        realWorldExample: {
          title: 'Thông báo xác nhận đăng nhập lúc nửa đêm',
          scenario:
            'Lúc 1 giờ sáng, điện thoại của Thảo hiện yêu cầu nhập mã 6 số để đăng nhập email dù Thảo không hề thao tác.',
          lessonLearned:
            'MFA đã chặn đứng lần xâm nhập trái phép. Thảo lập tức từ chối yêu cầu, đổi mật khẩu mới và kiểm tra lại các phiên đăng nhập.',
        },
        keyTakeaways: [
          'MFA kết hợp ít nhất hai yếu tố: Biết – Có – Sinh trắc học.',
          'Ưu tiên ứng dụng Authenticator hoặc Passkey hơn SMS khi có thể.',
          'Không bao giờ đọc hoặc gửi mã OTP cho bất kỳ ai.',
        ],
        quickCheck: {
          question: 'Cặp nào sau đây thực sự là xác thực hai yếu tố (2FA)?',
          options: [
            'Mật khẩu đăng nhập + câu hỏi bảo mật tên trường cấp 1',
            'Mật khẩu đăng nhập + mã 6 số từ ứng dụng Authenticator trên điện thoại',
            'Hai mật khẩu khác nhau do bạn tự đặt',
            'Tên đăng nhập email + mã số sinh viên',
          ],
          correctIndex: 1,
          explanation:
            'Mật khẩu là "thứ bạn biết", còn ứng dụng Authenticator trên điện thoại là "thứ bạn có" — hai nhóm yếu tố độc lập.',
        },
      },
      {
        id: 'l2-3',
        chapterId: 'ch2',
        order: 3,
        title: 'Quản lý mật khẩu thông minh',
        durationMin: 10,
        summary:
          'Cách ghi nhớ hàng chục mật khẩu dài, duy nhất mà không cần lưu trong ghi chú hay nhắn vào "Cloud của tôi".',
        diagram: 'password-layers',
        sections: [
          {
            heading: 'Tại sao không nên ghi mật khẩu vào file text hay tin nhắn?',
            body: 'Lưu mật khẩu trong file Word/Notepad, ảnh chụp màn hình hoặc tin nhắn tự gửi khiến toàn bộ mật khẩu bị phơi bày nếu máy tính hoặc ứng dụng chat bị truy cập trái phép.',
          },
          {
            heading: 'Trình quản lý mật khẩu (Password Manager) làm gì?',
            body: 'Trình quản lý mật khẩu (như Bitwarden, 1Password, hoặc trình quản lý tích hợp có mã hóa của hệ điều hành) hoạt động như một két sắt mã hóa. Bạn chỉ cần nhớ duy nhất một mật khẩu chính (Master Password) thật mạnh.',
            bullets: [
              'Tự động tạo mật khẩu ngẫu nhiên 16–24 ký tự cho từng trang web.',
              'Chỉ tự động điền khi tên miền khớp chính xác — giúp gián tiếp phát hiện website giả mạo!',
              'Đồng bộ an toàn giữa máy tính và điện thoại.',
            ],
          },
        ],
        realWorldExample: {
          title: 'Khi trình quản lý mật khẩu từ chối tự điền',
          scenario:
            'Khoa mở một liên kết trông giống hệt cổng ngân hàng, nhưng trình quản lý mật khẩu không hiện nút tự điền như mọi ngày.',
          lessonLearned:
            'Kiểm tra kỹ thanh địa chỉ, Khoa phát hiện tên miền bị thêm một ký tự thừa. Tính năng khớp tên miền đã giúp Khoa tránh bẫy phishing.',
        },
        keyTakeaways: [
          'Không lưu mật khẩu dạng văn bản thuần trong ghi chú hoặc tin nhắn.',
          'Dùng trình quản lý mật khẩu uy tín kèm mật khẩu chính cực mạnh và bật 2FA.',
          'Trình quản lý mật khẩu giúp bạn phát hiện trang web sai tên miền.',
        ],
        quickCheck: {
          question: 'Lợi ích phụ nào của trình quản lý mật khẩu giúp phòng chống website giả mạo?',
          options: [
            'Tự động chặn mọi quảng cáo trên Internet',
            'Không tự động điền mật khẩu nếu tên miền trang web không khớp với bản ghi gốc',
            'Tự động đổi màu nền trình duyệt sang đỏ',
            'Cho phép đăng nhập không cần kết nối mạng',
          ],
          correctIndex: 1,
          explanation:
            'Trình quản lý mật khẩu đối chiếu chính xác tên miền (domain); nếu thấy trang giả có tên miền khác, nó sẽ không tự điền.',
        },
      },
      {
        id: 'l2-4',
        chapterId: 'ch2',
        order: 4,
        title: 'Bảo vệ tài khoản cá nhân toàn diện',
        durationMin: 11,
        summary:
          'Xây dựng thói quen kiểm tra phiên đăng nhập, phân quyền ứng dụng bên thứ ba và bảo vệ email khôi phục.',
        diagram: 'mfa-flow',
        sections: [
          {
            heading: 'Email chính là "chìa khóa vạn năng"',
            body: 'Hầu hết các dịch vụ đều gửi liên kết "Quên mật khẩu" về email. Vì vậy, hãy ưu tiên bảo vệ email chính ở mức cao nhất: mật khẩu riêng biệt mạnh nhất, bật MFA bằng ứng dụng hoặc Passkey, và cập nhật số điện thoại/email khôi phục chính xác.',
          },
          {
            heading: 'Kiểm tra thiết bị và ứng dụng liên kết định kỳ',
            body: 'Mỗi vài tháng, hãy dành 5 phút rà soát mục Bảo mật của Google, Facebook, Microsoft:',
            bullets: [
              'Đăng xuất khỏi các thiết bị cũ hoặc máy tính phòng thực hành/quán in.',
              'Gỡ bỏ quyền truy cập của các ứng dụng/trò chơi bên thứ ba không còn dùng.',
              'Luôn dùng chế độ ẩn danh và nhấn Đăng xuất khi mượn máy người khác.',
            ],
          },
        ],
        realWorldExample: {
          title: 'Quên đăng xuất trên máy tính tiệm photocopy',
          scenario:
            'Sau khi in báo cáo, Trang đóng thẳng tab trình duyệt mà quên đăng xuất khỏi Gmail. Người đến sau vẫn mở được toàn bộ thư và Drive của Trang.',
          lessonLearned:
            'Luôn dùng cửa sổ ẩn danh khi đăng nhập trên máy công cộng và đăng xuất dứt khoát trước khi rời đi.',
        },
        keyTakeaways: [
          'Bảo vệ email gốc ở mức cao nhất vì đây là kênh khôi phục mọi tài khoản khác.',
          'Định kỳ rà soát thiết bị đã đăng nhập và thu hồi ứng dụng lạ.',
          'Không lưu mật khẩu trên máy tính công cộng; luôn đăng xuất sau khi dùng.',
        ],
        quickCheck: {
          question: 'Khi buộc phải đăng nhập tài khoản để in tài liệu trên máy tính công cộng, bạn nên làm gì?',
          options: [
            'Chọn "Ghi nhớ mật khẩu" để lần sau in nhanh hơn',
            'Chỉ cần tắt tab trình duyệt sau khi in xong',
            'Dùng cửa sổ ẩn danh, không lưu mật khẩu, xóa file đã tải và đăng xuất hoàn toàn',
            'Gửi mật khẩu cho nhân viên quán nhờ đăng nhập giúp',
          ],
          correctIndex: 2,
          explanation:
            'Cửa sổ ẩn danh hạn chế lưu cookie/lịch sử, kết hợp đăng xuất và xóa tệp đã tải giúp bảo vệ dữ liệu trên máy dùng chung.',
        },
      },
    ],
  },
  {
    id: 'ch3',
    number: 3,
    slug: 'bao-ve-du-lieu-ca-nhan',
    title: 'Bảo vệ dữ liệu cá nhân',
    shortTitle: 'Dữ liệu cá nhân',
    level: 'Cơ bản',
    estimatedHours: '40 phút',
    description:
      'Hiểu rõ dữ liệu cá nhân cơ bản và nhạy cảm, quyền riêng tư số, cơ chế thu thập – chia sẻ dữ liệu và cách giảm thiểu nguy cơ rò rỉ thông tin.',
    objectives: [
      'Phân loại được dữ liệu cá nhân cơ bản và dữ liệu cá nhân nhạy cảm.',
      'Hiểu cách website, ứng dụng và biểu mẫu thu thập dữ liệu của bạn.',
      'Áp dụng nguyên tắc tối thiểu hóa dữ liệu khi đăng ký dịch vụ trực tuyến.',
    ],
    cover: {
      kind: 'image',
      src: '/src/assets/images/ch3_personal_data_1797485690015.jpg',
      alt: 'Sinh viên làm việc tập trung với laptop và tập hồ sơ cá nhân trong không gian học tập sáng sủa',
      focus: 'top',
    },
    quizId: 'quiz-ch3',
    lessons: [
      {
        id: 'l3-1',
        chapterId: 'ch3',
        order: 1,
        title: 'Dữ liệu cá nhân là gì?',
        durationMin: 10,
        summary: 'Nhận diện các loại thông tin gắn với danh tính của bạn và phân biệt mức độ nhạy cảm.',
        diagram: 'data-lifecycle',
        sections: [
          {
            heading: 'Định nghĩa dễ hiểu',
            body: 'Dữ liệu cá nhân là mọi thông tin gắn liền với một con người cụ thể hoặc giúp xác định một con người cụ thể — dù là một mẩu thông tin riêng lẻ hay khi ghép nhiều mẩu lại với nhau.',
          },
          {
            heading: 'Hai nhóm chính (theo khung pháp lý tại Việt Nam)',
            body: 'Phân loại đúng giúp bạn biết thông tin nào cần khóa chặt tuyệt đối:',
            bullets: [
              'Dữ liệu cá nhân cơ bản: họ tên, ngày sinh, giới tính, số điện thoại, số CCCD, địa chỉ, ảnh chân dung, tài khoản số.',
              'Dữ liệu cá nhân nhạy cảm: thông tin sức khỏe, tình trạng tài chính/ngân hàng, dữ liệu sinh trắc học (vân tay, khuôn mặt), dữ liệu vị trí chi tiết, quan điểm chính trị/tôn giáo.',
            ],
          },
        ],
        realWorldExample: {
          title: 'Bức ảnh vé máy bay và thẻ căn cước',
          scenario:
            'Trước chuyến thực tập, Huy đăng ảnh chụp thẻ lên máy bay còn nguyên mã vạch và họ tên đầy đủ lên mạng xã hội.',
          lessonLearned:
            'Mã vạch trên thẻ lên máy bay chứa mã đặt chỗ và thông tin hành khách, có thể bị quét để tra cứu hoặc thay đổi lịch trình.',
        },
        keyTakeaways: [
          'Dữ liệu cá nhân là bất kỳ thông tin nào giúp nhận diện bạn.',
          'Dữ liệu nhạy cảm (tài chính, sức khỏe, sinh trắc học, vị trí) cần mức bảo vệ cao nhất.',
          'Tránh đăng công khai giấy tờ tùy thân, mã vạch vé, thẻ ngân hàng.',
        ],
        quickCheck: {
          question: 'Thông tin nào sau đây thuộc nhóm dữ liệu cá nhân nhạy cảm?',
          options: [
            'Tên trường đại học bạn đang theo học',
            'Món ăn yêu thích trong phần giới thiệu cá nhân',
            'Dữ liệu sinh trắc học (vân tay, khuôn mặt) và thông tin tài khoản ngân hàng',
            'Màu sắc yêu thích',
          ],
          correctIndex: 2,
          explanation:
            'Sinh trắc học và thông tin tài chính ngân hàng gắn trực tiếp với quyền riêng tư và tài sản, thuộc nhóm dữ liệu nhạy cảm.',
        },
      },
      {
        id: 'l3-2',
        chapterId: 'ch3',
        order: 2,
        title: 'Quyền riêng tư trên không gian số',
        durationMin: 10,
        summary: 'Tìm hiểu quyền kiểm soát thông tin của chính bạn và dấu chân số (Digital Footprint).',
        diagram: 'social-privacy',
        sections: [
          {
            heading: 'Dấu chân số là gì?',
            body: 'Mỗi lần bạn đăng bài, bình luận, tìm kiếm, check-in địa điểm hay nhấn thích, bạn đều để lại một "dấu chân số". Dấu chân chủ động là thứ bạn tự chia sẻ; dấu chân bị động là dữ liệu cookie, địa chỉ IP và lịch sử duyệt web được ghi nhận âm thầm.',
          },
          {
            heading: 'Các quyền cơ bản của chủ thể dữ liệu',
            body: 'Bạn có quyền được biết thông tin mình được thu thập vì mục đích gì, quyền đồng ý hoặc rút lại sự đồng ý, quyền yêu cầu xem/chỉnh sửa hoặc xóa dữ liệu khi không còn cần thiết.',
          },
        ],
        realWorldExample: {
          title: 'Tự tìm kiếm tên mình trên Google',
          scenario:
            'Trước khi đi phỏng vấn thực tập, Vy thử gõ họ tên và số điện thoại của mình lên công cụ tìm kiếm và phát hiện một file danh sách cũ vẫn còn công khai.',
          lessonLearned:
            'Định kỳ kiểm tra dấu chân số giúp bạn chủ động yêu cầu gỡ bỏ hoặc ẩn những thông tin không còn phù hợp.',
        },
        keyTakeaways: [
          'Dấu chân số gồm cả phần chủ động (bài đăng) và bị động (cookie, IP).',
          'Bạn có quyền kiểm soát, đồng ý và yêu cầu xóa dữ liệu cá nhân của mình.',
          'Thường xuyên tự kiểm tra thông tin công khai về bản thân.',
        ],
        quickCheck: {
          question: 'Ví dụ nào sau đây là "dấu chân số bị động"?',
          options: [
            'Bài viết chia sẻ cảm nghĩ bạn đăng công khai',
            'Ảnh đại diện bạn tự tải lên',
            'Cookie theo dõi và lịch sử truy cập trang web được ghi lại khi bạn lướt mạng',
            'Bình luận bạn viết dưới một video',
          ],
          correctIndex: 2,
          explanation:
            'Dấu chân số bị động được hệ thống thu thập gián tiếp trong quá trình bạn duyệt web mà không chủ động đăng tải.',
        },
      },
      {
        id: 'l3-3',
        chapterId: 'ch3',
        order: 3,
        title: 'Thu thập và chia sẻ dữ liệu',
        durationMin: 10,
        summary: 'Cách ứng dụng miễn phí vận hành, quản lý quyền truy cập trên điện thoại và cookie trình duyệt.',
        diagram: 'data-lifecycle',
        sections: [
          {
            heading: 'Vì sao nhiều ứng dụng lại "miễn phí"?',
            body: 'Nhiều dịch vụ miễn phí tạo doanh thu bằng cách phân tích hành vi sử dụng để hiển thị quảng cáo mục tiêu. Điều này không phải lúc nào cũng xấu, nhưng bạn cần biết rõ mình đang đánh đổi loại dữ liệu nào.',
          },
          {
            heading: 'Nguyên tắc tối thiểu hóa quyền (Least Privilege)',
            body: 'Chỉ cấp cho ứng dụng đúng quyền cần thiết để hoạt động:',
            bullets: [
              'Ứng dụng đèn pin hoặc máy tính cầm tay không cần quyền truy cập Danh bạ, Vị trí hay Micro.',
              'Chọn "Chỉ khi dùng ứng dụng" thay vì "Luôn luôn" đối với quyền định vị GPS.',
              'Tắt hoặc từ chối cookie quảng cáo không cần thiết khi truy cập website lạ.',
            ],
          },
        ],
        realWorldExample: {
          title: 'Biểu mẫu khảo sát tặng voucher yêu cầu số CCCD',
          scenario:
            'Một trang mạng quảng cáo "điền khảo sát 1 phút nhận mã giảm giá" nhưng yêu cầu nhập họ tên, ngày sinh, số CCCD và ảnh chụp hai mặt.',
          lessonLearned:
            'Yêu cầu dữ liệu vượt xa mục đích khảo sát là dấu hiệu cảnh báo rất mạnh về việc thu thập dữ liệu trái phép.',
        },
        keyTakeaways: [
          'Áp dụng nguyên tắc tối thiểu: chỉ cung cấp thông tin thực sự bắt buộc.',
          'Kiểm tra và siết chặt quyền Camera, Micro, Vị trí, Danh bạ của ứng dụng.',
          'Cảnh giác với các chương trình tặng quà yêu cầu giấy tờ tùy thân.',
        ],
        quickCheck: {
          question: 'Khi cài đặt một ứng dụng ghi chú và nó yêu cầu quyền truy cập Danh bạ + Vị trí chính xác, bạn nên làm gì?',
          options: [
            'Đồng ý tất cả cho nhanh',
            'Từ chối các quyền không liên quan đến chức năng ghi chú và cân nhắc gỡ nếu app ép buộc',
            'Tắt Wi-Fi rồi đồng ý',
            'Khởi động lại điện thoại',
          ],
          correctIndex: 1,
          explanation:
            'Ứng dụng ghi chú không cần danh bạ hay vị trí GPS; từ chối quyền thừa là nguyên tắc tối thiểu hóa dữ liệu.',
        },
      },
      {
        id: 'l3-4',
        chapterId: 'ch3',
        order: 4,
        title: 'Nguy cơ rò rỉ thông tin và cách ứng phó',
        durationMin: 10,
        summary: 'Nguyên nhân dẫn đến rò rỉ dữ liệu và quy trình 4 bước cần làm ngay khi nghi ngờ thông tin bị lộ.',
        diagram: 'threat-landscape',
        sections: [
          {
            heading: 'Dữ liệu rò rỉ từ đâu?',
            body: 'Rò rỉ có thể đến từ phía tổ chức (website mua sắm, diễn đàn bị tấn công) hoặc từ chính người dùng (điền biểu mẫu giả, chia sẻ file Drive ở chế độ "Bất kỳ ai có liên kết", vứt vỏ hộp giao hàng còn nguyên số điện thoại và địa chỉ).',
          },
          {
            heading: '4 bước ứng phó khi nghi ngờ lộ dữ liệu',
            body: 'Bình tĩnh thực hiện theo thứ tự ưu tiên:',
            bullets: [
              'Bước 1: Đổi ngay mật khẩu của tài khoản liên quan và mọi nơi dùng chung mật khẩu đó.',
              'Bước 2: Bật MFA và đăng xuất các phiên lạ.',
              'Bước 3: Theo dõi biến động tài khoản ngân hàng, cảnh giác với cuộc gọi/email mạo danh nhắc đúng thông tin cũ của bạn.',
              'Bước 4: Thông báo cho đơn vị hỗ trợ (ngân hàng, nhà trường) nếu liên quan đến giấy tờ hoặc tài chính.',
            ],
          },
        ],
        realWorldExample: {
          title: 'Tem vận đơn trên thùng hàng bị vứt nguyên vẹn',
          scenario:
            'Đức vứt hộp hàng có ghi đủ họ tên, số điện thoại, địa chỉ ký túc xá và tên sản phẩm. Ít ngày sau, Đức nhận cuộc gọi giả danh shipper đọc vanh vách thông tin đơn hàng yêu cầu chuyển khoản.',
          lessonLearned:
            'Hãy xé hoặc xóa mờ thông tin cá nhân trên hóa đơn, tem vận đơn trước khi bỏ vào thùng rác.',
        },
        keyTakeaways: [
          'Rò rỉ dữ liệu có thể đến từ cả hệ thống bên ngoài lẫn thói quen sinh hoạt hằng ngày.',
          'Xóa mờ tem vận đơn và kiểm tra kỹ quyền chia sẻ tài liệu đám mây.',
          'Kẻ xấu thường dùng dữ liệu cũ bị lộ để tăng độ tin cậy khi gọi điện lừa đảo.',
        ],
        quickCheck: {
          question: 'Nếu một dịch vụ trực tuyến bạn từng đăng ký thông báo bị rò rỉ dữ liệu, việc cần làm ngay là gì?',
          options: [
            'Bỏ qua vì sự cố đã xảy ra rồi',
            'Đổi mật khẩu tài khoản đó và mọi tài khoản khác từng dùng chung mật khẩu',
            'Xóa ứng dụng trên điện thoại mà không đổi mật khẩu',
            'Đăng công khai thông tin lên mạng để hỏi mọi người',
          ],
          correctIndex: 1,
          explanation:
            'Đổi mật khẩu (kèm mật khẩu mới độc nhất) giúp cắt đứt nguy cơ kẻ xấu tái sử dụng thông tin bị lộ.',
        },
      },
    ],
  },
  {
    id: 'ch4',
    number: 4,
    slug: 'an-toan-tren-internet',
    title: 'An toàn trên Internet',
    shortTitle: 'An toàn Internet',
    level: 'Cơ bản',
    estimatedHours: '55 phút',
    description:
      'Trang bị kỹ năng duyệt web an toàn, dùng Wi-Fi công cộng đúng cách, đọc cấu trúc URL, bóc tách email/web phishing và phòng tránh mã độc.',
    objectives: [
      'Nhận biết rủi ro khi truy cập Wi-Fi công cộng và cách bảo vệ kết nối.',
      'Phân tích chính xác tên miền gốc (domain) để phát hiện liên kết giả mạo.',
      'Nhận diện các dấu hiệu đặc trưng của tấn công Phishing và mã độc.',
    ],
    cover: {
      kind: 'image',
      src: '/src/assets/images/ch4_internet_phishing_1797485689265.jpg',
      alt: 'Nam sinh viên cẩn trọng kiểm tra tin nhắn và liên kết trên điện thoại khi học tập tại quán cà phê',
      focus: 'top',
    },
    quizId: 'quiz-ch4',
    lessons: [
      {
        id: 'l4-1',
        chapterId: 'ch4',
        order: 1,
        title: 'An toàn khi dùng Wi-Fi công cộng',
        durationMin: 10,
        summary: 'Hiểu cơ chế tấn công xen giữa (MITM) ở quán cà phê, sân bay và các quy tắc bảo vệ kết nối.',
        diagram: 'wifi-risk',
        sections: [
          {
            heading: 'Nguy cơ tiềm ẩn tại mạng Wi-Fi miễn phí',
            body: 'Wi-Fi không mật khẩu ở quán cà phê, bến xe hoặc trung tâm thương mại rất tiện lợi nhưng dễ bị kẻ xấu lập trạm phát giả (Evil Twin) có tên giống hệt quán, hoặc nghe lén lưu lượng nếu kết nối không được mã hóa (Man-in-the-Middle).',
          },
          {
            heading: '5 quy tắc an toàn khi ngồi học ngoài quán',
            body: 'Áp dụng ngay những thói quen đơn giản sau:',
            bullets: [
              'Hỏi nhân viên tên Wi-Fi chính xác thay vì tự chọn mạng "Free_WiFi".',
              'Hạn chế đăng nhập ngân hàng, ví điện tử; ưu tiên dùng 4G/5G cho giao dịch tài chính.',
              'Chỉ nhập thông tin trên trang có HTTPS (và vẫn phải kiểm tra đúng tên miền!).',
              'Tắt tính năng tự động kết nối Wi-Fi và tắt chia sẻ tệp/AirDrop công khai.',
              'Cân nhắc sử dụng VPN uy tín khi thường xuyên làm việc qua mạng công cộng.',
            ],
          },
        ],
        realWorldExample: {
          title: 'Hai mạng Wi-Fi gần giống tên nhau',
          scenario:
            'Tại sân bay, điện thoại hiện cả "Airport_Guest" (yêu cầu xác nhận) và "Airport_Free_5G" (mở hoàn toàn, tự hiện trang yêu cầu đăng nhập Facebook để nhận mạng nhanh).',
          lessonLearned:
            'Mạng giả mạo thường bắt người dùng đăng nhập bằng tài khoản mạng xã hội hoặc email để đánh cắp thông tin.',
        },
        keyTakeaways: [
          'Tránh giao dịch ngân hàng trên Wi-Fi công cộng; dùng 4G/5G sẽ an toàn hơn.',
          'Kiểm tra đúng tên Wi-Fi để tránh trạm phát giả (Evil Twin).',
          'Tắt tự động kết nối Wi-Fi và chia sẻ tệp cục bộ.',
        ],
        quickCheck: {
          question: 'Khi cần chuyển tiền học phí gấp lúc đang ngồi ở quán cà phê, cách nào an toàn hơn?',
          options: [
            'Kết nối Wi-Fi miễn phí không mật khẩu của quán',
            'Chuyển sang dùng dữ liệu di động 4G/5G cá nhân trên điện thoại',
            'Nhờ máy tính người bàn bên cạnh',
            'Mở Wi-Fi công cộng và tắt khóa màn hình',
          ],
          correctIndex: 1,
          explanation:
            'Mạng di động 4G/5G cá nhân được mã hóa từ thiết bị tới nhà mạng, giảm đáng kể rủi ro nghe lén tại mạng Wi-Fi công cộng.',
        },
      },
      {
        id: 'l4-2',
        chapterId: 'ch4',
        order: 2,
        title: 'Nhận biết website độc hại',
        durationMin: 11,
        summary: 'Phân biệt trang web thật – giả, hiểu đúng ý nghĩa biểu tượng ổ khóa HTTPS và kỹ thuật giả mạo tên miền.',
        diagram: 'phishing-anatomy',
        sections: [
          {
            heading: 'Biểu tượng ổ khóa HTTPS có nghĩa là "an toàn tuyệt đối"?',
            body: 'KHÔNG. HTTPS chỉ chứng tỏ đường truyền giữa trình duyệt của bạn và máy chủ trang web đó được mã hóa (không bị ai đọc trộm giữa đường). Ngày nay, rất nhiều trang web lừa đảo cũng có chứng chỉ HTTPS miễn phí.',
          },
          {
            heading: 'Cách đọc đúng tên miền gốc (Domain)',
            body: 'Hãy nhìn từ dấu gạch chéo đơn `/` đầu tiên ngược sang trái hai phần (không tính `https://`). Ví dụ:',
            bullets: [
              'Đúng: `https://daotao.university.edu.vn/login` → tên miền gốc là `university.edu.vn`.',
              'Giả mạo tên miền phụ: `https://university.edu.vn.verify-account.xyz/login` → tên miền gốc thực sự là `verify-account.xyz`!',
              'Giả mạo ký tự gần giống (Typosquatting): `g00gle.com`, `faceb00k-security.net`, `paypaI.com` (chữ I hoa thay cho l thường).',
            ],
          },
        ],
        realWorldExample: {
          title: 'Trang web "cổng học bổng" nhìn như thật',
          scenario:
            'Một trang web sao chép y hệt logo và màu sắc của trường, có cả ổ khóa HTTPS, nhưng địa chỉ là `hocbong-sinhvien-vn.top`.',
          lessonLearned:
            'Luôn truy cập cổng thông tin bằng cách tự gõ địa chỉ chính thức hoặc lưu dấu trang (Bookmark) sẵn trên trình duyệt.',
        },
        keyTakeaways: [
          'HTTPS chỉ mã hóa đường truyền, không đảm bảo chủ trang web đáng tin cậy.',
          'Luôn kiểm tra phần tên miền gốc ngay trước dấu `/` đầu tiên.',
          'Cảnh giác với tên miền phụ kéo dài và lỗi chính tả tinh vi.',
        ],
        quickCheck: {
          question: 'Trong địa chỉ `https://vietcombank.com.vn.xacminh-nhanh.xyz/login`, tên miền thực sự sở hữu trang web là gì?',
          options: [
            'vietcombank.com.vn',
            'xacminh-nhanh.xyz',
            'https://vietcombank',
            'login',
          ],
          correctIndex: 1,
          explanation:
            'Tên miền gốc nằm ngay trước dấu `/` đầu tiên của đường dẫn — ở đây là `xacminh-nhanh.xyz`, còn `vietcombank.com.vn` chỉ là tên miền phụ kẻ gian tự đặt.',
        },
      },
      {
        id: 'l4-3',
        chapterId: 'ch4',
        order: 3,
        title: 'Phishing – Tấn công giả mạo trực tuyến',
        durationMin: 12,
        summary: 'Cấu trúc của một email/tin nhắn phishing và 5 dấu hiệu vàng giúp bạn phát hiện trong 10 giây.',
        diagram: 'phishing-anatomy',
        sections: [
          {
            heading: 'Phishing là gì và có những biến thể nào?',
            body: 'Phishing là hình thức giả mạo tổ chức hoặc cá nhân uy tín nhằm đánh cắp thông tin đăng nhập, dữ liệu tài chính hoặc dụ cài mã độc. Ngoài email, phishing còn xuất hiện qua tin nhắn SMS (Smishing), cuộc gọi thoại (Vishing) và mã QR độc hại (Quishing).',
          },
          {
            heading: '5 dấu hiệu nhận diện nhanh email/tin nhắn phishing',
            body: 'Khi nhận thông báo bất ngờ, hãy rà soát 5 điểm sau trước khi nhấn nút:',
            bullets: [
              '1. Địa chỉ người gửi lệch tên miền chính thức (ví dụ dùng `@gmail.com` để gửi thông báo ngân hàng).',
              '2. Tạo áp lực thời gian khẩn cấp: "Khóa tài khoản trong 2 giờ", "Xác nhận ngay kẻo mất học bổng".',
              '3. Lời chào chung chung ("Kính gửi Quý khách/Sinh viên"), lỗi chính tả hoặc diễn đạt gượng gạo.',
              '4. Liên kết ẩn (hover chuột thấy URL đích khác hẳn dòng chữ hiển thị).',
              '5. Yêu cầu cung cấp mật khẩu, mã OTP hoặc mở tệp đính kèm lạ (`.zip`, `.exe`, `.html`, `.apk`).',
            ],
          },
        ],
        realWorldExample: {
          title: 'Email cảnh báo "Email sinh viên sắp hết dung lượng"',
          scenario:
            'Thư gửi từ `admin-it-support@outlook.com` yêu cầu nhấp vào nút "Nâng cấp ngay" và nhập lại mật khẩu trường trong vòng 30 phút.',
          lessonLearned:
            'Phòng CNTT chính thức không bao giờ gửi từ email cá nhân và không bao giờ hỏi mật khẩu qua biểu mẫu bên ngoài.',
        },
        keyTakeaways: [
          'Phishing tồn tại qua email, SMS (Smishing), cuộc gọi (Vishing) và mã QR (Quishing).',
          'Luôn kiểm tra kỹ địa chỉ người gửi và URL đích trước khi nhấp.',
          'Nếu nghi ngờ, hãy gọi/nhắn qua kênh chính thức độc lập để xác minh.',
        ],
        quickCheck: {
          question: 'Dấu hiệu nào sau đây phổ biến nhất trong một email Phishing?',
          options: [
            'Gửi từ tên miền chính thức và chỉ thông báo lịch nghỉ lễ',
            'Tạo cảm giác khẩn cấp đe dọa khóa tài khoản kèm liên kết yêu cầu nhập mật khẩu ngay',
            'Không chứa bất kỳ đường link hay tệp đính kèm nào',
            'Hướng dẫn sinh viên đến trực tiếp phòng đào tạo để giải quyết',
          ],
          correctIndex: 1,
          explanation:
            'Sự gấp gáp kết hợp yêu cầu đăng nhập/cung cấp thông tin nhạy cảm qua liên kết lạ là kịch bản kinh điển của phishing.',
        },
      },
      {
        id: 'l4-4',
        chapterId: 'ch4',
        order: 4,
        title: 'Mã độc (Malware) và cách phòng tránh',
        durationMin: 11,
        summary: 'Phân biệt Virus, Trojan, Ransomware, Spyware, Adware và dấu hiệu máy tính/điện thoại bị nhiễm.',
        diagram: 'threat-landscape',
        sections: [
          {
            heading: 'Các loại mã độc thường gặp',
            body: 'Mã độc là tên gọi chung cho phần mềm được viết với mục đích gây hại:',
            bullets: [
              'Virus / Worm: lây lan qua tệp tin hoặc mạng để phá hoại dữ liệu.',
              'Trojan: ngụy trang dưới dạng phần mềm hữu ích (game, công cụ crack, file tài liệu) để mở cửa hậu.',
              'Ransomware (mã độc tống tiền): mã hóa toàn bộ tệp của bạn và đòi tiền chuộc.',
              'Spyware / Infostealer: âm thầm ghi lại thao tác bàn phím, đánh cắp mật khẩu và cookie trình duyệt.',
              'Adware: bật quảng cáo dày đặc, chuyển hướng trình duyệt.',
            ],
          },
          {
            heading: 'Dấu hiệu cảnh báo thiết bị có thể đã nhiễm mã độc',
            body: 'Thiết bị nóng và chậm bất thường, pin tụt nhanh, xuất hiện ứng dụng/tiện ích lạ, trình duyệt tự mở trang quảng cáo, phần mềm diệt virus bị tắt, hoặc tài khoản mạng xã hội tự đăng bài lạ.',
          },
        ],
        realWorldExample: {
          title: 'Tệp tin `.pdf.exe` gửi trong nhóm chia sẻ tài liệu',
          scenario:
            'Một tài khoản lạ gửi file `DeCuongOnThi.pdf.exe` (ẩn đuôi `.exe` trên Windows) mang biểu tượng giống file PDF.',
          lessonLearned:
            'Bật hiển thị phần mở rộng tệp (File name extensions) trên máy tính và không mở tệp thực thi tải từ nguồn không tin cậy.',
        },
        keyTakeaways: [
          'Trojan ngụy trang thành phần mềm hợp pháp; Infostealer nhắm vào mật khẩu/cookie.',
          'Bật hiển thị đuôi file để tránh tệp giả dạng như `.pdf.exe`.',
          'Chỉ tải ứng dụng từ kho chính thức (App Store, Google Play, Microsoft Store, trang chủ hãng).',
        ],
        quickCheck: {
          question: 'Loại mã độc nào khóa/mã hóa toàn bộ tệp dữ liệu trên máy tính và yêu cầu nạn nhân trả tiền để mở khóa?',
          options: ['Adware', 'Ransomware', 'Cookie', 'Firewall'],
          correctIndex: 1,
          explanation:
            'Ransomware (mã độc tống tiền) mã hóa dữ liệu cá nhân và đòi tiền chuộc. Sao lưu dữ liệu định kỳ là biện pháp phòng vệ tốt nhất.',
        },
      },
      {
        id: 'l4-5',
        chapterId: 'ch4',
        order: 5,
        title: 'Kiểm tra liên kết đáng ngờ và mã QR',
        durationMin: 11,
        summary: 'Cách xử lý link rút gọn, tệp chia sẻ lạ và mã QR dán tại nơi công cộng.',
        diagram: 'phishing-anatomy',
        sections: [
          {
            heading: 'Cẩn trọng với liên kết rút gọn',
            body: 'Các link rút gọn như `bit.ly/...` hay `tinyurl.com/...` che giấu địa chỉ đích thật sự. Trước khi mở từ nguồn lạ, bạn có thể dùng công cụ giải mã link rút gọn hoặc kiểm tra độ an toàn bằng dịch vụ quét URL uy tín.',
          },
          {
            heading: 'An toàn với mã QR (Phòng tránh Quishing)',
            body: 'Mã QR thực chất chỉ là một đường link được mã hóa thành hình ảnh. Kẻ gian có thể dán đè mã QR giả lên bảng thanh toán hoặc tờ rơi khuyến mãi.',
            bullets: [
              'Quan sát bề mặt xem mã QR có dấu hiệu bị dán đè hoặc in lệch không.',
              'Luôn đọc trước URL xem trước (preview) mà camera hiển thị trước khi chạm mở.',
              'Khi chuyển khoản, luôn đối chiếu đúng tên chủ tài khoản nhận trước khi xác nhận.',
            ],
          },
        ],
        realWorldExample: {
          title: 'Mã QR thanh toán bị dán đè tại bãi gửi xe',
          scenario:
            'Một sinh viên quét mã QR trên cột nhưng nhận thấy tên người nhận hiện ra khác hoàn toàn so với bảng tên đơn vị trông xe.',
          lessonLearned:
            'Thói quen kiểm tra tên người nhận và kiểm tra bề mặt mã QR giúp ngăn chặn mất tiền ngay lập tức.',
        },
        keyTakeaways: [
          'Di chuột (hover) để xem URL đích trên máy tính; nhấn giữ để xem trước trên điện thoại.',
          'Không vội mở link rút gọn gửi từ người lạ hoặc kèm lời hứa hẹn trúng thưởng.',
          'Luôn xem trước URL và tên người nhận khi quét mã QR.',
        ],
        quickCheck: {
          question: 'Trước khi nhấn vào một nút "Xem chi tiết" trong email trên máy tính, thao tác an toàn nhất là gì?',
          options: [
            'Nhấn nhanh hai lần để kiểm tra',
            'Di chuột qua nút (không nhấn) để quan sát địa chỉ URL đích thực sự',
            'Chuyển tiếp cho bạn bè nhấn thử trước',
            'Tắt phần mềm diệt virus rồi nhấn',
          ],
          correctIndex: 1,
          explanation:
            'Di chuột qua liên kết (hover) giúp bạn nhìn thấy tên miền đích ở góc dưới trình duyệt mà không kích hoạt truy cập.',
        },
      },
    ],
  },
];
