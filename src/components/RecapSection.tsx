import { useState } from 'react';
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';
import { graduationConfig } from '../data/graduationConfig';
import { recapData } from '../data/recapData';
import { RecapSlideshow } from './RecapSlideshow';

export function RecapSection() {
  const [slideshowOpen, setSlideshowOpen] = useState(false);
  const [videoAvailable, setVideoAvailable] = useState(true);

  return (
    <section
      id="recap"
      aria-label="Thước phim tổng kết hành trình"
      className="relative flex min-h-[92svh] items-center overflow-hidden border-b border-[#C9A96E]/25 bg-[#171717] py-24 text-[#F7F3EA] sm:py-32"
    >
      {videoAvailable ? (
        <video
          src={recapData.videoSrc}
          poster={graduationConfig.graduate.finaleImage}
          autoPlay
          muted
          loop
          playsInline
          onError={() => setVideoAvailable(false)}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-50"
        />
      ) : (
        <img
          src={graduationConfig.graduate.finaleImage}
          alt="Khung cảnh hoàng hôn kỷ niệm ngày tốt nghiệp"
          loading="lazy"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-45"
        />
      )}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#171717]/85 via-[#171717]/65 to-[#171717]/92"
      />
      <div aria-hidden="true" className="film-grain absolute inset-0 opacity-60" />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 sm:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="text-[11px] font-medium tracking-[0.32em] text-[#C9A96E] uppercase">
            06 / {recapData.eyebrow}
          </p>
          <h2 className="mt-4 font-serif-display text-4xl font-normal text-[#FFFFFF] sm:text-6xl">
            {recapData.heading}
          </h2>
          <p className="mx-auto mt-5 max-w-xl font-editorial text-xl italic leading-relaxed text-[#F7F3EA]/85 sm:text-2xl">
            {recapData.subtitle}
          </p>

          <div className="mt-10">
            <button
              type="button"
              data-cursor="PHÁT"
              onClick={() => setSlideshowOpen(true)}
              className="group inline-flex items-center gap-3.5 border border-[#C9A96E] bg-[#171717]/65 px-9 py-4 text-[11px] font-medium tracking-[0.26em] text-[#F7F3EA] uppercase backdrop-blur-sm transition-colors duration-400 hover:bg-[#C9A96E] hover:text-[#171717]"
            >
              <Play className="h-3.5 w-3.5 fill-current text-[#C9A96E] transition-colors group-hover:text-[#171717]" />
              <span>{recapData.ctaLabel}</span>
            </button>
          </div>
        </motion.div>

        <div className="mt-16 grid grid-cols-1 divide-y divide-white/12 border border-white/15 bg-[#171717]/65 backdrop-blur-md sm:mt-20 sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
          {recapData.highlights.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="p-7 text-center sm:p-8"
            >
              <p className="font-serif-display text-3xl text-[#C9A96E] sm:text-[2.1rem]">
                {stat.value}
              </p>
              <p className="mt-1 text-xs font-medium tracking-[0.2em] text-[#FFFFFF] uppercase">
                {stat.label}
              </p>
              <p className="mt-3 text-xs leading-relaxed text-[#A7A29A]">{stat.detail}</p>
            </motion.div>
          ))}
        </div>
      </div>

      <RecapSlideshow
        isOpen={slideshowOpen}
        slides={recapData.slides}
        videoSrc={recapData.videoSrc}
        hasVideo={videoAvailable}
        onClose={() => setSlideshowOpen(false)}
      />
    </section>
  );
}
