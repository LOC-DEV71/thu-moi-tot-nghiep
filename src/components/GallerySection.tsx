import { useState } from 'react';
import { motion } from 'framer-motion';
import { Expand } from 'lucide-react';
import { galleryData, type GalleryItem } from '../data/galleryData';
import { Lightbox } from './Lightbox';

const aspectClassMap: Record<GalleryItem['aspect'], string> = {
  portrait: 'aspect-[4/5]',
  landscape: 'aspect-[3/2]',
  square: 'aspect-square',
  tall: 'aspect-[2/3]',
};

export function GallerySection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section
      id="gallery"
      aria-label="Thư viện kỷ niệm"
      className="relative border-b border-[#C9A96E]/25 bg-[#F7F3EA] py-20 text-[#171717] sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14 flex flex-col justify-between gap-6 border-b border-[#171717]/12 pb-8 md:flex-row md:items-end"
        >
          <div>
            <p className="text-[11px] font-medium tracking-[0.28em] text-[#C9A96E] uppercase">
              04 / Thư Viện Kỷ Niệm
            </p>
            <h2 className="mt-3 font-serif-display text-4xl font-normal text-[#171717] sm:text-5xl">
              Những Khung Hình Thanh Xuân
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#5C5852]">
            Cuộn phim 35mm lưu giữ những buổi sáng dưới mái vòm giảng đường, những đêm chạy đồ án,
            tiếng cười bạn bè và những cột mốc lặng lẽ. Nhấn vào từng ảnh để xem toàn màn hình.
          </p>
        </motion.div>

        <div className="columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3 lg:gap-7 lg:space-y-7">
          {galleryData.map((item, idx) => (
            <motion.figure
              key={item.id}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.75, delay: (idx % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="group break-inside-avoid border border-[#171717]/10 bg-[#FFFFFF] p-3 shadow-[0_12px_32px_rgba(23,23,23,0.04)] transition-shadow duration-500 hover:shadow-[0_20px_48px_rgba(23,23,23,0.1)]"
            >
              <button
                type="button"
                data-cursor="XEM"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Mở ảnh ${item.title} ở chế độ toàn màn hình`}
                className="relative block w-full overflow-hidden bg-[#EFE9DA] text-left"
              >
                <div className={`w-full overflow-hidden ${aspectClassMap[item.aspect]}`}>
                  <img
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                  />
                </div>

                <div className="pointer-events-none absolute inset-0 flex items-end justify-between bg-gradient-to-t from-[#171717]/70 via-transparent to-transparent p-4 opacity-0 transition-opacity duration-400 group-hover:opacity-100">
                  <span className="text-[10px] tracking-[0.22em] text-[#C9A96E] uppercase">
                    {item.momentTag} · {item.year}
                  </span>
                  <span className="flex h-8 w-8 items-center justify-center border border-white/30 bg-[#171717]/60 text-[#F7F3EA]">
                    <Expand className="h-3.5 w-3.5" />
                  </span>
                </div>
              </button>

              <figcaption className="px-1 pt-3.5 pb-1">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-serif-display text-lg text-[#171717]">{item.title}</h3>
                  <span className="shrink-0 text-[10px] tracking-[0.2em] text-[#A7A29A] uppercase">
                    {item.year}
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#5C5852]">{item.caption}</p>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>

      <Lightbox
        items={galleryData}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onNavigate={(next) => setActiveIndex(next)}
      />
    </section>
  );
}
