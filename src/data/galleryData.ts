export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  caption: string;
  momentTag: string;
  year: string;
  aspect: 'portrait' | 'landscape' | 'square' | 'tall';
}

/**
 * Dữ liệu Thư viện Kỷ niệm — sử dụng 6 ảnh riêng biệt trong bộ DEMO assets.
 * Chỉ cần thay thế ảnh memory-01..06.jpg trong /public/assets/images/ để cập nhật.
 */
export const galleryData: GalleryItem[] = [
  {
    id: 'memory-01',
    src: '/assets/images/memory-01.jpg',
    alt: 'Mái vòm đá ngập tràn nắng sớm trong khuôn viên trường đại học',
    title: 'Buổi Sáng Đầu Tiên Qua Cổng Trường',
    caption:
      'Ánh nắng mùa thu len qua những mái vòm đá trong buổi sáng đầu tiên—khi mọi hành lang vẫn còn là những điều mới mẻ chờ khám phá.',
    momentTag: 'Đời sống sinh viên',
    year: '2023',
    aspect: 'portrait',
  },
  {
    id: 'memory-02',
    src: '/assets/images/memory-02.jpg',
    alt: 'Nhóm bạn sinh viên cười rạng rỡ bên máy tính xách tay trong buổi học nhóm',
    title: 'Tiếng Cười Giữa Những Giờ Học',
    caption:
      'Những buổi làm đồ án tưởng chừng căng thẳng lại hóa thành những chiều trò chuyện không dứt, ly cà phê đá và tình bạn bền lâu.',
    momentTag: 'Bạn bè',
    year: '2024',
    aspect: 'landscape',
  },
  {
    id: 'memory-03',
    src: '/assets/images/memory-03.jpg',
    alt: 'Kệ sách gỗ cổ điển tại thư viện đại học với hàng loạt đầu sách học thuật',
    title: 'Những Giờ Lặng Thầm Trong Thư Viện',
    caption:
      'Giữa những kệ sách gỗ tĩnh lặng, bao buổi tối miệt mài nghiên cứu đã âm thầm bồi đắp nên sự vững vàng của ngày hôm nay.',
    momentTag: 'Đêm học bài',
    year: '2024',
    aspect: 'square',
  },
  {
    id: 'memory-04',
    src: '/assets/images/memory-04.jpg',
    alt: 'Sinh viên hát và chơi đàn guitar acoustic dưới ánh đèn sân khấu buổi tối',
    title: 'Đêm Nhạc Acoustic Dưới Ánh Đèn Sân Trường',
    caption:
      'Ánh đèn vàng ấm áp, tiếng đàn guitar mộc mạc và năng lượng rực rỡ của tuổi trẻ sau những kỳ thi cuối kỳ.',
    momentTag: 'Sự kiện trường',
    year: '2025',
    aspect: 'portrait',
  },
  {
    id: 'memory-05',
    src: '/assets/images/memory-05.jpg',
    alt: 'Các tân cử nhân cùng tung mũ tốt nghiệp lên bầu trời hoàng hôn rực vàng',
    title: 'Tung Mũ Lên Bầu Trời Hoàng Hôn',
    caption:
      'Đứng cạnh nhau dưới ánh chiều tà rực rỡ, gửi gắm bao năm tháng nỗ lực cùng chiếc mũ tốt nghiệp bay lên bầu trời rộng mở.',
    momentTag: 'Khoảnh khắc lễ',
    year: '2026',
    aspect: 'landscape',
  },
  {
    id: 'memory-06',
    src: '/assets/images/memory-06.jpg',
    alt: 'Người tốt nghiệp giơ cao chiếc mũ lễ phục dưới hàng cột đá cổ điển',
    title: 'Phút Tĩnh Lặng Dưới Hàng Cột Đá',
    caption:
      'Trước khi tiếng vỗ tay khép lại, dừng lại một nhịp để thầm cảm ơn phiên bản của chính mình vì đã chưa từng bỏ cuộc.',
    momentTag: 'Chân dung cá nhân',
    year: '2026',
    aspect: 'tall',
  },
];
