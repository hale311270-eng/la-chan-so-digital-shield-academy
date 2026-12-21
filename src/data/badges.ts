import type { BadgeDef } from './types';

export const BADGES: BadgeDef[] = [
  {
    id: 'first-lesson',
    title: 'Khởi đầu an toàn',
    description: 'Hoàn thành bài học đầu tiên trên Lá Chắn Số.',
    requirement: 'Hoàn thành 1 bài học',
    tone: 'cyan',
  },
  {
    id: 'foundation-master',
    title: 'Nền tảng vững chắc',
    description: 'Hoàn thành toàn bộ Chương 1: Tổng quan về An toàn thông tin.',
    requirement: 'Hoàn thành 4/4 bài Chương 1',
    tone: 'navy',
  },
  {
    id: 'halfway-scholar',
    title: 'Học giả kiên trì',
    description: 'Chinh phục ít nhất một nửa kho bài học nền tảng.',
    requirement: 'Hoàn thành ≥ 16 bài học',
    tone: 'navy',
  },
  {
    id: 'phishing-hunter',
    title: 'Thợ săn Phishing',
    description: 'Hoàn thành mô-đun thực hành nhận diện email lừa đảo.',
    requirement: 'Hoàn thành Lab Email lừa đảo',
    tone: 'emerald',
  },
  {
    id: 'password-architect',
    title: 'Kiến trúc sư mật khẩu',
    description: 'Thực hành đánh giá và xây dựng cụm mật khẩu mạnh an toàn.',
    requirement: 'Hoàn thành Lab Kiểm tra mật khẩu',
    tone: 'cyan',
  },
  {
    id: 'lab-explorer',
    title: 'Chiến binh thực chiến',
    description: 'Trải nghiệm thành công ít nhất 3 mô-đun trong phòng thực hành.',
    requirement: 'Hoàn thành ≥ 3 phòng thực hành',
    tone: 'emerald',
  },
  {
    id: 'quiz-achiever',
    title: 'Vượt chuẩn đánh giá',
    description: 'Đạt từ 70% trở lên ở một bài kiểm tra kiến thức.',
    requirement: 'Đạt ≥ 70% ở 1 bài kiểm tra',
    tone: 'amber',
  },
  {
    id: 'digital-shield-grad',
    title: 'Đại sứ Lá Chắn Số',
    description: 'Đạt bài thi cuối khóa từ 70% trở lên và sẵn sàng bảo vệ cộng đồng.',
    requirement: 'Đạt ≥ 70% Bài thi cuối khóa',
    tone: 'amber',
  },
];
