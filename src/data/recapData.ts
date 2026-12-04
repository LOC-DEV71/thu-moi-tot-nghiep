export interface RecapHighlight {
  value: string;
  label: string;
  detail: string;
}

export interface RecapSlide {
  id: string;
  image: string;
  year: string;
  title: string;
  caption: string;
  durationMs: number;
}

export interface RecapConfig {
  eyebrow: string;
  heading: string;
  subtitle: string;
  ctaLabel: string;
  videoSrc: string;
  highlights: RecapHighlight[];
  slides: RecapSlide[];
}

/**
 * Cấu hình phần Tổng kết & Trình chiếu Phim Kỷ Niệm.
 * Tận dụng trực tiếp ảnh tốt nghiệp và ảnh thư viện, không lặp lại ảnh.
 */
export const recapData: RecapConfig = {
  eyebrow: 'THƯỚC PHIM TỔNG KẾT',
  heading: 'Cuốn Phim Đáng Để Tua Lại',
  subtitle:
    'Từ giảng đường đầu tiên năm 2023 đến buổi chiều ngày 27/12/2026 — từng khung hình đều lưu giữ thanh xuân của chúng ta.',
  ctaLabel: 'PHÁT CÂU CHUYỆN CỦA CHÚNG TA',
  videoSrc: '/assets/video/recap.mp4',
  highlights: [
    {
      value: '4 Năm',
      label: 'Kỷ Niệm',
      detail: 'Khóa 2023 – 2027 · Hành trình ngành Công nghệ Thông tin',
    },
    {
      value: 'Vô Vàn',
      label: 'Khoảnh Khắc',
      detail: 'Những đêm chạy đồ án, tách cà phê khuya và niềm vui vỡ òa',
    },
    {
      value: 'Những Người',
      label: 'Không Thể Quên',
      detail: 'Gia đình, thầy cô và bạn bè luôn kề vai sát cánh',
    },
    {
      value: 'Một Hành Trình',
      label: 'Tuyệt Đẹp',
      detail: 'Khép lại một chương tại Võ Oanh để viết tiếp tương lai',
    },
  ],
  slides: [
    {
      id: 'slide-1',
      image: '/assets/images/memory-01.jpg',
      year: '2023',
      title: 'Nơi Mọi Thứ Bắt Đầu',
      caption: 'Lần đầu bước qua cổng trường đại học, lòng đầy tò mò về những năm tháng phía trước.',
      durationMs: 5200,
    },
    {
      id: 'slide-2',
      image: '/assets/images/memory-02.jpg',
      year: '2024',
      title: 'Những Người Ở Lại',
      caption: 'Những bài tập nhóm hóa thành tình bạn dài lâu và tiếng cười chưa bao giờ muốn dứt.',
      durationMs: 5200,
    },
    {
      id: 'slide-3',
      image: '/assets/images/memory-03.jpg',
      year: '2025',
      title: 'Trang Sách, Dòng Code & Kiên Nhẫn',
      caption: 'Những giờ tập trung lặng lẽ giúp tôi xây dựng nền tảng vững chắc cho tương lai.',
      durationMs: 5200,
    },
    {
      id: 'slide-4',
      image: '/assets/images/memory-04.jpg',
      year: '2025',
      title: 'Âm Nhạc Dưới Ánh Đèn Đêm',
      caption: 'Những đêm hội sinh viên ngập tràn ánh đèn vàng, giai điệu và tinh thần tuổi trẻ.',
      durationMs: 5200,
    },
    {
      id: 'slide-5',
      image: '/assets/images/memory-06.jpg',
      year: '2026',
      title: 'Dưới Hàng Cột Quen Thuộc',
      caption: 'Một nhịp dừng lặng lẽ trước giờ G 15:00 ngày 27/12, nhìn lại hành trình với lòng biết ơn.',
      durationMs: 5200,
    },
    {
      id: 'slide-6',
      image: '/assets/images/graduation-01.jpg',
      year: '2026',
      title: 'Bước Tới Ngày Mai',
      caption: 'Mang theo bao năm tháng nỗ lực, bài học quý giá và niềm tự hào chung trên từng bậc thềm.',
      durationMs: 5400,
    },
    {
      id: 'slide-7',
      image: '/assets/images/memory-05.jpg',
      year: '2026',
      title: 'Tung Mũ Lên Bầu Trời',
      caption: 'Chung một nhịp đập khi ánh hoàng hôn rực vàng khép lại những năm tháng giảng đường.',
      durationMs: 5200,
    },
    {
      id: 'slide-8',
      image: '/assets/images/graduation-02.jpg',
      year: '2026',
      title: 'Khởi Đầu Của Tất Cả',
      caption: 'Mỗi kết thúc đều là một khởi đầu mới. Cảm ơn bạn đã là một phần trong hành trình của tôi.',
      durationMs: 6000,
    },
  ],
};
