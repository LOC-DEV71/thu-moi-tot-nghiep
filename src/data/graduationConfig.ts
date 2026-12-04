export interface GraduationConfig {
  concept: {
    name: string;
    subtitle: string;
    tagline: string;
  };
  opening: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    ctaLabel: string;
    heroImage: string;
  };
  graduate: {
    fullName: string;
    displayName: string;
    degree: string;
    major: string;
    university: string;
    universityCampus: string;
    graduationClass: string;
    cohortYears: string;
    honors: string;
    avatarImage: string;
    portraitImage: string;
    finaleImage: string;
    invitationMessage: string;
    aboutEyebrow: string;
    aboutHeadline: string;
    aboutParagraphs: string[];
    aboutSignatureNote: string;
  };
  event: {
    title: string;
    dateDisplay: string;
    dayOfWeek: string;
    timeDisplay: string;
    doorsOpen: string;
    isoDate: string;
    endIsoDate: string;
    venueName: string;
    venueHall: string;
    address: string;
    city: string;
    dressCode: string;
    dressCodeNote: string;
    attendanceInstructions: string[];
    googleMapsEmbedUrl: string;
    googleMapsDirectionsUrl: string;
  };
  letter: {
    eyebrow: string;
    title: string;
    salutation: string;
    paragraphs: string[];
    closing: string;
    senderName: string;
  };
  finalMoment: {
    eyebrow: string;
    lineOne: string;
    lineTwo: string;
    subtext: string;
    year: string;
    ctaLabel: string;
  };
  music: {
    title: string;
    artist: string;
    src: string;
    defaultVolume: number;
  };
}

/**
 * Cấu hình trung tâm cho toàn bộ website Lễ Tốt Nghiệp.
 * Chỉ cần chỉnh sửa thông tin tại đây hoặc thay thế ảnh/nhạc/video trong /public/assets/.
 */
export const graduationConfig: GraduationConfig = {
  concept: {
    name: 'CHƯƠNG CUỐI',
    subtitle: 'MỘT KHỞI ĐẦU MỚI',
    tagline:
      'Mỗi kết thúc đều là một khởi đầu mới. Cảm ơn bạn đã là một phần trong hành trình của tôi.',
  },
  opening: {
    eyebrow: 'MỘT HÀNH TRÌNH ĐÁNG NHỚ',
    heading: 'CHƯƠNG CUỐI',
    subtitle: 'Một hành trình. Nghìn kỷ niệm. Muôn vàn tương lai.',
    ctaLabel: 'MỞ THIỆP MỜI',
    heroImage: '/assets/images/hero.jpg',
  },
  graduate: {
    fullName: 'Lâm Chí Lộc',
    displayName: 'Lâm Chí Lộc',
    degree: 'Cử nhân / Kỹ sư Công nghệ Thông tin',
    major: 'Công nghệ Thông tin',
    university: 'Trường Đại học Giao thông Vận tải TP.HCM',
    universityCampus: 'Cơ sở 1 — Đường Võ Oanh',
    graduationClass: 'Khóa 2023 – 2027',
    cohortYears: '2023 — 2027',
    honors: 'Lễ Tốt Nghiệp · Tháng 12 / 2026',
    avatarImage: '/assets/images/avatar.jpg',
    portraitImage: '/assets/images/graduation-01.jpg',
    finaleImage: '/assets/images/graduation-02.jpg',
    invitationMessage:
      'Sau bao đêm thức trắng, những thử thách, tiếng cười và khoảnh khắc không thể nào quên, ngày ấy cuối cùng cũng đã đến.',
    aboutEyebrow: 'ĐÔI NÉT VỀ BẢN THÂN',
    aboutHeadline:
      'Những dòng code, ly cà phê khuya, khoảnh khắc tìm ra lời giải và tình bạn khiến từng học kỳ trở nên rực rỡ.',
    aboutParagraphs: [
      'Bước chân qua cổng trường trên đường Võ Oanh vào năm 2023 với hành trang là niềm say mê Công nghệ Thông tin, mọi thứ lúc ấy đều mới mẻ và đầy háo hức—từ những buổi học đầu tiên đến những trang vở còn thơm mùi giấy.',
      'Trải qua biết bao giờ thực hành, những đêm chạy đồ án cùng đồng đội, những buổi dạo quanh sân trường lúc xế chiều và vô số lần thử thách bản thân, quãng thời gian đại học không chỉ trao cho tôi tri thức mà còn tặng tôi những người bạn tri kỷ.',
    ],
    aboutSignatureNote:
      'Xin chân thành cảm ơn gia đình, quý thầy cô và những người bạn đã luôn tin tưởng, động viên và đồng hành bên tôi cho đến ngày hôm nay.',
  },
  event: {
    title: 'Lễ Trao Bằng Tốt Nghiệp',
    dateDisplay: '27 / 12 / 2026',
    dayOfWeek: 'Chủ Nhật, ngày 27 tháng 12 năm 2026',
    timeDisplay: '15:00 (3 giờ chiều)',
    doorsOpen: 'Đón khách từ 14:30',
    isoDate: '2026-12-27T15:00:00+07:00',
    endIsoDate: '2026-12-27T18:00:00+07:00',
    venueName: 'Trường Đại học Giao thông Vận tải TP.HCM',
    venueHall: 'Cơ sở 1 · Đường Võ Oanh',
    address: 'Cơ sở 1, Đường Võ Oanh, Q. Bình Thạnh',
    city: 'TP. Hồ Chí Minh, Việt Nam',
    dressCode: 'Trang Nhã / Lịch Sự',
    dressCodeNote: 'Gợi ý tông màu Trắng Ngà, Vàng Champagne, Than Chì hoặc Đen Cổ Điển',
    attendanceInstructions: [
      'Vui lòng có mặt trước 15:00 khoảng 20–30 phút để ổn định chỗ ngồi và chụp ảnh kỷ niệm trước buổi lễ.',
      'Di chuyển vào cổng Cơ sở 1 trên đường Võ Oanh; khu vực gửi xe khách mời nằm ngay trong khuôn viên trường.',
      'Sau khi phần lễ kết thúc, thân mời bạn ở lại sân chính để cùng chụp ảnh lưu niệm, nhận hoa và chia sẻ niềm vui.',
    ],
    googleMapsEmbedUrl:
      'https://www.google.com/maps?q=Tr%C6%B0%E1%BB%9Dng+%C4%90%E1%BA%A1i+h%E1%BB%8Dc+Giao+th%C3%B4ng+V%E1%BA%ADn+t%E1%BA%A3i+TP.HCM+C%C6%A1+s%E1%BB%9F+1+%C4%90%C6%B0%E1%BB%9Dng+V%C3%B5+Oanh&hl=vi&output=embed',
    googleMapsDirectionsUrl:
      'https://www.google.com/maps/search/?api=1&query=Tr%C6%B0%E1%BB%9Dng+%C4%90%E1%BA%A1i+h%E1%BB%8Dc+Giao+th%C3%B4ng+V%E1%BA%ADn+t%E1%BA%A3i+TP.HCM+C%C6%A1+s%E1%BB%9F+1+%C4%90%C6%B0%E1%BB%9Dng+V%C3%B5+Oanh',
  },
  letter: {
    eyebrow: 'LÁ THƯ TRI ÂN',
    title: 'Viết Bằng Trọn Vẹn Lòng Biết Ơn',
    salutation: 'Gửi đến tất cả những ai đã là một phần trong hành trình này,',
    paragraphs: [
      'Cảm ơn vì mỗi nụ cười, mỗi bài học, mỗi thử thách và từng kỷ niệm không thể nào quên.',
      'Tôi có thể sắp khép lại một chương của cuộc đời mình, nhưng những ký ức mà chúng ta cùng tạo nên sẽ mãi ở lại trong tim.',
      'Thành tựu hôm nay không chỉ thuộc về riêng tôi. Nó thuộc về tất cả những người đã đồng hành bên tôi suốt chặng đường qua.',
    ],
    closing: 'Với lòng biết ơn sâu sắc, mãi mãi.',
    senderName: 'Lâm Chí Lộc',
  },
  finalMoment: {
    eyebrow: 'KHÓA 2023 – 2027 · CÔNG NGHỆ THÔNG TIN',
    lineOne: 'KẾT THÚC MỘT CHƯƠNG.',
    lineTwo: 'KHỞI ĐẦU TẤT CẢ.',
    subtext: 'Cảm ơn bạn đã là một phần trong câu chuyện của tôi.',
    year: '2026',
    ctaLabel: 'QUAY VỀ KHỞI ĐẦU',
  },
  music: {
    title: 'Nocturne Cung Mi Giáng Trưởng, Op. 9 No. 2',
    artist: 'Frédéric Chopin — Độc tấu Piano',
    src: '/assets/audio/background-music.mp3',
    defaultVolume: 0.55,
  },
};
