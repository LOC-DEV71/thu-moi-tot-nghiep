import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MailOpen, RotateCcw } from 'lucide-react';
import { graduationConfig } from '../data/graduationConfig';

export function LetterSection() {
  const [isOpened, setIsOpened] = useState(false);

  return (
    <section
      id="letter"
      aria-label="Lá thư tri ân"
      className="relative border-b border-[#C9A96E]/25 bg-[#EFE9DA] py-16 text-[#171717] sm:py-22"
    >
      <div className="mx-auto max-w-4xl px-6 sm:px-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10 text-center"
        >
          <p className="text-[11px] font-medium tracking-[0.28em] text-[#B6955A] uppercase">
            06 / {graduationConfig.letter.eyebrow}
          </p>
          <h2 className="mt-3 font-serif-display text-4xl font-normal text-[#171717] sm:text-5xl">
            {graduationConfig.letter.title}
          </h2>
        </motion.div>

        <AnimatePresence mode="wait">
          {!isOpened ? (
            <motion.div
              key="envelope-closed"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16, scale: 0.98 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto max-w-xl"
            >
              <button
                type="button"
                data-cursor="MỞ THƯ"
                onClick={() => setIsOpened(true)}
                className="group relative block w-full overflow-hidden border border-[#C9A96E]/60 bg-[#F7F3EA] px-8 py-16 text-center shadow-[0_24px_60px_rgba(23,23,23,0.09)] transition-shadow duration-500 hover:shadow-[0_30px_70px_rgba(23,23,23,0.14)] sm:px-14 sm:py-20"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 600 220"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute top-0 left-0 h-32 w-full opacity-40"
                >
                  <path
                    d="M0,0 L300,190 L600,0"
                    fill="none"
                    stroke="#C9A96E"
                    strokeWidth="1.2"
                  />
                </svg>

                <div className="relative z-10 mx-auto mb-6 flex h-16 w-16 items-center justify-center border border-[#C9A96E] bg-[#171717] text-[#C9A96E] transition-transform duration-500 group-hover:scale-105">
                  <MailOpen className="h-6 w-6" />
                </div>

                <p className="text-[10px] tracking-[0.28em] text-[#B6955A] uppercase">
                  Thư Gửi Riêng Bạn
                </p>
                <p className="mt-2 font-serif-display text-2xl text-[#171717] sm:text-3xl">
                  {graduationConfig.letter.salutation}
                </p>
                <span className="mt-6 inline-block border-b border-[#C9A96E] pb-1 text-[11px] font-medium tracking-[0.24em] text-[#171717] uppercase transition-colors group-hover:text-[#B6955A]">
                  Nhấn Để Mở Phong Thư
                </span>
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="envelope-opened"
              initial={{ opacity: 0, y: 28, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto max-w-2xl border border-[#C9A96E]/55 bg-[#FBF8F2] p-3 shadow-[0_24px_64px_rgba(23,23,23,0.08)] sm:p-5"
            >
              <div className="border border-[#C9A96E]/30 px-6 py-10 sm:px-14 sm:py-16">
                <motion.p
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.65, delay: 0.15 }}
                  className="font-editorial text-2xl italic text-[#171717] sm:text-[1.7rem]"
                >
                  {graduationConfig.letter.salutation}
                </motion.p>

                <div className="mt-8 space-y-6 font-serif-display text-lg leading-relaxed text-[#242320] sm:text-xl sm:leading-9">
                  {graduationConfig.letter.paragraphs.map((line, idx) => (
                    <motion.p
                      key={line}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.7, delay: 0.35 + idx * 0.22 }}
                    >
                      {line}
                    </motion.p>
                  ))}
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 1.05 }}
                  className="mt-12 flex flex-wrap items-end justify-between gap-4 border-t border-[#171717]/12 pt-8"
                >
                  <div>
                    <p className="font-editorial text-xl italic text-[#5C5852]">
                      {graduationConfig.letter.closing}
                    </p>
                    <p className="mt-2 font-serif-display text-2xl text-[#171717]">
                      {graduationConfig.letter.senderName}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setIsOpened(false)}
                    className="inline-flex items-center gap-2 text-[10px] tracking-[0.22em] text-[#A7A29A] uppercase transition-colors hover:text-[#171717]"
                  >
                    <RotateCcw className="h-3 w-3" />
                    <span>Gấp Lại Phong Thư</span>
                  </button>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
