export interface TimelineMilestone {
  id: string;
  year: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
  chapterLabel: string;
}

export const timelineData: TimelineMilestone[] = [
  {
    id: 'milestone-2023',
    year: '2023',
    title: 'Khởi Đầu Hành Trình',
    subtitle: 'Những Bước Chân Đầu Tiên Tại Cơ Sở 1 · Võ Oanh',
    description:
      'Đặt chân vào Trường Đại học Giao thông Vận tải TP.HCM với vai trò tân sinh viên ngành Công nghệ Thông tin (Khóa 2023–2027)—mang theo sự tò mò, những dòng code đầu đời và bao ước mơ tuổi hai mươi.',
    image: '/assets/images/memory-01.jpg',
    imageAlt: 'Mái vòm đá ngập nắng sớm đánh dấu ngày đầu nhập học',
    chapterLabel: 'Chương I',
  },
  {
    id: 'milestone-2024',
    year: '2024',
    title: 'Những Người Bạn Mới, Kỷ Niệm Mới',
    subtitle: 'Đồng Hành Qua Từng Đồ Án',
    description:
      'Từ những phòng máy thực hành đến các buổi thảo luận nhóm, những người bạn xa lạ dần trở thành tri kỷ—cùng chia sẻ ly cà phê sáng, những buổi debug thâu đêm và tiếng cười giòn tan khắp hành lang.',
    image: '/assets/images/memory-02.jpg',
    imageAlt: 'Bạn bè sinh viên cùng nhau cười vui trong buổi làm đồ án',
    chapterLabel: 'Chương II',
  },
  {
    id: 'milestone-2025',
    year: '2025',
    title: 'Thử Thách & Trưởng Thành',
    subtitle: 'Bền Bỉ Trong Từng Giờ Lặng Thầm',
    description:
      'Những môn chuyên ngành khó nhằn, dự án hệ thống và những buổi tối ở thư viện đã rèn giũa bản lĩnh, giúp tôi hiểu rằng trưởng thành được dệt nên từ sự kiên trì mỗi ngày.',
    image: '/assets/images/memory-03.jpg',
    imageAlt: 'Kệ sách thư viện đại học gắn liền với những buổi tối ôn luyện',
    chapterLabel: 'Chương III',
  },
  {
    id: 'milestone-2026',
    year: '2026',
    title: 'Chương Cuối Trọn Vẹn',
    subtitle: '15:00 · Ngày 27 Tháng 12 Năm 2026',
    description:
      'Sẵn sàng đón chào cột mốc ngày 27/12/2026 tại Cơ sở 1, Đường Võ Oanh—trọn vẹn niềm biết ơn cho hành trình Khóa 2023–2027 và háo hức chào đón mọi người đến chung vui.',
    image: '/assets/images/graduation-01.jpg',
    imageAlt: 'Sinh viên tốt nghiệp cầm hoa và bằng tốt nghiệp trên bậc thềm nắng ấm',
    chapterLabel: 'Chương IV',
  },
];
