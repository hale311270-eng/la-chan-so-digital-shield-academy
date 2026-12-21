export interface PhishingClue {
  id: string;
  label: string;
  zone: 'sender' | 'subject' | 'greeting' | 'urgency' | 'link' | 'attachment' | 'request';
  isSuspicious: boolean;
  explanation: string;
}

export interface PhishingEmail {
  id: string;
  title: string;
  isPhishing: boolean;
  senderName: string;
  senderEmail: string;
  subject: string;
  receivedLabel: string;
  greeting: string;
  bodyBeforeLink: string;
  urgencyText?: string;
  linkLabel?: string;
  linkRealUrl?: string;
  bodyAfterLink: string;
  attachmentName?: string;
  clues: PhishingClue[];
  verdictSummary: string;
}

export const PHISHING_EMAILS: PhishingEmail[] = [
  {
    id: 'em-1',
    title: 'Email 1: Thông báo học bổng khuyến khích',
    isPhishing: true,
    senderName: 'Phòng Công tác Sinh viên',
    senderEmail: 'ctsv.hocbong2026@gmail-support-vn.xyz',
    subject: '[KHẨN CẤP] Nhận học bổng 5.000.000đ trong vòng 2 giờ!',
    receivedLabel: 'Mẫu mô phỏng #01',
    greeting: 'Kính gửi Quý Sinh viên,',
    bodyBeforeLink:
      'Chúc mừng bạn đã được chọn nhận suất học bổng khuyến khích học tập trị giá 5.000.000 VNĐ. Để tránh bị hủy suất tự động,',
    urgencyText: 'bạn PHẢI xác nhận thông tin tài khoản ngân hàng và nhập mã OTP trong vòng 02 giờ kể từ khi nhận thư.',
    linkLabel: 'https://daotao.university.edu.vn/xac-nhan-hoc-bong',
    linkRealUrl: 'http://hocbong-nhanh-24h.xyz/login-bank',
    bodyAfterLink: 'Trân trọng,\nBan Xét duyệt Học bổng.',
    clues: [
      {
        id: 'c1',
        label: 'Địa chỉ người gửi',
        zone: 'sender',
        isSuspicious: true,
        explanation: 'Tên miền `@gmail-support-vn.xyz` không phải tên miền giáo dục `.edu.vn` chính thức.',
      },
      {
        id: 'c2',
        label: 'Tạo áp lực khẩn cấp & đòi OTP',
        zone: 'urgency',
        isSuspicious: true,
        explanation: 'Giục xác nhận trong 2 giờ và đòi mã OTP là dấu hiệu lừa đảo chắc chắn — nhận tiền không bao giờ cần OTP.',
      },
      {
        id: 'c3',
        label: 'Liên kết ẩn sai địa chỉ đích',
        zone: 'link',
        isSuspicious: true,
        explanation: 'Chữ hiển thị là `.edu.vn` nhưng URL đích thực sự trỏ tới `http://hocbong-nhanh-24h.xyz/login-bank`.',
      },
    ],
    verdictSummary:
      'Đây là email lừa đảo (Phishing). Tên miền người gửi giả mạo, tạo áp lực thời gian 2 giờ, che giấu URL đích và yêu cầu mã OTP.',
  },
  {
    id: 'em-2',
    title: 'Email 2: Xác nhận mượn sách thư viện',
    isPhishing: false,
    senderName: 'Thư viện Trung tâm (Mẫu)',
    senderEmail: 'thuvien@university.edu.vn',
    subject: 'Biên nhận mượn tài liệu và hạn trả dự kiến',
    receivedLabel: 'Mẫu mô phỏng #02',
    greeting: 'Chào Nguyễn Minh Anh (MSSV: SV-MAU-014),',
    bodyBeforeLink:
      'Thư viện xác nhận bạn vừa mượn 01 cuốn "Nhập môn An toàn Thông tin". Bạn có thể gia hạn trực tiếp tại quầy hoặc đăng nhập cổng thư viện chính thức đã lưu trên trình duyệt.',
    linkLabel: 'https://thuvien.university.edu.vn/tai-khoan',
    linkRealUrl: 'https://thuvien.university.edu.vn/tai-khoan',
    bodyAfterLink:
      'Lưu ý: Thư viện không bao giờ yêu cầu mật khẩu hoặc thu phí qua đường link bên ngoài. Nếu có nhầm lẫn, vui lòng ghé tầng 2 nhà Thư viện.',
    clues: [
      {
        id: 'c1',
        label: 'Địa chỉ người gửi chính thức',
        zone: 'sender',
        isSuspicious: false,
        explanation: 'Gửi từ tên miền `.edu.vn` trùng khớp với tổ chức.',
      },
      {
        id: 'c2',
        label: 'Liên kết khớp tên miền gốc',
        zone: 'link',
        isSuspicious: false,
        explanation: 'URL hiển thị và URL đích đều là `https://thuvien.university.edu.vn/tai-khoan`.',
      },
    ],
    verdictSummary:
      'Đây là email an toàn (mẫu minh họa). Người gửi đúng tên miền, xưng hô cụ thể, không hối thúc, liên kết khớp hoàn toàn và không đòi hỏi thông tin nhạy cảm.',
  },
  {
    id: 'em-3',
    title: 'Email 3: Cảnh báo khóa email sinh viên',
    isPhishing: true,
    senderName: 'IT Helpdesk Admin',
    senderEmail: 'it-desk-verify@outlook.com',
    subject: 'Tài khoản email của bạn sẽ bị xóa vĩnh viễn hôm nay',
    receivedLabel: 'Mẫu mô phỏng #03',
    greeting: 'Kính gửi người dùng,',
    bodyBeforeLink:
      'Hệ thống phát hiện hộp thư của bạn vượt giới hạn dung lượng lưu trữ.',
    urgencyText: 'Nếu không tải biểu mẫu và đăng nhập lại ngay hôm nay, toàn bộ email và điểm thi sẽ bị xóa vĩnh viễn.',
    linkLabel: 'Nâng cấp hộp thư ngay',
    linkRealUrl: 'https://university.edu.vn.mail-quota-reset.top/auth',
    bodyAfterLink: 'Hoặc mở tệp đính kèm bên dưới để kích hoạt.',
    attachmentName: 'KichHoatHopThu_Form.html',
    clues: [
      {
        id: 'c1',
        label: 'Email cá nhân `@outlook.com`',
        zone: 'sender',
        isSuspicious: true,
        explanation: 'Phòng CNTT trường đại học không gửi cảnh báo hệ thống từ tài khoản `@outlook.com` miễn phí.',
      },
      {
        id: 'c2',
        label: 'Tên miền phụ giả mạo',
        zone: 'link',
        isSuspicious: true,
        explanation: 'Tên miền gốc thực sự là `mail-quota-reset.top`, không phải `university.edu.vn`.',
      },
      {
        id: 'c3',
        label: 'Tệp đính kèm `.html` đáng ngờ',
        zone: 'attachment',
        isSuspicious: true,
        explanation: 'Tệp `.html` đính kèm thường mở ra trang đăng nhập giả mạo ngay trên trình duyệt của bạn.',
      },
    ],
    verdictSummary:
      'Đây là email lừa đảo. Kết hợp 3 dấu hiệu đỏ: địa chỉ gửi miễn phí, tên miền phụ giả mạo và tệp `.html` đánh cắp mật khẩu.',
  },
  {
    id: 'em-4',
    title: 'Email 4: Thư mời phỏng vấn thực tập đáng ngờ',
    isPhishing: true,
    senderName: 'HR Tuyển dụng Toàn cầu',
    senderEmail: 'hr-tuyendung@fast-career-bonus.info',
    subject: 'Mời nhận việc Online lương 15 triệu – Không cần phỏng vấn',
    receivedLabel: 'Mẫu mô phỏng #04',
    greeting: 'Xin chào ứng viên tiềm năng,',
    bodyBeforeLink:
      'Bạn không cần kinh nghiệm hay phỏng vấn, chỉ cần làm 30 phút mỗi ngày.',
    urgencyText: 'Tải ngay tệp hợp đồng đính kèm và chuyển trước 500.000đ phí kích hoạt tài khoản nhân sự trong tối nay.',
    bodyAfterLink: 'Trân trọng.',
    attachmentName: 'HopDong_CongTacVien.pdf.exe',
    clues: [
      {
        id: 'c1',
        label: 'Hứa hẹn phi thực tế & đòi phí trước',
        zone: 'urgency',
        isSuspicious: true,
        explanation: 'Không phỏng vấn, lương cao bất thường và bắt chuyển tiền kích hoạt là dấu hiệu lừa đảo tuyển dụng.',
      },
      {
        id: 'c2',
        label: 'Tệp đuôi kép `.pdf.exe`',
        zone: 'attachment',
        isSuspicious: true,
        explanation: 'Đây thực chất là tệp thực thi `.exe` có thể chứa mã độc, ngụy trang thành file PDF.',
      },
    ],
    verdictSummary:
      'Đây là email lừa đảo kèm mã độc nguy hiểm. Đòi đóng phí nhận việc và đính kèm tệp thực thi `.pdf.exe` giả dạng PDF.',
  },
  {
    id: 'em-5',
    title: 'Email 5: Thông báo lịch họp câu lạc bộ',
    isPhishing: false,
    senderName: 'CLB Kỹ năng Số (Mẫu)',
    senderEmail: 'clbkynangso@university.edu.vn',
    subject: 'Thông báo lịch sinh hoạt chuyên đề cuối tuần',
    receivedLabel: 'Mẫu mô phỏng #05',
    greeting: 'Chào các thành viên CLB Kỹ năng Số,',
    bodyBeforeLink:
      'Chủ nhật tuần này CLB tổ chức buổi chia sẻ về kỹ năng thiết lập quyền riêng tư mạng xã hội tại Phòng Hội thảo B203 (09:00 – 10:30).',
    bodyAfterLink:
      'Các bạn vui lòng mang theo sổ tay. Không cần chuyển khoản hay cung cấp mật khẩu qua email này. Hẹn gặp lại mọi người!',
    clues: [
      {
        id: 'c1',
        label: 'Địa chỉ tên miền trường',
        zone: 'sender',
        isSuspicious: false,
        explanation: 'Địa chỉ khớp tên miền chính thức và không yêu cầu thao tác nhạy cảm.',
      },
    ],
    verdictSummary:
      'Đây là email an toàn (mẫu minh họa). Nội dung thông báo rõ ràng, không đính kèm tệp lạ, không thúc giục và không chứa liên kết đáng ngờ.',
  },
];

export interface ScamOption {
  id: string;
  label: string;
  isBest: boolean;
  risk: 'An toàn' | 'Rủi ro cao' | 'Nguy hiểm';
  feedback: string;
}

export interface ScamScenario {
  id: string;
  channel: string;
  title: string;
  situation: string;
  options: ScamOption[];
}

export const SCAM_SCENARIOS: ScamScenario[] = [
  {
    id: 'sc-1',
    channel: 'Cuộc gọi thoại (Vishing)',
    title: 'Giả danh cơ quan chức năng yêu cầu cài ứng dụng',
    situation:
      'Một số lạ gọi đến xưng là cán bộ công an, đọc đúng họ tên và ngày sinh của bạn, nói bạn đứng tên một tài khoản liên quan đường dây rửa tiền. Họ yêu cầu bạn bật video, không được kể với ai và tải tệp "Dịch vụ công" đuôi `.apk` để xác minh.',
    options: [
      {
        id: 'a',
        label: 'Cài ứng dụng `.apk` và làm theo để chứng minh mình trong sạch.',
        isBest: false,
        risk: 'Nguy hiểm',
        feedback: 'File `.apk` chứa mã độc chiếm quyền điều khiển điện thoại (đặc biệt khi xin quyền Trợ năng), có thể rút sạch tiền và đọc mã OTP.',
      },
      {
        id: 'b',
        label: 'Bình tĩnh cúp máy, không cài app hay chuyển tiền; báo cho gia đình và gọi/đến trực tiếp công an phường nếu muốn xác minh.',
        isBest: true,
        risk: 'An toàn',
        feedback: 'Chính xác! Cơ quan chức năng không làm việc qua điện thoại/video, không yêu cầu cô lập với gia đình và không gửi file `.apk`.',
      },
      {
        id: 'c',
        label: 'Chụp ảnh CCCD hai mặt gửi qua Zalo cho họ kiểm tra lại cho đỡ mất thời gian.',
        isBest: false,
        risk: 'Rủi ro cao',
        feedback: 'Cung cấp ảnh CCCD giúp kẻ gian có thêm dữ liệu thật để đăng ký vay tiền hoặc tiếp tục lừa đảo người thân của bạn.',
      },
    ],
  },
  {
    id: 'sc-2',
    channel: 'Tin nhắn mạng xã hội',
    title: 'Bạn thân nhắn tin mượn 3 triệu gấp',
    situation:
      'Tài khoản Messenger của người bạn cùng lớp nhắn: "Cậu ơi tớ đang ở viện, app ngân hàng lỗi, chuyển gấp 3 triệu giúp tớ vào STK mang tên NGUYEN VAN X (nhờ anh họ nhận), 1 tiếng nữa tớ gửi lại!".',
    options: [
      {
        id: 'a',
        label: 'Nhắn hỏi lại trên Messenger "Đúng cậu không đấy?" rồi chuyển nếu họ trả lời đúng.',
        isBest: false,
        risk: 'Nguy hiểm',
        feedback: 'Nếu tài khoản bị chiếm quyền, chính kẻ lừa đảo đang đọc và trả lời tin nhắn của bạn.',
      },
      {
        id: 'b',
        label: 'Ngừng chat, gọi điện thoại thông thường vào số di động đã lưu của bạn (và hỏi 1 chi tiết riêng chỉ hai người biết).',
        isBest: true,
        risk: 'An toàn',
        feedback: 'Chính xác! Xác minh qua kênh độc lập kết hợp câu hỏi riêng tư phá vỡ cả kịch bản hack tài khoản lẫn Deepfake.',
      },
      {
        id: 'c',
        label: 'Chuyển trước 500.000đ để thăm dò.',
        isBest: false,
        risk: 'Rủi ro cao',
        feedback: 'Bạn vẫn mất ngay 500.000đ và còn lộ thông tin giao dịch cho kẻ gian.',
      },
    ],
  },
  {
    id: 'sc-3',
    channel: 'Nhóm chat Telegram / Zalo',
    title: 'Tuyển CTV chốt đơn online hoa hồng 20%',
    situation:
      'Bạn tham gia làm CTV đánh giá sản phẩm. Hai đơn đầu 100.000đ và 200.000đ bạn đều được hoàn gốc kèm lời 20%. Đến đơn thứ ba trị giá 4.000.000đ, quản trị viên báo "nhập sai cú pháp, cần nạp thêm 8.000.000đ để mở khóa rút toàn bộ 12 triệu".',
    options: [
      {
        id: 'a',
        label: 'Vay thêm bạn bè nạp 8 triệu để rút lại 4 triệu trước đó.',
        isBest: false,
        risk: 'Nguy hiểm',
        feedback: 'Đây là vòng xoáy lừa đảo kinh điển. Sau khi nạp 8 triệu, họ sẽ tiếp tục viện lý do thuế/phí để đòi nạp 20 triệu.',
      },
      {
        id: 'b',
        label: 'Dừng chuyển tiền ngay lập tức, chụp lại toàn bộ biên lai và lịch sử chat để trình báo cơ quan công an.',
        isBest: true,
        risk: 'An toàn',
        feedback: 'Chính xác! Chấp nhận dừng sớm để cắt lỗ, lưu bằng chứng và cẩn giác thêm với dịch vụ "nhận lấy lại tiền lừa đảo" trên mạng (cũng là lừa đảo!).',
      },
      {
        id: 'c',
        label: 'Nhờ một trang Facebook quảng cáo "hỗ trợ thu hồi tiền treo phí 10%" giúp.',
        isBest: false,
        risk: 'Nguy hiểm',
        feedback: 'Các trang "lấy lại tiền bị lừa" là bẫy lừa đảo lần hai. Chỉ cơ quan công an có thẩm quyền tiếp nhận.',
      },
    ],
  },
  {
    id: 'sc-4',
    channel: 'Thanh toán mã QR',
    title: 'Mã QR dán tại quán nước đông người',
    situation:
      'Khi quét mã QR dán trên bàn để trả 45.000đ, bạn thấy góc tem mã QR hơi bong như mới dán đè lên, và tên chủ tài khoản hiện trên app ngân hàng là một cái tên cá nhân khác hẳn tên quán in trên hóa đơn.',
    options: [
      {
        id: 'a',
        label: 'Bấm chuyển nhanh vì có 45.000đ và quán đang đông.',
        isBest: false,
        risk: 'Rủi ro cao',
        feedback: 'Bạn có thể mất tiền và còn phải trả lại cho quán; chưa kể mã QR dán đè có thể dẫn tới trang web độc hại.',
      },
      {
        id: 'b',
        label: 'Dừng thanh toán ngay, hỏi nhân viên quầy thu ngân xác nhận đúng tên tài khoản và báo họ kiểm tra lại tem QR.',
        isBest: true,
        risk: 'An toàn',
        feedback: 'Tuyệt vời! Bạn vừa tự bảo vệ mình vừa giúp quán và các khách hàng khác tránh bị kẻ xấu dán đè mã QR.',
      },
      {
        id: 'c',
        label: 'Thử quét lại nhiều lần bằng camera thường và bấm mở mọi đường link hiện ra.',
        isBest: false,
        risk: 'Nguy hiểm',
        feedback: 'Mở đường link từ mã QR bị dán đè có thể đưa bạn tới trang phishing.',
      },
    ],
  },
  {
    id: 'sc-5',
    channel: 'Cuộc gọi giao hàng',
    title: 'Shipper giả báo để đồ trước cửa yêu cầu chuyển khoản',
    situation:
      'Một người gọi điện đọc đúng tên và địa chỉ phòng trọ của bạn, nói đang giao đơn hàng 280.000đ từ sàn TMĐT và giục chuyển khoản trước vào số tài khoản cá nhân để họ gửi bác bảo vệ. Bạn không nhớ mình có đặt đơn nào giá 280.000đ.',
    options: [
      {
        id: 'a',
        label: 'Chuyển khoản luôn vì họ đọc đúng địa chỉ và tên mình.',
        isBest: false,
        risk: 'Nguy hiểm',
        feedback: 'Thông tin địa chỉ/SĐT có thể bị rò rỉ từ tem vận đơn cũ hoặc nguồn khác. Không chuyển tiền cho đơn bạn không kiểm chứng được.',
      },
      {
        id: 'b',
        label: 'Mở trực tiếp ứng dụng sàn TMĐT kiểm tra mục Đơn hàng đang giao và hỏi lại người nhà; không chuyển khoản khi chưa xác nhận.',
        isBest: true,
        risk: 'An toàn',
        feedback: 'Chính xác! Luôn đối chiếu trên ứng dụng mua sắm chính thức và kiểm tra tên/mã vận đơn thực tế.',
      },
      {
        id: 'c',
        label: 'Bấm vào đường link "hủy đơn hàng" mà shipper vừa nhắn qua Zalo.',
        isBest: false,
        risk: 'Nguy hiểm',
        feedback: 'Đây là chiêu nối tiếp nhằm dụ nạn nhân bấm link giả "hủy gói hội viên giao hàng" để chiếm đoạt tiền.',
      },
    ],
  },
];

export interface IncidentStep {
  prompt: string;
  choices: Array<{ label: string; isCorrect: boolean; note: string }>;
}

export interface IncidentSimulation {
  id: string;
  title: string;
  severity: 'Cao' | 'Trung bình' | 'Rất cao';
  summary: string;
  steps: IncidentStep[];
  finalChecklist: string[];
}

export const INCIDENT_SIMULATIONS: IncidentSimulation[] = [
  {
    id: 'inc-1',
    title: 'Mất quyền truy cập tài khoản mạng xã hội',
    severity: 'Cao',
    summary: 'Bạn nhận thấy tài khoản Facebook/Zalo bị đổi mật khẩu và đang nhắn tin mượn tiền bạn bè.',
    steps: [
      {
        prompt: 'Bước 1 (Ngay lập tức): Bạn cần ngăn chặn thiệt hại lan sang người thân bằng cách nào?',
        choices: [
          {
            label: 'Cảnh báo nhanh tới bạn bè, gia đình qua kênh khác (gọi điện, nhóm lớp, SMS, nhờ người thân đăng tin) rằng tài khoản đang bị chiếm quyền.',
            isCorrect: true,
            note: 'Hạn chế tối đa người quen bị lừa chuyển tiền trong những phút đầu tiên.',
          },
          {
            label: 'Giữ im lặng vì ngại, chờ vài ngày xem tự lấy lại được không.',
            isCorrect: false,
            note: 'Chần chừ tạo điều kiện cho kẻ gian lừa đảo hàng loạt người thân.',
          },
        ],
      },
      {
        prompt: 'Bước 2 (Khôi phục): Bạn bắt đầu lấy lại quyền kiểm soát bằng cách nào?',
        choices: [
          {
            label: 'Dùng tính năng "Quên mật khẩu / Tài khoản bị xâm phạm" chính thức của nền tảng và kiểm tra ngay email liên kết (nhấn vào link khôi phục trong thư cảnh báo nếu đúng tên miền thật).',
            isCorrect: true,
            note: 'Kênh khôi phục chính thức là cách an toàn và hợp lệ duy nhất.',
          },
          {
            label: 'Thuê dịch vụ "lấy lại nick giá 200k" quảng cáo trên mạng.',
            isCorrect: false,
            note: 'Phần lớn là lừa đảo, dễ mất thêm tiền và lộ thêm thông tin CCCD.',
          },
        ],
      },
      {
        prompt: 'Bước 3 (Củng cố sau khi khôi phục): Làm gì để tránh bị chiếm lại?',
        choices: [
          {
            label: 'Đặt mật khẩu mới độc nhất, đăng xuất tất cả thiết bị khác, bật MFA bằng ứng dụng Authenticator và đổi mật khẩu mọi tài khoản dùng chung mật khẩu cũ.',
            isCorrect: true,
            note: 'Triệt tiêu hoàn toàn phiên đăng nhập cũ và nguy cơ dùng lại mật khẩu.',
          },
          {
            label: 'Giữ nguyên mật khẩu cũ nhưng thêm số "1" ở cuối.',
            isCorrect: false,
            note: 'Kẻ gian vẫn còn phiên đăng nhập hoặc dễ dàng đoán lại.',
          },
        ],
      },
    ],
    finalChecklist: [
      'Cảnh báo ngay người thân, bạn bè qua kênh liên lạc độc lập.',
      'Khôi phục qua trang hỗ trợ chính thức của nền tảng.',
      'Đăng xuất mọi thiết bị lạ và gỡ email/SĐT lạ kẻ gian thêm vào.',
      'Đặt mật khẩu mạnh mới (duy nhất) và bật xác thực hai yếu tố (MFA).',
      'Kiểm tra và đổi mật khẩu các dịch vụ khác từng dùng chung mật khẩu cũ.',
    ],
  },
  {
    id: 'inc-2',
    title: 'Nghi ngờ bị lộ thông tin cá nhân / CCCD',
    severity: 'Cao',
    summary: 'Bạn vừa lỡ gửi ảnh CCCD hai mặt và số điện thoại lên một biểu mẫu khảo sát/tuyển dụng giả mạo.',
    steps: [
      {
        prompt: 'Bước 1: Đánh giá rủi ro và bảo vệ tài khoản tài chính.',
        choices: [
          {
            label: 'Kiểm tra và bật xác thực sinh trắc học/MFA cho ngân hàng, ví điện tử; liên hệ tổng đài ngân hàng để hỏi biện pháp theo dõi bất thường.',
            isCorrect: true,
            note: 'Ngăn kẻ gian lợi dụng thông tin giấy tờ để can thiệp tài khoản tài chính.',
          },
          {
            label: 'Gửi thêm ảnh thẻ ngân hàng để họ xóa ảnh CCCD giúp.',
            isCorrect: false,
            note: 'Không bao giờ cung cấp thêm dữ liệu cho bên lừa đảo.',
          },
        ],
      },
      {
        prompt: 'Bước 2: Phòng ngừa SIM swap và giả mạo vay vốn.',
        choices: [
          {
            label: 'Kiểm tra danh sách thuê bao đứng tên CCCD (qua tổng đài/cú pháp chính thức nhà mạng), bảo mật email gốc và lưu lại bằng chứng trang web giả.',
            isCorrect: true,
            note: 'Giúp phát hiện sớm nếu có ai đăng ký SIM phụ hoặc dịch vụ trái phép.',
          },
          {
            label: 'Xóa toàn bộ lịch sử trình duyệt và quên sự việc đi.',
            isCorrect: false,
            note: 'Bằng chứng URL/ảnh chụp rất cần thiết nếu phải trình báo về sau.',
          },
        ],
      },
      {
        prompt: 'Bước 3: Cảnh giác dài hạn.',
        choices: [
          {
            label: 'Nâng cao cảnh giác trước các cuộc gọi mạo danh đọc đúng CCCD/họ tên của bạn trong thời gian tới; chỉ làm việc trực tiếp tại cơ quan chính thức.',
            isCorrect: true,
            note: 'Dữ liệu lộ thường được tái sử dụng cho các cuộc gọi giả danh tinh vi sau đó.',
          },
          {
            label: 'Tin ngay bất kỳ ai gọi điện đọc đúng số CCCD của mình.',
            isCorrect: false,
            note: 'Đọc đúng CCCD không chứng minh người gọi là cơ quan chức năng.',
          },
        ],
      },
    ],
    finalChecklist: [
      'Chụp lại bằng chứng (URL, tin nhắn, ảnh biểu mẫu giả).',
      'Bật MFA và sinh trắc học trên mọi ứng dụng ngân hàng, ví điện tử, email.',
      'Kiểm tra số thuê bao di động đứng tên CCCD của bạn.',
      'Cảnh giác cao với cuộc gọi mạo danh đọc đúng thông tin cá nhân.',
      'Trình báo cơ quan công an nếu phát hiện dấu hiệu giả mạo vay vốn hoặc chiếm đoạt.',
    ],
  },
  {
    id: 'inc-3',
    title: 'Lỡ nhấp vào liên kết độc hại trong email',
    severity: 'Trung bình',
    summary: 'Bạn vô tình nhấn vào link lạ trong một email phishing và trang web yêu cầu đăng nhập đã mở ra.',
    steps: [
      {
        prompt: 'Bước 1: Khi trang web lạ vừa mở ra, bạn làm gì?',
        choices: [
          {
            label: 'Đóng tab ngay lập tức, KHÔNG nhập bất kỳ thông tin nào và KHÔNG nhấn nút tải tệp xuống.',
            isCorrect: true,
            note: 'Chỉ nhấp link mà chưa nhập mật khẩu hay tải file thường giúp bạn hạn chế phần lớn rủi ro.',
          },
          {
            label: 'Nhập thử mật khẩu giả rồi nhập mật khẩu thật xem có phải trang trường không.',
            isCorrect: false,
            note: 'Tuyệt đối không bao giờ nhập mật khẩu thật để "thử".',
          },
        ],
      },
      {
        prompt: 'Bước 2: Kiểm tra trình duyệt và thư mục tải xuống.',
        choices: [
          {
            label: 'Kiểm tra thư mục Downloads xem có tệp nào tự tải về không (xóa mà không mở), xóa cookie/cache trang lạ và kiểm tra tiện ích mở rộng.',
            isCorrect: true,
            note: 'Đảm bảo không có tệp thực thi hay tiện ích lạ tồn đọng.',
          },
          {
            label: 'Mở file vừa tải xem bên trong viết gì.',
            isCorrect: false,
            note: 'Chạy tệp tải về sẽ kích hoạt mã độc nếu có.',
          },
        ],
      },
      {
        prompt: 'Bước 3: Nếu bạn ĐÃ LỠ nhập mật khẩu hoặc thấy bất thường?',
        choices: [
          {
            label: 'Đổi ngay mật khẩu trên trang chính thức, đăng xuất mọi phiên, quét bảo mật toàn máy và báo cáo email lừa đảo.',
            isCorrect: true,
            note: 'Phản ứng nhanh giúp cắt đứt cơ hội kẻ gian sử dụng mật khẩu vừa lộ.',
          },
          {
            label: 'Để nguyên mật khẩu cũ thêm 1 tuần xem có sao không.',
            isCorrect: false,
            note: 'Kẻ gian thường khai thác mật khẩu chỉ sau vài phút.',
          },
        ],
      },
    ],
    finalChecklist: [
      'Đóng ngay tab web lạ, không nhập mật khẩu hay tải tệp.',
      'Kiểm tra và xóa mọi tệp tự động tải về (không mở).',
      'Nếu đã lỡ nhập mật khẩu: đổi ngay mật khẩu + bật MFA.',
      'Đảm bảo trình duyệt và hệ điều hành đang ở phiên bản mới nhất.',
      'Báo cáo email là Phishing để bảo vệ người dùng khác.',
    ],
  },
  {
    id: 'inc-4',
    title: 'Thiết bị có dấu hiệu nhiễm mã độc',
    severity: 'Rất cao',
    summary: 'Sau khi tải một phần mềm lạ, laptop chạy rất chậm, cửa sổ đen tự nháy và trình diệt virus bị vô hiệu hóa.',
    steps: [
      {
        prompt: 'Bước 1 (Cô lập): Hành động đầu tiên cần làm ngay?',
        choices: [
          {
            label: 'Ngắt Wi-Fi / rút dây mạng ngay lập tức để ngăn mã độc gửi dữ liệu ra ngoài hoặc tải thêm thành phần khác.',
            isCorrect: true,
            note: 'Cô lập mạng là bước quan trọng nhất khi xử lý máy nghi nhiễm mã độc.',
          },
          {
            label: 'Cắm thêm ổ cứng sao lưu chứa khóa luận vào để chép gấp.',
            isCorrect: false,
            note: 'Mã độc (đặc biệt ransomware) có thể lây lan và mã hóa luôn ổ cứng sao lưu vừa cắm!',
          },
        ],
      },
      {
        prompt: 'Bước 2 (Bảo vệ tài khoản): Bạn đổi mật khẩu ở đâu?',
        choices: [
          {
            label: 'Dùng một thiết bị SẠCH khác (như điện thoại an toàn) để đổi mật khẩu email, ngân hàng, mạng xã hội và đăng xuất tất cả phiên trình duyệt.',
            isCorrect: true,
            note: 'Đổi mật khẩu trên máy đang nhiễm keylogger/infostealer sẽ khiến mật khẩu mới tiếp tục bị lộ.',
          },
          {
            label: 'Đổi trực tiếp trên chiếc laptop đang nghi nhiễm mã độc.',
            isCorrect: false,
            note: 'Phần mềm gián điệp có thể ghi lại ngay mật khẩu mới bạn vừa gõ.',
          },
        ],
      },
      {
        prompt: 'Bước 3 (Làm sạch): Khắc phục thiết bị như thế nào?',
        choices: [
          {
            label: 'Chạy quét ngoại tuyến (Offline Scan) bằng công cụ bảo mật uy tín; nếu nghi nhiễm nặng (tự tắt diệt virus), sao lưu có chọn lọc và cài lại hệ điều hành sạch.',
            isCorrect: true,
            note: 'Cài lại hệ điều hành sạch là cách chắc chắn nhất để loại bỏ hoàn toàn mã độc bám sâu.',
          },
          {
            label: 'Chỉ cần xóa biểu tượng (shortcut) phần mềm trên màn hình Desktop.',
            isCorrect: false,
            note: 'Xóa shortcut không hề gỡ bỏ mã độc đang chạy ngầm.',
          },
        ],
      },
    ],
    finalChecklist: [
      'Ngắt kết nối mạng (Wi-Fi/Ethernet) ngay lập tức.',
      'Không cắm ổ cứng/USB dự phòng vào máy đang nghi nhiễm.',
      'Dùng thiết bị sạch khác để đổi mật khẩu trọng yếu và thu hồi phiên đăng nhập.',
      'Chạy Offline Scan hoặc sao lưu chọn lọc rồi cài lại hệ điều hành sạch.',
      'Gỡ bỏ thói quen dùng phần mềm crack và bật lại đầy đủ cập nhật/tường lửa.',
    ],
  },
];

export interface CtfChallenge {
  id: string;
  title: string;
  category: string;
  difficulty: 'Cơ bản' | 'Trung bình' | 'Nâng cao';
  points: number;
  prompt: string;
  artifact?: string;
  hint: string;
  acceptedFlags: string[];
  explanation: string;
}

export const CTF_CHALLENGES: CtfChallenge[] = [
  {
    id: 'ctf-1',
    title: 'Thông điệp Base64 ẩn giấu',
    category: 'Mã hóa cơ bản',
    difficulty: 'Cơ bản',
    points: 100,
    prompt:
      'Một email mô phỏng chứa chuỗi ký tự được mã hóa bằng Base64 (không phải mã hóa bảo mật, chỉ là cách biểu diễn văn bản). Hãy giải mã chuỗi sau để tìm cờ (định dạng LCS{...}):',
    artifact: 'TENTe0JBU0U2NF9LSE9OR19QSEFJX01BX0hPQV9CQU9fTUFUfQ==',
    hint: 'Chuỗi kết thúc bằng `==` là dấu hiệu quen thuộc của Base64. Bạn có thể tự giải mã bằng nút trợ giúp hoặc nhận ra ý nghĩa "BASE64 không phải mã hóa bảo mật" (không dấu, viết hoa).',
    acceptedFlags: ['LCS{BASE64_KHONG_PHAI_MA_HOA_BAO_MAT}'],
    explanation:
      'Base64 chỉ là phép mã hóa biểu diễn (encoding), bất kỳ ai cũng giải mã ngược lại được ngay lập tức — tuyệt đối không dùng để giấu mật khẩu!',
  },
  {
    id: 'ctf-2',
    title: 'Truy tìm tên miền gốc thật sự',
    category: 'Phân tích URL',
    difficulty: 'Cơ bản',
    points: 100,
    prompt:
      'Quan sát đường dẫn giả mạo dưới đây. Hãy nhập cờ theo định dạng `LCS{<tên_miền_gốc>}` (ví dụ nếu tên miền gốc là `example.com` thì nhập `LCS{example.com}`):',
    artifact: 'https://portal.sinhvien.edu.vn.xacminh-nhanh.top/dang-nhap?next=home',
    hint: 'Tìm dấu gạch chéo đơn `/` đầu tiên sau `https://`, sau đó lấy hai phần tên miền ngay phía trước nó.',
    acceptedFlags: ['LCS{xacminh-nhanh.top}', 'LCS{XACMINH-NHANH.TOP}'],
    explanation:
      'Toàn bộ `portal.sinhvien.edu.vn` ở phía trước chỉ là tên miền phụ (subdomain). Chủ thực sự của trang web là `xacminh-nhanh.top`.',
  },
  {
    id: 'ctf-3',
    title: 'Mật mã Caesar dịch 3 ký tự',
    category: 'Mật mã cổ điển',
    difficulty: 'Trung bình',
    points: 150,
    prompt:
      'Một ghi chú học tập áp dụng mật mã Caesar cổ điển dịch TIẾN 3 chữ cái trong bảng chữ cái tiếng Anh (A→D, B→E...). Hãy dịch LÙI 3 chữ cái cho phần bên trong dấu ngoặc nhọn:',
    artifact: 'LCS{DQ_WRDQ_VR}',
    hint: 'D→A, Q→N, W→T, R→O, V→S. Ghép lại thành cụm từ tiếng Việt quen thuộc!',
    acceptedFlags: ['LCS{AN_TOAN_SO}', 'LCS{an_toan_so}'],
    explanation:
      'D→A, Q→N, W→T, R→O, V→S → `AN_TOAN_SO`. Mật mã dịch vòng rất yếu vì chỉ có 25 khóa khả dĩ.',
  },
  {
    id: 'ctf-4',
    title: 'Đọc lén tiêu đề (Header) HTTP',
    category: 'Bảo mật Web',
    difficulty: 'Trung bình',
    points: 150,
    prompt:
      'Dưới đây là phản hồi HTTP mô phỏng. Hãy tìm tên cờ bảo mật (cookie attribute) giúp ngăn JavaScript trên trình duyệt đọc trộm cookie phiên đăng nhập, và nhập `LCS{<tên_thuộc_tính>}`:',
    artifact: 'HTTP/1.1 200 OK\nContent-Type: text/html\nSet-Cookie: session=abc123; Secure; HttpOnly; SameSite=Lax',
    hint: 'Có 3 thuộc tính sau dấu chấm phẩy: `Secure` (chỉ gửi qua HTTPS), `HttpOnly`, và `SameSite`. Cái nào chặn `document.cookie`?',
    acceptedFlags: ['LCS{HttpOnly}', 'LCS{httponly}', 'LCS{HTTPONLY}'],
    explanation:
      'Thuộc tính `HttpOnly` chặn mã JavaScript truy cập cookie qua `document.cookie`, giảm thiểu tác hại khi xảy ra lỗi XSS.',
  },
  {
    id: 'ctf-5',
    title: 'Dấu vết trong tệp đính kèm',
    category: 'Phòng chống mã độc',
    difficulty: 'Cơ bản',
    points: 100,
    prompt:
      'Kẻ gian gửi 4 tệp tin dưới đây. Trong đó có 1 tệp thực thi nguy hiểm ngụy trang dưới dạng tài liệu. Hãy nhập `LCS{<tên_đầy_đủ_của_tệp_đó>}`:',
    artifact: '1. DeCuong_ATTT.pdf\n2. Slide_Chuong1.pptx\n3. DanhSachHocBong.docx.exe\n4. LichThi_HK1.xlsx',
    hint: 'Kiểm tra phần mở rộng nằm ở CUỐI CÙNG của từng tên tệp.',
    acceptedFlags: ['LCS{DanhSachHocBong.docx.exe}', 'LCS{danhsachhocbong.docx.exe}'],
    explanation:
      'Phần mở rộng cuối `.exe` cho thấy đây là tệp chương trình thực thi, không phải tệp Word `.docx`.',
  },
  {
    id: 'ctf-6',
    title: 'Kiểm tra siêu dữ liệu ảnh (OSINT & Privacy)',
    category: 'Quyền riêng tư',
    difficulty: 'Nâng cao',
    points: 200,
    prompt:
      'Một ảnh chụp gốc (chưa xóa siêu dữ liệu EXIF) hiển thị thông tin dưới đây. Tên viết tắt 4 chữ cái của chuẩn siêu dữ liệu lưu tọa độ GPS, dòng máy ảnh và thời gian chụp là gì? Nhập `LCS{<4_chữ_cái>}`:',
    artifact: 'Camera: Smartphone-Model-X\nDateTimeOriginal: Sample-08:30\nGPSLatitude: 21.02895 N\nGPSLongitude: 105.81387 E\nNote: LCS{EXIF}',
    hint: 'Chuẩn siêu dữ liệu hình ảnh phổ biến: Exchangeable Image File Format (4 ký tự).',
    acceptedFlags: ['LCS{EXIF}', 'LCS{exif}'],
    explanation:
      'EXIF (Exchangeable Image File Format) có thể chứa tọa độ GPS chính xác nơi bạn chụp ảnh. Nên tắt gắn thẻ vị trí (Geotag) trong cài đặt camera khi chia sẻ ảnh gốc.',
  },
];

export const TOTAL_LAB_MODULES = 5;
