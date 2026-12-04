import { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, Disc3 } from 'lucide-react';
import { graduationConfig } from '../data/graduationConfig';

interface IntroSectionProps {
  hasOpened: boolean;
  onOpenInvitation: () => void;
}

export function IntroSection({ hasOpened, onOpenInvitation }: IntroSectionProps) {
  const [introReady, setIntroReady] = useState(false);
  const { scrollY } = useScroll();
  const backgroundY = useTransform(scrollY, [0, 700], ['0%', '18%']);
  const contentOpacity = useTransform(scrollY, [0, 480], [1, 0.25]);

  useEffect(() => {
    const timer = window.setTimeout(() => setIntroReady(true), 550);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <section
      id="beginning"
      aria-label="Mở đầu điện ảnh"
      className="relative flex min-h-[100svh] w-full items-center justify-center overflow-hidden bg-[#171717] text-[#F7F3EA]"
    >
      <motion.div
        style={{ y: backgroundY }}
        className="pointer-events-none absolute inset-0 -top-10 -bottom-10"
      >
        <motion.img
          src={graduationConfig.opening.heroImage}
          alt="Hàng mái vòm đá khuôn viên đại học trong nắng chiều"
          initial={{ scale: 1.09 }}
          animate={{ scale: introReady ? 1.02 : 1.09 }}
          transition={{ duration: 2.2, ease: [0.22, 1, 0.36, 1] }}
          className="h-full w-full object-cover object-center"
        />
      </motion.div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#171717]/75 via-[#171717]/55 to-[#171717]/88"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#171717]/75 via-[#171717]/35 to-transparent"
      />

      <div aria-hidden="true" className="film-grain absolute inset-0 opacity-60" />

      {/* Màn mở đầu nhẹ nhàng */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 1 }}
        animate={{ opacity: introReady ? 0 : 1 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#171717]"
      >
        <span className="font-serif-display text-xs tracking-[0.42em] text-[#C9A96E] uppercase">
          {graduationConfig.concept.name}
        </span>
        <div className="mt-4 h-px w-36 overflow-hidden bg-white/15">
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: '0%' }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="h-full w-full bg-[#C9A96E]"
          />
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: introReady ? 1 : 0, y: introReady ? 0 : -12 }}
        transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className="absolute top-6 right-6 left-6 z-20 flex items-center justify-between text-[10px] tracking-[0.26em] text-[#F7F3EA]/75 uppercase sm:top-8 sm:right-12 sm:left-12"
      >
        <span>{graduationConfig.graduate.displayName}</span>
        <span className="hidden sm:inline">{graduationConfig.graduate.graduationClass}</span>
        <span>{graduationConfig.event.dateDisplay}</span>
      </motion.div>

      <motion.div
        style={{ opacity: contentOpacity }}
        className="relative z-10 mx-auto max-w-4xl px-6 py-24 text-center"
      >
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: introReady ? 1 : 0, y: introReady ? 0 : 18 }}
          transition={{ duration: 0.85, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="mb-5 text-[11px] font-medium tracking-[0.36em] text-[#C9A96E] uppercase sm:text-xs"
        >
          {graduationConfig.opening.eyebrow}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: introReady ? 1 : 0, y: introReady ? 0 : 26 }}
          transition={{ duration: 1.0, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif-display text-4xl font-normal tracking-[0.06em] text-[#FFFFFF] sm:text-6xl md:text-7xl lg:text-[5.25rem] lg:leading-[1.05]"
        >
          {graduationConfig.opening.heading}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: introReady ? 1 : 0, y: introReady ? 0 : 20 }}
          transition={{ duration: 0.9, delay: 0.56, ease: [0.22, 1, 0.36, 1] }}
          className="mt-5 font-editorial text-xl italic tracking-wide text-[#F7F3EA]/90 sm:text-2xl md:text-[1.75rem]"
        >
          {graduationConfig.opening.subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: introReady ? 1 : 0, scaleX: introReady ? 1 : 0 }}
          transition={{ duration: 0.8, delay: 0.68, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto my-8 h-px w-20 bg-[#C9A96E]/70"
        />

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: introReady ? 1 : 0 }}
          transition={{ duration: 0.9, delay: 0.78 }}
          className="mx-auto max-w-lg text-xs leading-relaxed tracking-[0.06em] text-[#F7F3EA]/75 sm:text-sm"
        >
          “{graduationConfig.concept.tagline}”
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: introReady ? 1 : 0, y: introReady ? 0 : 20 }}
          transition={{ duration: 0.85, delay: 0.92, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex flex-col items-center gap-4"
        >
          <button
            type="button"
            data-cursor="MỞ"
            onClick={onOpenInvitation}
            className="group relative inline-flex items-center gap-3 overflow-hidden border border-[#C9A96E] bg-[#171717]/40 px-8 py-4 text-[11px] font-medium tracking-[0.28em] text-[#F7F3EA] uppercase backdrop-blur-sm transition-colors duration-500 hover:bg-[#C9A96E] hover:text-[#171717] sm:px-10 sm:py-4.5"
          >
            <span className="relative z-10">{graduationConfig.opening.ctaLabel}</span>
            <Disc3 className="relative z-10 h-3.5 w-3.5 text-[#C9A96E] transition-colors duration-300 group-hover:text-[#171717]" />
          </button>

          {!hasOpened ? (
            <span className="text-[10px] tracking-[0.22em] text-[#A7A29A] uppercase">
              Nhấn để mở thiệp cùng bản nhạc nền
            </span>
          ) : (
            <a
              href="#invitation"
              className="inline-flex items-center gap-2 text-[10px] tracking-[0.24em] text-[#C9A96E] uppercase transition-opacity hover:opacity-80"
            >
              <span>Tiếp tục hành trình</span>
              <ArrowDown className="h-3 w-3 animate-bounce" />
            </a>
          )}
        </motion.div>
      </motion.div>

      <div className="pointer-events-none absolute right-6 bottom-6 left-6 z-10 flex items-center justify-between text-[10px] tracking-[0.24em] text-[#A7A29A]/80 uppercase sm:right-12 sm:left-12">
        <span>01 / 07 — MỞ ĐẦU</span>
        <span className="hidden sm:inline">{graduationConfig.concept.subtitle}</span>
      </div>
    </section>
  );
}
