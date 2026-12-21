import type { HandbookArticle } from './types';

export const HANDBOOK_ARTICLES: HandbookArticle[] = [
  {
    id: 'hb-1',
    title: 'Nhận diện 5 mẫu hình lừa đảo phổ biến nhắm vào sinh viên đại học',
    category: 'Cảnh báo lừa đảo',
    readMin: 5,
    summary:
      'Tổng hợp các kịch bản lừa đảo thường gặp từ giả danh cơ quan chức năng, mượn tiền qua mạng xã hội đến cộng tác viên chốt đơn online.',
    visual: {
      kind: 'image',
      src: '/src/assets/images/ch4_internet_phishing_1797485689265.jpg',
      alt: 'Nam sinh viên cẩn trọng kiểm tra tin nhắn trên điện thoại bên cạnh máy tính xách tay',
      focus: 'top',
    },
    sections: [
      {
        heading: 'Vì sao các kịch bản cũ vẫn tiếp tục phát huy tác dụng?',
        paragraphs: [
          'Kẻ lừa đảo liên tục đổi vỏ bọc (học bổng, việc làm thêm, phòng trọ, cuộc gọi công an, shipper), nhưng điểm chung cốt lõi vẫn là đánh vào hai cảm xúc mạnh: sự sợ hãi mất mát hoặc tâm lý vội vàng sợ bỏ lỡ cơ hội.',
        ],
      },
      {
        heading: '5 mẫu hình cần đặc biệt cảnh giác',
        paragraphs: ['Dưới đây là các mô típ sinh viên thường gặp nhất trong môi trường đại học:'],
        bullets: [
          'Giả danh cơ quan chức năng gọi điện đe dọa liên quan vụ án, yêu cầu giữ bí mật và cài tệp `.apk`.',
          'Việc nhẹ lương cao / chốt đơn online: trả lời nhỏ 1–2 lần đầu, sau đó yêu cầu nạp số tiền lớn để "mở khóa".',
          'Hack hoặc tạo tài khoản clone của bạn bè/người thân nhắn mượn tiền gấp vào tài khoản mang tên người lạ.',
          'Email hoặc SMS thông báo học bổng, khóa tài khoản kèm đường link yêu cầu nhập mật khẩu/OTP.',
          'Đặt cọc thuê phòng trọ, vé sự kiện giá rẻ bất thường khi chưa trực tiếp kiểm chứng.',
        ],
      },
    ],
    checklist: [
      'Không cài tệp `.apk` gửi qua tin nhắn cá nhân.',
      'Không cung cấp mã OTP, mật khẩu hay ảnh CCCD qua đường link lạ.',
      'Luôn xác minh qua kênh độc lập trước khi chuyển khoản.',
    ],
  },
  {
    id: 'hb-2',
    title: 'Cẩm nang bảo mật 10 phút dành cho tân sinh viên',
    category: 'Cẩm nang sinh viên',
    readMin: 4,
    summary:
      'Danh sách thiết lập nhanh giúp bạn khóa chặt email trường học, mạng xã hội, laptop và điện thoại ngay từ đầu học kỳ.',
    visual: {
      kind: 'image',
      src: '/src/assets/images/ch6_device_security_1797485694077.jpg',
      alt: 'Bàn học sinh viên với laptop, điện thoại và ổ cứng sao lưu dữ liệu được sắp xếp gọn gàng',
      focus: 'center',
    },
    sections: [
      {
        heading: 'Khởi đầu học kỳ mới bằng một lớp phòng vệ gọn nhẹ',
        paragraphs: [
          'Bạn không cần kiến thức chuyên sâu về CNTT để tự bảo vệ mình. Chỉ cần dành khoảng 10 phút thiết lập đúng một lần cho các tài khoản và thiết bị cốt lõi.',
        ],
        bullets: [
          'Phút 1–3: Đặt mật khẩu mạnh, riêng biệt cho email chính và email sinh viên; bật xác thực 2 yếu tố (MFA).',
          'Phút 4–5: Rà soát quyền riêng tư mạng xã hội (ẩn SĐT, ngày sinh, danh sách bạn bè, bật duyệt gắn thẻ).',
          'Phút 6–7: Bật khóa màn hình tự động, ẩn xem trước OTP trên màn hình khóa điện thoại và bật Find My Device.',
          'Phút 8–10: Lưu dấu trang (Bookmark) các cổng thông tin chính thức của trường và thiết lập đồng bộ đám mây cho thư mục học tập.',
        ],
      },
    ],
    checklist: [
      'Email gốc đã bật MFA và lưu mã dự phòng.',
      'Mạng xã hội đã bật phê duyệt gắn thẻ.',
      'Thư mục bài tập/khóa luận đã bật sao lưu tự động.',
    ],
  },
  {
    id: 'hb-3',
    title: 'Infographic: 5 dấu hiệu phát hiện email Phishing trong 10 giây',
    category: 'Infographic',
    readMin: 3,
    summary:
      'Sơ đồ trực quan hướng dẫn rà soát nhanh 5 vị trí trọng yếu trên một email trước khi nhấn vào bất kỳ liên kết nào.',
    visual: {
      kind: 'svg',
      variant: 'infographic-phishing',
      alt: 'Infographic minh họa 5 dấu hiệu nhận diện email lừa đảo',
    },
    infographicType: 'phishing-5-signs',
    sections: [
      {
        heading: 'Cách dùng sơ đồ này hằng ngày',
        paragraphs: [
          'Mỗi khi nhận một email mang tính bất ngờ (cảnh báo khóa tài khoản, hóa đơn lạ, học bổng bất ngờ), hãy dừng lại và đối chiếu theo thứ tự từ 1 đến 5. Chỉ cần xuất hiện 1–2 dấu hiệu đỏ, hãy tạm dừng và xác minh qua kênh chính thức.',
        ],
      },
    ],
  },
  {
    id: 'hb-4',
    title: 'So sánh các phương thức xác thực đa yếu tố: SMS, Authenticator và Passkey',
    category: 'Infographic',
    readMin: 4,
    summary:
      'Bảng đối chiếu trực quan mức độ an toàn, sự tiện lợi và khả năng chống phishing của ba hình thức MFA phổ biến.',
    visual: {
      kind: 'svg',
      variant: 'infographic-mfa',
      alt: 'Infographic so sánh SMS OTP, ứng dụng Authenticator và Passkey',
    },
    infographicType: 'mfa-comparison',
    sections: [
      {
        heading: 'Nên chọn phương thức nào cho từng nhóm tài khoản?',
        paragraphs: [
          'Có bất kỳ lớp MFA nào vẫn tốt hơn rất nhiều so với chỉ dùng mật khẩu. Với email chính và tài khoản ngân hàng, hãy ưu tiên nâng cấp từ SMS lên ứng dụng Authenticator hoặc Passkey ngay khi dịch vụ hỗ trợ.',
        ],
      },
    ],
  },
  {
    id: 'hb-5',
    title: 'Hướng dẫn đọc cấu trúc URL và phòng tránh mã QR giả mạo',
    category: 'Internet an toàn',
    readMin: 4,
    summary:
      'Cách tách phần giao thức, tên miền phụ, tên miền gốc và đường dẫn để không bao giờ bị đánh lừa bởi link giống thật.',
    visual: {
      kind: 'image',
      src: '/src/assets/images/ch3_personal_data_1797485690015.jpg',
      alt: 'Sinh viên kiểm tra thông tin và đường dẫn trực tuyến trên laptop tại thư viện',
      focus: 'top',
    },
    sections: [
      {
        heading: 'Cấu trúc 4 phần của một đường dẫn web',
        paragraphs: [
          'Xét ví dụ `https://daotao.university.edu.vn/lich-thi`: (1) `https://` là giao thức mã hóa, (2) `daotao` là tên miền phụ, (3) `university.edu.vn` là tên miền gốc thuộc tổ chức sở hữu, (4) `/lich-thi` là đường dẫn trang con.',
          'Kẻ xấu có thể tạo bất kỳ tên miền phụ nào miễn phí, nhưng không thể đăng ký tên miền gốc của tổ chức chính thức. Vì vậy hãy luôn nhìn vào phần nằm ngay trước dấu `/` đầu tiên.',
        ],
      },
      {
        heading: 'Thói quen an toàn với mã QR',
        paragraphs: ['Kiểm tra xem tem mã QR có bị dán đè không, đọc URL xem trước trên màn hình camera trước khi chạm mở, và đối chiếu đúng tên người nhận trước khi xác nhận chuyển khoản.'],
      },
    ],
  },
  {
    id: 'hb-6',
    title: 'Hiểu đúng về Passphrase và trình quản lý mật khẩu',
    category: 'Kiến thức bảo mật',
    readMin: 4,
    summary:
      'Vì sao mật khẩu dạng câu ngắn ngẫu nhiên vượt trội hơn chuỗi ký tự phức tạp khó nhớ, và cách bắt đầu dùng trình quản lý mật khẩu.',
    visual: {
      kind: 'image',
      src: '/src/assets/images/course_account_security_1797398458034.jpg',
      alt: 'Ổ khóa kim loại xanh navy, khóa bảo mật USB và điện thoại xác thực',
      focus: 'center',
    },
    sections: [
      {
        heading: 'Tư duy hiện đại về mật khẩu',
        paragraphs: [
          'Thay vì đặt mật khẩu ngắn 8 ký tự rồi phải cố đổi mỗi tháng (khiến người dùng chỉ đổi số cuối từ 1 thành 2), tiêu chuẩn hiện đại khuyến khích đặt cụm mật khẩu dài, độc nhất cho từng dịch vụ và chỉ đổi ngay khi có dấu hiệu rò rỉ hoặc xâm nhập.',
        ],
      },
    ],
  },
  {
    id: 'hb-7',
    title: 'Tổng quan xu hướng an toàn thông tin trong kỷ nguyên AI tạo sinh',
    category: 'Tin tức an ninh mạng',
    readMin: 5,
    summary:
      'Chuyên đề thường trực phân tích cách AI tạo sinh tác động đến phòng thủ lẫn nguy cơ tấn công (lừa đảo cá nhân hóa, Deepfake, bảo vệ dữ liệu).',
    visual: {
      kind: 'image',
      src: '/src/assets/images/ch7_ai_safety_1797485694191.jpg',
      alt: 'Hai sinh viên nghiên cứu và thảo luận về an toàn thông tin trong kỷ nguyên AI',
      focus: 'top',
    },
    sections: [
      {
        heading: 'Lưu ý về nội dung chuyên đề',
        paragraphs: [
          'Đây là bài viết tổng quan kiến thức thường trực (không phải bản tin sự kiện gắn ngày giả). Nội dung tập trung vào các xu hướng dài hạn đã được ghi nhận rộng rãi trong giáo dục an toàn thông tin.',
        ],
      },
      {
        heading: 'Ba chuyển dịch quan trọng sinh viên cần biết',
        paragraphs: ['Cùng với tốc độ phổ biến của các mô hình AI tạo sinh, bức tranh an toàn số thay đổi ở ba điểm lớn:'],
        bullets: [
          'Nội dung lừa đảo tự nhiên hơn: khó dựa đơn thuần vào lỗi chính tả để phát hiện phishing.',
          'Deepfake giọng nói và video ngày càng dễ tiếp cận: xác minh qua kênh độc lập và mật khẩu gia đình trở nên thiết yếu.',
          'Kỷ luật dữ liệu khi dùng AI: ẩn danh hóa thông tin cá nhân và tài liệu học tập/thực tập trước khi nhập vào chatbot công cộng.',
        ],
      },
    ],
  },
  {
    id: 'hb-8',
    title: 'An toàn thiết bị di động: Kiểm tra 6 quyền ứng dụng dễ bị lạm dụng',
    category: 'Kiến thức bảo mật',
    readMin: 4,
    summary:
      'Giải thích rõ ý nghĩa các quyền Camera, Micro, Vị trí, Danh bạ, Bộ nhớ và Trợ năng (Accessibility) trên smartphone.',
    visual: {
      kind: 'image',
      src: '/src/assets/images/ch5_social_media_1797485692970.jpg',
      alt: 'Hai sinh viên cùng rà soát cài đặt và quyền ứng dụng trên điện thoại di động',
      focus: 'top',
    },
    sections: [
      {
        heading: 'Vì sao quyền "Trợ năng" (Accessibility) đặc biệt nhạy cảm?',
        paragraphs: [
          'Quyền Trợ năng được thiết kế để hỗ trợ người khuyết tật đọc màn hình và điều khiển điện thoại. Nếu cấp nhầm cho ứng dụng độc hại, nó có thể đọc toàn bộ nội dung trên màn hình (kể cả mã OTP) và tự thực hiện thao tác chạm thay bạn.',
        ],
        bullets: [
          'Vị trí: chỉ bật "Khi dùng ứng dụng" cho bản đồ, đặt xe, giao đồ ăn.',
          'Camera & Micro: kiểm tra đèn chấm báo hiệu đang hoạt động ở góc màn hình.',
          'Danh bạ & Ảnh: chọn "Cho phép chọn ảnh cụ thể" thay vì mở toàn bộ thư viện khi không cần.',
        ],
      },
    ],
  },
];

export const HANDBOOK_CATEGORIES = [
  'Tất cả',
  'Cảnh báo lừa đảo',
  'Kiến thức bảo mật',
  'Internet an toàn',
  'Tin tức an ninh mạng',
  'Cẩm nang sinh viên',
  'Infographic',
] as const;
