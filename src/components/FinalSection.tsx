import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { graduationConfig } from '../data/graduationConfig';

const PARTICLES = [
  { id: 1, left: '12%', top: '76%', size: 3, duration: 9, delay: 0 },
  { id: 2, left: '24%', top: '62%', size: 4, duration: 11, delay: 1.4 },
  { id: 3, left: '38%', top: '82%', size: 2.5, duration: 8.5, delay: 0.8 },
  { id: 4, left: '52%', top: '68%', size: 3.5, duration: 10.5, delay: 2.1 },
  { id: 5, left: '67%', top: '78%', size: 3, duration: 9.5, delay: 0.4 },
  { id: 6, left: '79%', top: '64%', size: 4, duration: 12, delay: 1.7 },
  { id: 7, left: '88%', top: '74%', size: 2.5, duration: 8, delay: 2.8 },
  { id: 8, left: '46%', top: '44%', size: 3, duration: 10, delay: 1.1 },
];

export function FinalSection() {
  const prefersReducedMotion = useReducedMotion();

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      id="final-moment"
      aria-label="Khoảnh khắc cuối"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#171717] text-[#F7F3EA]"
    >
      <img
        src={graduationConfig.graduate.finaleImage}
        alt="Người tốt nghiệp giơ cao mũ lễ phục dưới ánh hoàng hôn rực ấm"
        loading="lazy"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-60"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#171717] via-[#171717]/60 to-[#171717]/75"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_55%_42%,rgba(201,169,110,0.22),transparent_60%)]"
      />
      <div aria-hidden="true" className="film-grain absolute inset-0 opacity-60" />

      {!prefersReducedMotion && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          {PARTICLES.map((p) => (
            <motion.span
              key={p.id}
              initial={{ opacity: 0, y: 0 }}
              animate={{
                opacity: [0, 0.75, 0],
                y: [-10, -110],
              }}
              transition={{
                duration: p.duration,
                delay: p.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              style={{
                left: p.left,
                top: p.top,
                width: p.size,
                height: p.size,
              }}
              className="absolute rounded-full bg-[#C9A96E] blur-[0.5px]"
            />
          ))}
        </div>
      )}

      <div className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between px-6 pt-10 text-[10px] tracking-[0.26em] text-[#A7A29A] uppercase sm:px-10">
        <span>09 / 09 — KHOẢNH KHẮC CUỐI</span>
        <span>{graduationConfig.finalMoment.eyebrow}</span>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mx-auto max-w-4xl px-6 py-20 text-center"
      >
        <p className="text-[11px] font-medium tracking-[0.32em] text-[#C9A96E] uppercase">
          {graduationConfig.concept.name} · {graduationConfig.concept.subtitle}
        </p>

        <h2 className="mt-6 font-serif-display text-3xl font-normal leading-tight tracking-wide text-[#FFFFFF] sm:text-5xl md:text-6xl">
          {graduationConfig.finalMoment.lineOne}
          <span className="mt-2 block text-[#C9A96E]">
            {graduationConfig.finalMoment.lineTwo}
          </span>
        </h2>

        <p className="mt-7 font-editorial text-2xl italic text-[#F7F3EA]/90 sm:text-[1.75rem]">
          “{graduationConfig.finalMoment.subtext}”
        </p>

        <div className="mx-auto my-8 h-px w-16 bg-[#C9A96E]/60" />

        <p className="font-serif-display text-2xl text-[#FFFFFF]">
          {graduationConfig.graduate.fullName}
        </p>
        <p className="mt-1 text-xs tracking-[0.28em] text-[#A7A29A] uppercase">
          {graduationConfig.graduate.graduationClass} · {graduationConfig.finalMoment.year}
        </p>

        <div className="mt-11">
          <button
            type="button"
            onClick={handleBackToTop}
            className="inline-flex items-center gap-2.5 border border-[#C9A96E]/75 bg-[#171717]/60 px-7 py-3.5 text-[10px] font-medium tracking-[0.24em] text-[#F7F3EA] uppercase backdrop-blur-sm transition-colors duration-300 hover:bg-[#C9A96E] hover:text-[#171717]"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            <span>{graduationConfig.finalMoment.ctaLabel}</span>
          </button>
        </div>
      </motion.div>

      <div className="relative z-10 border-t border-white/10 px-6 pt-6 pb-20 sm:px-10 sm:py-6">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 text-center text-[10px] tracking-[0.22em] text-[#A7A29A] uppercase sm:flex-row sm:text-left">
          <span>
            {graduationConfig.graduate.fullName} · {graduationConfig.graduate.university}
          </span>
          <span>
            {graduationConfig.concept.name} — {graduationConfig.finalMoment.year}
          </span>
        </div>
      </div>
    </footer>
  );
}
