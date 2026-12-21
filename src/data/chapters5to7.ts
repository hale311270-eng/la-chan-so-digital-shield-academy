import type { Chapter } from './types';

export const CHAPTERS_5_TO_7: Chapter[] = [
  {
    id: 'ch5',
    number: 5,
    slug: 'an-toan-tren-mang-xa-hoi',
    title: 'An toàn trên mạng xã hội',
    shortTitle: 'Mạng xã hội an toàn',
    level: 'Cơ bản',
    estimatedHours: '40 phút',
    description:
      'Phòng tránh giả mạo danh tính, nhận diện kịch bản lừa đảo nhắm vào sinh viên trên mạng xã hội, thiết lập quyền riêng tư và kiểm soát thông tin chia sẻ.',
    objectives: [
      'Phát hiện dấu hiệu tài khoản giả mạo hoặc bị chiếm quyền.',
      'Nhận diện các chiêu trò lừa đảo phổ biến: mượn tiền, việc nhẹ lương cao, bẫy tình cảm.',
      'Cấu hình chuẩn quyền riêng tư trên các nền tảng mạng xã hội phổ biến.',
    ],
    cover: {
      kind: 'image',
      src: '/src/assets/images/ch5_social_media_1797485692970.jpg',
      alt: 'Hai sinh viên đại học trao đổi cùng nhau khi xem thông tin trên điện thoại tại sảnh trường',
      focus: 'top',
    },
    quizId: 'quiz-ch5',
    lessons: [
      {
        id: 'l5-1',
        chapterId: 'ch5',
        order: 1,
        title: 'Giả mạo danh tính trên mạng xã hội',
        durationMin: 10,
        summary: 'Cách kẻ xấu sao chép ảnh đại diện, tạo tài khoản giống hệt bạn bè/người thân và cách xác minh.',
        diagram: 'social-privacy',
        sections: [
          {
            heading: 'Hai kiểu giả mạo phổ biến',
            body: 'Kẻ xấu có thể chiếm quyền (hack) tài khoản thật của bạn bè bạn, hoặc tạo một tài khoản mới hoàn toàn (clone) sao chép ảnh đại diện, ảnh bìa và tên hiển thị rồi kết bạn lại với danh sách bạn bè công khai.',
          },
          {
            heading: 'Dấu hiệu nhận biết tài khoản clone',
            body: 'Kiểm tra nhanh 4 chi tiết khi nhận lời mời kết bạn "tài khoản phụ":',
            bullets: [
              'Rất ít bài đăng cũ hoặc ảnh mới tải lên dồn dập trong cùng một ngày.',
              'Số lượng bạn chung ít, không có tương tác tự nhiên với bạn bè quen biết.',
              'Đường dẫn URL trang cá nhân lạ hoặc sai tên.',
              'Vừa kết bạn đã nhắn tin hỏi thăm gấp gáp và nhờ vả liên quan đến tiền/mã OTP.',
            ],
          },
        ],
        realWorldExample: {
          title: 'Lời nhắn "Nick kia bị khóa, nhắn qua đây nhé"',
          scenario:
            'Một tài khoản dùng đúng ảnh của anh trai gửi lời mời kết bạn cho Mai và nhờ chuyển khoản giúp tiền cọc hàng vì "ứng dụng ngân hàng đang lỗi".',
          lessonLearned:
            'Luôn gọi điện thoại thông thường vào số đã lưu (không gọi lại qua tài khoản đáng ngờ đó) để xác nhận trước khi chuyển tiền.',
        },
        keyTakeaways: [
          'Ẩn danh sách bạn bè để hạn chế kẻ xấu sao chép và tiếp cận người thân của bạn.',
          'Luôn kiểm tra lịch sử bài đăng và bạn chung của lời mời kết bạn lạ.',
          'Xác minh qua kênh độc lập (gọi số điện thoại đã lưu) khi có yêu cầu nhạy cảm.',
        ],
        quickCheck: {
          question: 'Khi nhận tin nhắn Messenger từ bạn thân nhờ chuyển tiền gấp vào một số tài khoản tên người lạ, bạn nên làm gì đầu tiên?',
          options: [
            'Chuyển ngay để giúp bạn kịp lúc',
            'Nhắn tin hỏi lại trên chính khung chat đó xem có đúng không',
            'Gọi điện trực tiếp qua số điện thoại đã lưu hoặc gặp mặt để xác minh',
            'Chuyển thử một nửa số tiền trước',
          ],
          correctIndex: 2,
          explanation:
            'Nếu tài khoản bị chiếm quyền, kẻ gian sẽ chính là người trả lời khung chat đó. Xác minh qua kênh độc lập là bắt buộc.',
        },
      },
      {
        id: 'l5-2',
        chapterId: 'ch5',
        order: 2,
        title: 'Lừa đảo trực tuyến trên mạng xã hội',
        durationMin: 11,
        summary: 'Giải mã những kịch bản lừa đảo nhắm nhiều nhất vào sinh viên: việc làm online, học bổng, mua bán.',
        diagram: 'threat-landscape',
        sections: [
          {
            heading: 'Bẫy "việc nhẹ lương cao" và làm nhiệm vụ',
            body: 'Đối tượng mời sinh viên làm cộng tác viên like video, chốt đơn ảo, đánh giá sản phẩm. Vài nhiệm vụ đầu trả hoa hồng nhỏ để tạo lòng tin; sau đó yêu cầu nạp số tiền ngày càng lớn với lý do "lỗi hệ thống, cần nạp thêm để rút vốn".',
          },
          {
            heading: 'Bẫy phòng trọ, vé sự kiện và mua hàng giá rẻ',
            body: 'Dùng ảnh đẹp đánh cắp từ nơi khác, chào giá thấp hơn thị trường rõ rệt, giục chuyển tiền đặt cọc giữ chỗ ngay kẻo có người khác lấy mất.',
          },
        ],
        realWorldExample: {
          title: 'Đặt cọc thuê phòng trọ giá rẻ đầu năm học',
          scenario:
            'Tân sinh viên thấy bài đăng phòng trọ gần trường mới đẹp, giá chỉ bằng nửa khu vực, yêu cầu cọc 2 triệu trước mới cho xem phòng.',
          lessonLearned:
            'Không bao giờ chuyển tiền đặt cọc khi chưa trực tiếp xem phòng và xác minh giấy tờ chủ nhà/hợp đồng.',
        },
        keyTakeaways: [
          'Không có công việc hợp pháp nào yêu cầu ứng viên nạp tiền trước để làm nhiệm vụ.',
          'Cảnh giác với mức giá rẻ bất thường kèm lời thúc giục đặt cọc ngay.',
          'Nếu đã lỡ nạp vào mô hình nhiệm vụ, dừng lại ngay lập tức — không nạp thêm để "gỡ".',
        ],
        quickCheck: {
          question: 'Dấu hiệu chắc chắn nhất của mô hình lừa đảo "cộng tác viên chốt đơn online" là gì?',
          options: [
            'Yêu cầu phỏng vấn trực tiếp tại văn phòng công ty',
            'Yêu cầu người làm tự chuyển tiền trước để mua đơn hàng ảo rồi hứa hoàn lại kèm hoa hồng',
            'Ký hợp đồng lao động bán thời gian rõ ràng',
            'Trả lương cố định theo giờ làm việc',
          ],
          correctIndex: 1,
          explanation:
            'Công việc hợp pháp không bắt người lao động nạp tiền cá nhân để chốt đơn ảo hay mở khóa nhiệm vụ.',
        },
      },
      {
        id: 'l5-3',
        chapterId: 'ch5',
        order: 3,
        title: 'Thiết lập quyền riêng tư mạng xã hội',
        durationMin: 9,
        summary: 'Danh sách 6 cài đặt quyền riêng tư quan trọng sinh viên nên kiểm tra ngay hôm nay.',
        diagram: 'social-privacy',
        sections: [
          {
            heading: 'Kiểm soát ai được thấy nội dung của bạn',
            body: 'Chuyển mặc định bài viết cá nhân từ "Công khai" sang "Bạn bè", đồng thời phân loại rõ thông tin nào được phép hiển thị cho người lạ:',
            bullets: [
              'Ẩn số điện thoại, email, ngày sinh đầy đủ (chỉ để "Chỉ mình tôi").',
              'Ẩn danh sách bạn bè và người theo dõi nếu nền tảng hỗ trợ.',
              'Bật tính năng phê duyệt bài viết được gắn thẻ (tag) trước khi hiện lên trang cá nhân.',
              'Tắt cho phép công cụ tìm kiếm bên ngoài liên kết trực tiếp tới trang cá nhân nếu không cần thiết.',
              'Tắt hiển thị vị trí chính xác trên ảnh và story.',
              'Giới hạn đối tượng có thể nhắn tin trực tiếp từ người lạ.',
            ],
          },
        ],
        realWorldExample: {
          title: 'Bị gắn thẻ vào bài viết spam quảng cáo',
          scenario:
            'Tài khoản của một người quen bị hack và gắn thẻ hàng loạt vào bài viết chứa link độc hại. Do bật sẵn "Duyệt thẻ", trang cá nhân của An không bị hiển thị nội dung xấu đó.',
          lessonLearned:
            'Tính năng duyệt gắn thẻ giúp bạn kiểm soát hình ảnh cá nhân và ngăn link độc hại lan truyền sang bạn bè mình.',
        },
        keyTakeaways: [
          'Đặt thông tin liên hệ và ngày sinh ở chế độ "Chỉ mình tôi".',
          'Bật phê duyệt gắn thẻ và ẩn danh sách bạn bè.',
          'Định kỳ kiểm tra lại mục Quyền riêng tư sau mỗi bản cập nhật lớn của ứng dụng.',
        ],
        quickCheck: {
          question: 'Vì sao nên ẩn danh sách bạn bè trên mạng xã hội?',
          options: [
            'Để tăng tốc độ mạng khi lướt bài',
            'Để kẻ gian khó thu thập danh sách người thân nhằm mạo danh lừa đảo',
            'Để không nhận được thông báo sinh nhật',
            'Vì mạng xã hội bắt buộc phải ẩn mới đăng được ảnh',
          ],
          correctIndex: 1,
          explanation:
            'Kẻ tạo tài khoản clone thường dựa vào danh sách bạn bè công khai để chọn đúng người thân, bạn học nhằm gửi lời mời kết bạn và lừa đảo.',
        },
      },
      {
        id: 'l5-4',
        chapterId: 'ch5',
        order: 4,
        title: 'Bảo vệ thông tin cá nhân khi chia sẻ',
        durationMin: 10,
        summary: 'Nguyên tắc "chia sẻ chậm" (delay posting) và cách nhận diện chi tiết nhạy cảm vô tình lọt vào khung hình.',
        diagram: 'data-lifecycle',
        sections: [
          {
            heading: 'Quy tắc 3 giây trước khi bấm Đăng',
            body: 'Hãy tự hỏi: (1) Ảnh này có lộ biển số xe, số nhà, thẻ sinh viên, mật khẩu ghi trên giấy nhớ hay tên Wi-Fi không? (2) Mình có đang vô tình báo cho người lạ biết nhà đang trống hoặc mình đang đi một mình vào ban đêm không?',
          },
          {
            heading: 'Chia sẻ chậm và bảo vệ người xung quanh',
            body: 'Thay vì check-in trực tiếp đúng vị trí đang đứng, hãy đăng ảnh sau khi đã rời đi. Đồng thời tôn trọng quyền riêng tư của bạn bè — không đăng ảnh nhạy cảm hoặc thông tin cá nhân của người khác khi chưa được đồng ý.',
          },
        ],
        realWorldExample: {
          title: 'Tờ giấy nhớ dán cạnh màn hình laptop',
          scenario:
            'Một sinh viên chụp ảnh góc học tập thẩm mỹ đăng story, vô tình để rõ mảnh giấy ghi tài khoản và mật khẩu cổng đào tạo ở góc màn hình.',
          lessonLearned:
            'Luôn phóng to rà soát bối cảnh phía sau (background) trước khi đăng ảnh hoặc gọi video chia sẻ màn hình.',
        },
        keyTakeaways: [
          'Kiểm tra kỹ phông nền ảnh và màn hình trước khi đăng hoặc trình chiếu.',
          'Ưu tiên đăng ảnh/check-in sau khi đã rời khỏi địa điểm.',
          'Tôn trọng quyền riêng tư của bạn bè và người thân khi chia sẻ.',
        ],
        quickCheck: {
          question: 'Thói quen "chia sẻ chậm" (delay posting) mang lại lợi ích gì?',
          options: [
            'Giúp ảnh có độ phân giải cao hơn',
            'Tránh tiết lộ vị trí thời gian thực hoặc việc bạn đang vắng nhà cho người lạ',
            'Giúp tiết kiệm pin điện thoại',
            'Giảm dung lượng ảnh tải lên',
          ],
          correctIndex: 1,
          explanation:
            'Đăng sau khi rời đi giúp bạn vẫn lưu giữ kỷ niệm mà không tiết lộ lịch trình và vị trí hiện tại theo thời gian thực.',
        },
      },
    ],
  },
  {
    id: 'ch6',
    number: 6,
    slug: 'an-toan-thiet-bi',
    title: 'An toàn thiết bị',
    shortTitle: 'Bảo mật thiết bị',
    level: 'Cơ bản',
    estimatedHours: '50 phút',
    description:
      'Củng cố phòng thủ cho laptop và điện thoại thông minh: khóa màn hình, mã hóa ổ đĩa, cập nhật bản vá, chiến lược sao lưu 3-2-1 và phần mềm bảo mật.',
    objectives: [
      'Cấu hình các lớp bảo mật cơ bản trên máy tính cá nhân và điện thoại.',
      'Hiểu tầm quan trọng của việc cập nhật hệ điều hành và ứng dụng kịp thời.',
      'Thiết lập được kế hoạch sao lưu dữ liệu học tập theo quy tắc 3-2-1.',
    ],
    cover: {
      kind: 'image',
      src: '/src/assets/images/ch6_device_security_1797485694077.jpg',
      alt: 'Góc học tập gọn gàng với laptop, điện thoại khóa màn hình và ổ cứng SSD sao lưu dữ liệu',
      focus: 'center',
    },
    quizId: 'quiz-ch6',
    lessons: [
      {
        id: 'l6-1',
        chapterId: 'ch6',
        order: 1,
        title: 'Bảo vệ máy tính cá nhân (Laptop/PC)',
        durationMin: 10,
        summary: 'Những thiết lập không thể thiếu giúp laptop an toàn trước cả rủi ro mất cắp vật lý lẫn truy cập trái phép.',
        diagram: 'password-layers',
        sections: [
          {
            heading: 'Khóa màn hình tự động và tài khoản chuẩn',
            body: 'Đặt mật khẩu/PIN/vân tay đăng nhập máy tính và hẹn tự động khóa màn hình sau 2–5 phút không dùng. Khi rời bàn ở thư viện, tập thói quen nhấn `Win + L` (Windows) hoặc `Ctrl + Cmd + Q` (macOS).',
          },
          {
            heading: 'Mã hóa ổ đĩa toàn phần',
            body: 'Bật BitLocker (Windows) hoặc FileVault (macOS). Nếu không may bị mất laptop, dữ liệu bên trong ổ đĩa vẫn được mã hóa và người nhặt được không thể tháo ổ cứng ra đọc tệp.',
          },
          {
            heading: 'Cảnh giác với USB lạ',
            body: 'Không cắm USB nhặt được ở sân trường hoặc không rõ nguồn gốc vào máy tính cá nhân vì có thể chứa mã độc tự động lây lan.',
          },
        ],
        realWorldExample: {
          title: 'Đứng dậy đi lấy nước ở thư viện 3 phút',
          scenario:
            'Laptop không đặt khóa màn hình mở sẵn Gmail và trình duyệt; chỉ vài phút rời chỗ đủ để người khác gửi email hoặc sao chép tài liệu.',
          lessonLearned:
            'Phím tắt khóa màn hình chỉ tốn nửa giây nhưng bảo vệ toàn bộ phiên làm việc của bạn.',
        },
        keyTakeaways: [
          'Khóa màn hình tự động và nhấn phím tắt khóa mỗi khi rời máy.',
          'Bật mã hóa ổ đĩa (BitLocker/FileVault) và lưu khóa khôi phục an toàn.',
          'Không cắm USB lạ vào máy tính cá nhân.',
        ],
        quickCheck: {
          question: 'Bật mã hóa ổ đĩa (BitLocker / FileVault) bảo vệ bạn tốt nhất trong tình huống nào?',
          options: [
            'Khi máy tính bị hết pin',
            'Khi laptop bị mất cắp hoặc thất lạc, ngăn người khác tháo ổ cứng đọc trộm dữ liệu',
            'Khi kết nối mạng Wi-Fi bị chậm',
            'Khi bạn quên lưu bài Word',
          ],
          correctIndex: 1,
          explanation:
            'Mã hóa ổ đĩa biến dữ liệu thành dạng không thể đọc nếu không có mật khẩu hoặc khóa khôi phục, rất hữu ích khi thiết bị thất lạc.',
        },
      },
      {
        id: 'l6-2',
        chapterId: 'ch6',
        order: 2,
        title: 'Bảo vệ điện thoại thông minh',
        durationMin: 10,
        summary: 'Điện thoại là "ví tiền và chìa khóa số" — cách bảo vệ khóa màn hình, SIM, nguồn cài app và định vị từ xa.',
        diagram: 'mfa-flow',
        sections: [
          {
            heading: 'Thiết lập nền tảng cho smartphone',
            body: 'Hãy kiểm tra 4 thiết lập cơ bản này ngay trên điện thoại của bạn:',
            bullets: [
              'Dùng mã PIN 6 số (tránh 000000, 123456) hoặc mật khẩu chữ-số kèm vân tay/Face ID.',
              'Ẩn nội dung tin nhắn OTP trên màn hình khóa để người cầm máy không đọc được.',
              'Chỉ cài ứng dụng từ Google Play hoặc App Store; tuyệt đối không tải tệp `.apk` từ link lạ gửi qua tin nhắn/Zalo.',
              'Bật sẵn "Find My iPhone" (iOS) hoặc "Find My Device" (Android) để định vị, khóa hoặc xóa dữ liệu từ xa nếu mất máy.',
            ],
          },
        ],
        realWorldExample: {
          title: 'Ứng dụng "dịch vụ công" đuôi `.apk` gửi qua Zalo',
          scenario:
            'Kẻ giả mạo cán bộ hướng dẫn nạn nhân bấm link ngoài tải file `.apk` và cấp quyền "Trợ năng" (Accessibility). Ngay sau đó, điện thoại bị điều khiển từ xa.',
          lessonLearned:
            'Cơ quan nhà nước không bao giờ gửi file `.apk` qua tin nhắn cá nhân. Chỉ tải ứng dụng từ kho chính thức.',
        },
        keyTakeaways: [
          'Không bao giờ cài đặt file `.apk` từ đường link lạ hoặc cấp quyền Trợ năng cho app không tin cậy.',
          'Ẩn xem trước mã OTP trên màn hình khóa.',
          'Kích hoạt sẵn tính năng tìm kiếm và xóa thiết bị từ xa.',
        ],
        quickCheck: {
          question: 'Vì sao không nên cài đặt tệp `.apk` nhận được từ người lạ gửi qua ứng dụng nhắn tin?',
          options: [
            'Vì tệp `.apk` tốn nhiều dung lượng bộ nhớ hơn',
            'Vì tệp ngoài kho ứng dụng không qua kiểm duyệt bảo mật và có thể chứa mã độc chiếm quyền điều khiển điện thoại',
            'Vì điện thoại sẽ bị giảm độ sáng màn hình',
            'Vì tệp `.apk` chỉ chạy được khi có Bluetooth',
          ],
          correctIndex: 1,
          explanation:
            'Cài đặt ứng dụng từ nguồn không xác định bỏ qua cơ chế rà soát của kho ứng dụng chính thức, dễ bị cài mã độc điều khiển từ xa.',
        },
      },
      {
        id: 'l6-3',
        chapterId: 'ch6',
        order: 3,
        title: 'Cập nhật phần mềm và bản vá bảo mật',
        durationMin: 10,
        summary: 'Đừng bấm "Nhắc tôi sau" mãi — hiểu vai trò của bản vá bảo mật đối với hệ điều hành và trình duyệt.',
        diagram: 'password-layers',
        sections: [
          {
            heading: 'Bản cập nhật không chỉ thêm tính năng mới',
            body: 'Mỗi ngày, các nhà nghiên cứu phát hiện những lỗ hổng phần mềm mới. Khi hãng phát hành bản cập nhật, kẻ xấu lập tức phân tích bản vá đó để tìm cách tấn công những máy CHƯA cập nhật.',
          },
          {
            heading: 'Ưu tiên bật cập nhật tự động cho 3 nhóm',
            body: 'Hãy bật tự động cập nhật (và khởi động lại máy định kỳ) cho: (1) Hệ điều hành (Windows, macOS, iOS, Android), (2) Trình duyệt web (Chrome, Edge, Safari, Firefox), và (3) Bộ ứng dụng văn phòng / đọc PDF.',
          },
        ],
        realWorldExample: {
          title: 'Trình duyệt 6 tháng chưa cập nhật',
          scenario:
            'Do mở quá nhiều tab nên Minh liên tục bỏ qua nút "Cập nhật" góc phải trình duyệt, khiến máy bỏ lỡ nhiều bản vá lỗ hổng nghiêm trọng.',
          lessonLearned:
            'Trình duyệt hiện đại tự khôi phục lại các tab sau khi khởi động lại. Cập nhật chỉ mất chưa đầy 1 phút.',
        },
        keyTakeaways: [
          'Cập nhật phần mềm là cách đơn giản và hiệu quả nhất để bịt lỗ hổng bảo mật đã biết.',
          'Bật cập nhật tự động cho hệ điều hành, trình duyệt và ứng dụng phổ biến.',
          'Chỉ cập nhật từ mục Cài đặt chính thức, không nhấn vào pop-up quảng cáo "Flash/Trình duyệt đã cũ".',
        ],
        quickCheck: {
          question: 'Vì sao các chuyên gia luôn khuyên cập nhật hệ điều hành và trình duyệt sớm?',
          options: [
            'Để máy tính đổi hình nền đẹp hơn',
            'Để vá các lỗ hổng bảo mật đã được phát hiện trước khi kẻ xấu khai thác',
            'Để xóa toàn bộ dữ liệu cũ trong ổ cứng',
            'Để không cần dùng mật khẩu nữa',
          ],
          correctIndex: 1,
          explanation:
            'Bản cập nhật chứa bản vá khắc phục lỗ hổng bảo mật; trì hoãn cập nhật khiến thiết bị dễ bị tấn công bằng mã khai thác công khai.',
        },
      },
      {
        id: 'l6-4',
        chapterId: 'ch6',
        order: 4,
        title: 'Sao lưu dữ liệu theo quy tắc 3-2-1',
        durationMin: 10,
        summary: 'Bảo vệ khóa luận tốt nghiệp, đồ án và kỷ niệm trước sự cố hỏng ổ cứng, mất máy hay ransomware.',
        diagram: 'backup-321',
        sections: [
          {
            heading: 'Quy tắc sao lưu 3-2-1 là gì?',
            body: 'Đây là tiêu chuẩn vàng đơn giản mà mọi sinh viên đều áp dụng được:',
            bullets: [
              '3 bản sao: 1 bản gốc đang làm việc + 2 bản sao lưu.',
              '2 loại phương tiện lưu trữ khác nhau: ví dụ ổ cứng laptop + ổ cứng rời/USB hoặc lưu trữ đám mây.',
              '1 bản lưu ở vị trí tách biệt (off-site): ví dụ Google Drive, OneDrive hoặc iCloud — phòng trường hợp mất trộm cả ba lô hoặc hỏng điện.',
            ],
          },
          {
            heading: 'Đừng quên kiểm tra khả năng khôi phục',
            body: 'Một bản sao lưu chỉ có giá trị khi bạn mở lại được nó. Định kỳ kiểm tra file trên đám mây và bật lịch sử phiên bản (Version History) để lùi lại khi lỡ xóa nhầm đoạn văn.',
          },
        ],
        realWorldExample: {
          title: 'Laptop hỏng ổ cứng trước ngày bảo vệ khóa luận 2 ngày',
          scenario:
            'Bình lưu khóa luận duy nhất trên màn hình Desktop của laptop. Đêm trước hạn nộp, ổ cứng đột ngột không nhận và Bình mất toàn bộ công sức 3 tháng.',
          lessonLearned:
            'Đồng bộ thư mục học tập lên đám mây kết hợp sao chép thêm vào USB định kỳ giúp bạn luôn an tâm dù máy gặp sự cố bất ngờ.',
        },
        keyTakeaways: [
          'Nhớ công thức 3-2-1: 3 bản sao, 2 loại phương tiện, 1 bản ngoài vị trí.',
          'Sao lưu là tuyến phòng thủ cuối cùng hiệu quả nhất trước Ransomware.',
          'Định kỳ mở kiểm tra bản sao lưu để đảm bảo tệp không bị lỗi.',
        ],
        quickCheck: {
          question: 'Trong quy tắc sao lưu 3-2-1, con số "1" đại diện cho điều gì?',
          options: [
            '1 lần sao lưu duy nhất mỗi năm',
            '1 bản sao được lưu trữ ở vị trí tách biệt (ví dụ lưu trữ đám mây)',
            '1 mật khẩu duy nhất cho mọi tài khoản',
            '1 tệp tin duy nhất trên máy tính',
          ],
          correctIndex: 1,
          explanation:
            'Lưu 1 bản ở nơi tách biệt (như đám mây) bảo vệ dữ liệu khỏi mất cắp, cháy nổ hoặc hư hại vật lý tại nơi ở.',
        },
      },
      {
        id: 'l6-5',
        chapterId: 'ch6',
        order: 5,
        title: 'Phần mềm bảo mật và tường lửa',
        durationMin: 10,
        summary: 'Cách tận dụng công cụ bảo vệ có sẵn, bật tường lửa và tránh phần mềm diệt virus giả mạo.',
        diagram: 'password-layers',
        sections: [
          {
            heading: 'Tận dụng công cụ bảo vệ tích hợp sẵn',
            body: 'Windows Security (Defender) tích hợp sẵn trên Windows 10/11 hay XProtect trên macOS đã đủ mạnh mẽ cho nhu cầu học tập phổ thông nếu được bật đầy đủ bảo vệ thời gian thực và cập nhật thường xuyên. Quan trọng nhất là KHÔNG tắt chúng theo lời hướng dẫn của các file cài đặt lạ.',
          },
          {
            heading: 'Cảnh giác với phần mềm diệt virus giả (Scareware)',
            body: 'Nếu một trang web bật cửa sổ nhấp nháy thông báo "Máy bạn nhiễm 19 virus! Nhấn tải công cụ dọn dẹp ngay", đó là chiêu trò hù dọa (Scareware). Hãy đóng thẳng tab hoặc trình duyệt đó.',
          },
        ],
        realWorldExample: {
          title: 'Pop-up báo nhiễm virus trên trang xem phim miễn phí',
          scenario:
            'Trình duyệt mở toàn màn hình với âm thanh cảnh báo và đếm ngược 60 giây yêu cầu tải tệp dọn virus.',
          lessonLearned:
            'Trình duyệt web không có quyền quét virus trên máy tính của bạn. Nhấn `Esc` hoặc đóng trình duyệt ngay.',
        },
        keyTakeaways: [
          'Luôn bật tường lửa và bảo vệ thời gian thực của phần mềm bảo mật.',
          'Không cài đồng thời hai phần mềm diệt virus chạy nền vì dễ xung đột.',
          'Không tin vào pop-up trên trình duyệt báo máy bạn đang nhiễm virus.',
        ],
        quickCheck: {
          question: 'Khi đang lướt web và thấy cửa sổ pop-up cảnh báo "Điện thoại của bạn đã nhiễm 12 virus, hãy tải app dọn ngay", bạn nên làm gì?',
          options: [
            'Tải ngay ứng dụng được gợi ý để diệt virus',
            'Đóng tab/trình duyệt vì đó là chiêu trò quảng cáo hù dọa (Scareware)',
            'Nhập số điện thoại vào để nhận mã gỡ bỏ',
            'Gọi ngay số hotline hiện trên pop-up',
          ],
          correctIndex: 1,
          explanation:
            'Website không thể quét virus trên thiết bị của bạn. Pop-up kiểu này nhằm dụ người dùng tải mã độc hoặc trả phí lừa đảo.',
        },
      },
    ],
  },
  {
    id: 'ch7',
    number: 7,
    slug: 'ai-va-an-toan-thong-tin',
    title: 'AI và An toàn thông tin',
    shortTitle: 'AI & bảo mật',
    level: 'Trung cấp',
    estimatedHours: '55 phút',
    description:
      'Khám phá mặt trái của trí tuệ nhân tạo trong an ninh mạng: rủi ro rò rỉ dữ liệu khi dùng chatbot, công nghệ Deepfake, tin giả và nguyên tắc sử dụng AI có trách nhiệm.',
    objectives: [
      'Nhận diện các rủi ro bảo mật khi sử dụng công cụ AI tạo sinh.',
      'Biết loại dữ liệu nào tuyệt đối không nên dán vào chatbot AI.',
      'Phát hiện dấu hiệu Deepfake, nội dung giả mạo và thực hành dùng AI có đạo đức.',
    ],
    cover: {
      kind: 'image',
      src: '/src/assets/images/ch7_ai_safety_1797485694191.jpg',
      alt: 'Hai sinh viên thảo luận và kiểm chứng thông tin bằng laptop và máy tính bảng tại trung tâm đổi mới sáng tạo',
      focus: 'top',
    },
    quizId: 'quiz-ch7',
    lessons: [
      {
        id: 'l7-1',
        chapterId: 'ch7',
        order: 1,
        title: 'Nguy cơ khi sử dụng AI tạo sinh',
        durationMin: 11,
        summary: 'Hiểu hai chiều tác động của AI: công cụ hỗ trợ học tập mạnh mẽ nhưng cũng làm thay đổi bức tranh rủi ro mạng.',
        diagram: 'ai-guardrails',
        sections: [
          {
            heading: 'AI giúp kẻ xấu tinh vi hơn như thế nào?',
            body: 'AI tạo sinh có thể viết email lừa đảo tiếng Việt trôi chảy, không còn lỗi chính tả ngô nghê như trước; dịch nhanh sang nhiều ngôn ngữ; nhân bản giọng nói và khuôn mặt; thậm chí tạo hàng loạt trang web giả mạo trong thời gian ngắn.',
          },
          {
            heading: 'Những rủi ro từ chính phía người dùng AI',
            body: 'Khi sử dụng AI thiếu kiểm chứng, người học dễ gặp phải:',
            bullets: [
              'Ảo giác thông tin (Hallucination): AI có thể tự tin đưa ra số liệu, trích dẫn hoặc đường link không có thật.',
              'Lộ dữ liệu nhạy cảm: dán thông tin riêng tư, tài liệu nội bộ hoặc mã nguồn chứa khóa bí mật vào công cụ công cộng.',
              'Thiên lệch (Bias) và lệ thuộc tư duy: tin tuyệt đối vào kết quả mà bỏ qua bước đối chiếu.',
            ],
          },
        ],
        realWorldExample: {
          title: 'Email lừa đảo viết bằng văn phong cực kỳ tự nhiên',
          scenario:
            'Khác với các thư rác lỗi chính tả trước đây, một email giả mạo thông báo thực tập có giọng văn chuyên nghiệp, nêu đúng tên ngành học của sinh viên.',
          lessonLearned:
            'Không thể chỉ dựa vào "lỗi chính tả" để loại trừ phishing nữa. Luôn kiểm tra tên miền người gửi và xác minh qua kênh chính thức.',
        },
        keyTakeaways: [
          'Email phishing hiện đại có thể được AI viết rất trôi chảy và cá nhân hóa.',
          'AI có thể tạo thông tin sai lệch (hallucination) — luôn kiểm chứng nguồn.',
          'Cần kết hợp tư duy phản biện khi sử dụng mọi công cụ AI.',
        ],
        quickCheck: {
          question: 'Hiện tượng "ảo giác" (Hallucination) ở mô hình AI tạo sinh nghĩa là gì?',
          options: [
            'Máy tính bị chập chờn màn hình khi mở chatbot',
            'AI tạo ra thông tin sai sự thật hoặc trích dẫn bịa đặt nhưng diễn đạt rất tự tin',
            'AI từ chối trả lời mọi câu hỏi',
            'AI chỉ hoạt động vào ban đêm',
          ],
          correctIndex: 1,
          explanation:
            'AI dự đoán chuỗi từ hợp lý về mặt ngôn ngữ nên đôi khi tạo ra dữ kiện không có thật; người học cần luôn kiểm chứng lại.',
        },
      },
      {
        id: 'l7-2',
        chapterId: 'ch7',
        order: 2,
        title: 'Bảo vệ dữ liệu khi dùng chatbot AI',
        durationMin: 11,
        summary: 'Những thông tin tuyệt đối không nên nhập vào ô chat AI và kỹ thuật ẩn danh hóa dữ liệu trước khi hỏi.',
        diagram: 'data-lifecycle',
        sections: [
          {
            heading: 'Danh sách "ĐỎ" — Không bao giờ dán vào chatbot công cộng',
            body: 'Nhiều nền tảng AI có thể lưu lịch sử hội thoại để rà soát hoặc huấn luyện cải thiện mô hình (tùy cài đặt). Do đó, tuyệt đối không nhập:',
            bullets: [
              'Mật khẩu, mã OTP, khóa API, mã nguồn mật của đồ án/doanh nghiệp.',
              'Số CCCD, số hộ chiếu, số tài khoản ngân hàng, số thẻ.',
              'Hồ sơ bệnh án, danh sách điểm/số điện thoại thật của cả lớp.',
              'Hợp đồng bảo mật (NDA) hoặc dữ liệu khách hàng nơi bạn đang thực tập.',
            ],
          },
          {
            heading: 'Kỹ thuật ẩn danh hóa (Anonymization)',
            body: 'Muốn nhờ AI sửa CV hay kiểm tra đoạn dữ liệu? Hãy thay tên thật thành `[Họ tên]`, số điện thoại thành `[SĐT]`, tên công ty thành `Công ty A`, và số liệu thật thành số liệu minh họa trước khi gửi.',
          },
        ],
        realWorldExample: {
          title: 'Nhờ AI tóm tắt file Excel danh sách sinh viên',
          scenario:
            'Một cán bộ lớp định tải thẳng file Excel chứa đủ họ tên, mã số sinh viên, số điện thoại và địa chỉ của 80 bạn lên một chatbot miễn phí để lọc thống kê.',
          lessonLearned:
            'Hãy xóa các cột định danh cá nhân (họ tên, SĐT, địa chỉ) chỉ giữ lại cột mã ẩn danh và số liệu cần thống kê trước khi đưa cho AI.',
        },
        keyTakeaways: [
          'Không nhập mật khẩu, giấy tờ tùy thân, dữ liệu tài chính hay tài liệu mật vào chatbot AI.',
          'Luôn ẩn danh hóa dữ liệu cá nhân trước khi nhờ AI chỉnh sửa hoặc phân tích.',
          'Kiểm tra mục Cài đặt quyền riêng tư (tắt dùng lịch sử để huấn luyện nếu không muốn).',
        ],
        quickCheck: {
          question: 'Khi muốn nhờ chatbot AI góp ý cải thiện cấu trúc CV xin thực tập, cách làm nào an toàn nhất?',
          options: [
            'Tải nguyên bản PDF có đủ ảnh, số CCCD, địa chỉ nhà và số điện thoại',
            'Xóa hoặc thay thế các thông tin định danh (số điện thoại, địa chỉ, CCCD, email thật) bằng ký hiệu giữ chỗ trước khi dán',
            'Gửi kèm mật khẩu email để AI tự chỉnh sửa',
            'Chụp ảnh hai mặt thẻ sinh viên gửi kèm',
          ],
          correctIndex: 1,
          explanation:
            'Ẩn danh hóa giúp bạn vẫn nhận được góp ý chất lượng về nội dung CV mà không tiết lộ dữ liệu cá nhân nhạy cảm.',
        },
      },
      {
        id: 'l7-3',
        chapterId: 'ch7',
        order: 3,
        title: 'Deepfake là gì và mối nguy tiềm ẩn?',
        durationMin: 11,
        summary: 'Hiểu công nghệ giả mạo khuôn mặt/giọng nói bằng AI và kịch bản gọi video mượn tiền.',
        diagram: 'ai-guardrails',
        sections: [
          {
            heading: 'Deepfake hoạt động ra sao?',
            body: 'Deepfake (ghép từ Deep Learning và Fake) là công nghệ sử dụng trí tuệ nhân tạo để tổng hợp hoặc ghép khuôn mặt, biểu cảm và giọng nói của một người vào video/âm thanh khác một cách chân thực. Chỉ cần vài chục giây video công khai trên mạng xã hội, kẻ xấu đã có thể bắt chước giọng nói hoặc diện mạo.',
          },
          {
            heading: 'Dấu hiệu nhận biết cuộc gọi/video Deepfake',
            body: 'Dù công nghệ ngày càng tinh vi, nhiều video giả vẫn lộ các bất thường:',
            bullets: [
              'Cuộc gọi rất ngắn (chỉ vài giây), hình ảnh mờ, giật lag, âm thanh hơi méo hoặc lệch nhịp môi.',
              'Viện lý do "sóng yếu, đang bận" để cúp máy nhanh rồi nhắn tin yêu cầu chuyển tiền gấp.',
              'Ánh sáng vùng mặt không khớp với cổ/nền, viền khuôn mặt nhòe khi nghiêng đầu.',
              'Không trả lời trôi chảy được các câu hỏi riêng tư giữa hai người.',
            ],
          },
        ],
        realWorldExample: {
          title: 'Cuộc gọi video 5 giây đòi chuyển tiền viện phí',
          scenario:
            'Phụ huynh nhận cuộc gọi video mờ thấy giống khuôn mặt con đang nói vội "Con gặp chuyện, chuyển gấp tiền vào số này" rồi mất kết nối ngay lập tức.',
          lessonLearned:
            'Hãy thống nhất một "mật khẩu gia đình" (một câu hỏi/từ khóa chỉ người thân biết) và luôn gọi lại vào số di động quen thuộc.',
        },
        keyTakeaways: [
          'Deepfake có thể giả mạo cả hình ảnh lẫn giọng nói từ video công khai trên mạng.',
          'Đề phòng cuộc gọi video ngắn, mờ, vội vã cúp máy rồi giục chuyển tiền.',
          'Đặt câu hỏi riêng tư / "mật khẩu gia đình" để xác minh danh tính người thân.',
        ],
        quickCheck: {
          question: 'Cách hiệu quả nhất để xác minh khi nghi ngờ cuộc gọi video từ người thân là Deepfake?',
          options: [
            'Chuyển khoản ngay vì thấy đúng khuôn mặt',
            'Chỉ nhìn kỹ màu áo người đó đang mặc',
            'Ngắt máy, gọi lại bằng số điện thoại thông thường và hỏi câu hỏi riêng tư chỉ hai người biết',
            'Nhắn tin hỏi lại ngay trên tài khoản lạ vừa gọi',
          ],
          correctIndex: 2,
          explanation:
            'Gọi lại qua kênh độc lập kết hợp câu hỏi riêng tư hoặc "mật khẩu gia đình" giúp phá vỡ hoàn toàn kịch bản giả mạo Deepfake.',
        },
      },
      {
        id: 'l7-4',
        chapterId: 'ch7',
        order: 4,
        title: 'Nhận diện nội dung giả mạo và tin giả',
        durationMin: 11,
        summary: 'Quy trình kiểm chứng hình ảnh, bài viết và tin tức do AI tạo ra hoặc cắt ghép trên mạng xã hội.',
        diagram: 'ai-guardrails',
        sections: [
          {
            heading: 'Áp dụng phương pháp SIFT để kiểm chứng nhanh',
            body: 'Trước khi tin hoặc chia sẻ một thông tin gây sốc, hãy dành 30 giây đi qua 4 bước SIFT:',
            bullets: [
              'Stop (Dừng lại): Kiềm chế cảm xúc phẫn nộ, sợ hãi hoặc hào hứng quá mức.',
              'Investigate the source (Kiểm tra nguồn): Ai đăng tải? Có phải cơ quan báo chí, trang chính thức của trường/bộ ngành không?',
              'Find better coverage (Tìm nguồn đối chiếu): Có từ 2–3 nguồn uy tín khác cùng đưa tin không?',
              'Trace claims (Truy ngược bản gốc): Tìm ảnh ngược (Reverse Image Search) hoặc kiểm tra ngày tháng gốc của sự kiện.',
            ],
          },
          {
            heading: 'Nhận diện nhanh ảnh do AI tạo',
            body: 'Chú ý các chi tiết nhỏ như bàn tay, chữ viết trên biển hiệu phía sau, phản chiếu trong gương/kính mắt, trang sức bất đối xứng hoặc bề mặt da quá mịn thiếu tự nhiên.',
          },
        ],
        realWorldExample: {
          title: 'Ảnh chụp màn hình "thông báo nghỉ học" lan truyền trong nhóm lớp',
          scenario:
            'Một bức ảnh văn bản có con dấu hơi mờ và phông chữ lệch lan truyền nhanh trong nhóm sinh viên, nhưng không xuất hiện trên website hay email chính thức của trường.',
          lessonLearned:
            'Luôn đối chiếu mọi thông báo quan trọng trên kênh chính thức (website, cổng đào tạo, fanpage xác thực) trước khi chia sẻ tiếp.',
        },
        keyTakeaways: [
          'Nhớ 4 bước SIFT: Dừng lại – Kiểm tra nguồn – Đối chiếu – Truy ngược gốc.',
          'Không chia sẻ thông tin chưa kiểm chứng vì bạn có thể vô tình tiếp tay cho tin giả.',
          'Quan sát chữ nền, bàn tay, ánh sáng và phản chiếu để phát hiện ảnh AI chỉnh sửa.',
        ],
        quickCheck: {
          question: 'Chữ "S" đầu tiên trong phương pháp kiểm chứng thông tin SIFT có nghĩa là gì?',
          options: [
            'Share (Chia sẻ ngay cho bạn bè)',
            'Stop (Dừng lại, kiểm soát cảm xúc trước khi tin hoặc chia sẻ)',
            'Save (Lưu ảnh về máy)',
            'Screenshot (Chụp màn hình)',
          ],
          correctIndex: 1,
          explanation:
            'Tin giả thường đánh vào cảm xúc mạnh. Dừng lại (Stop) giúp bạn chuyển từ phản ứng cảm tính sang kiểm chứng lý trí.',
        },
      },
      {
        id: 'l7-5',
        chapterId: 'ch7',
        order: 5,
        title: 'Sử dụng AI có trách nhiệm và đạo đức',
        durationMin: 11,
        summary: 'Nguyên tắc liêm chính học thuật, minh bạch khi dùng AI trong học tập và tôn trọng quyền riêng tư người khác.',
        diagram: 'ai-guardrails',
        sections: [
          {
            heading: 'Liêm chính học thuật trong kỷ nguyên AI',
            body: 'AI là người trợ lý gợi ý ý tưởng, giải thích khái niệm và hỗ trợ rà soát ngữ pháp — không phải công cụ làm bài hộ. Hãy tuân thủ quy định của từng môn học, minh bạch khi sử dụng AI hỗ trợ, và luôn tự chịu trách nhiệm về tính chính xác của bài nộp.',
          },
          {
            heading: '5 nguyên tắc sử dụng AI có trách nhiệm',
            body: 'Mỗi sinh viên hiện đại nên tuân thủ:',
            bullets: [
              'Minh bạch: không nhận sản phẩm sao chép nguyên văn từ AI là hoàn toàn do mình viết.',
              'Kiểm chứng: luôn đối chiếu số liệu, trích dẫn và kiến thức AI cung cấp.',
              'Tôn trọng quyền riêng tư: không tạo ảnh/giọng nói Deepfake hoặc chế giễu người khác khi chưa được phép.',
              'An toàn: không dùng AI để hỗ trợ hành vi lừa đảo, phát tán tin giả hay xâm phạm hệ thống.',
              'Tôn trọng bản quyền và sự đa dạng văn hóa.',
            ],
          },
        ],
        realWorldExample: {
          title: 'Dùng AI ôn thi đúng cách',
          scenario:
            'Thay vì bảo AI "viết giúp bài tiểu luận 2000 chữ", Hương dùng AI để lập dàn ý tham khảo, giải thích các thuật ngữ khó hiểu và tự tạo bộ câu hỏi trắc nghiệm ôn tập.',
          lessonLearned:
            'Khi bạn giữ vai trò chủ động, AI giúp bạn hiểu sâu và học nhanh hơn mà vẫn giữ trọn năng lực thật của bản thân.',
        },
        keyTakeaways: [
          'Dùng AI để học sâu hơn (gợi ý, giải thích, ôn tập), không dùng để gian lận.',
          'Bạn là người chịu trách nhiệm cuối cùng cho mọi nội dung mình nộp hoặc đăng tải.',
          'Không dùng công nghệ AI xâm phạm danh dự, hình ảnh hay quyền riêng tư của người khác.',
        ],
        quickCheck: {
          question: 'Cách sử dụng AI nào sau đây thể hiện tinh thần học tập có trách nhiệm?',
          options: [
            'Sao chép nguyên văn bài làm AI tạo ra và nộp mà không đọc lại',
            'Dùng ảnh bạn cùng lớp tạo video Deepfake trêu đùa đăng công khai',
            'Nhờ AI giải thích khái niệm khó, tạo câu hỏi ôn tập và tự kiểm chứng lại bằng giáo trình',
            'Dán toàn bộ dữ liệu khách hàng của công ty thực tập lên chatbot miễn phí',
          ],
          correctIndex: 2,
          explanation:
            'Sử dụng AI như gia sư hỗ trợ hiểu bài, kèm bước tự kiểm chứng kiến thức, là cách học chủ động và chuẩn mực đạo đức.',
        },
      },
    ],
  },
];
