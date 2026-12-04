import { motion } from 'framer-motion';
import { timelineData } from '../data/timelineData';

export function TimelineSection() {
  return (
    <section
      id="timeline"
      aria-label="Hành trình của chúng ta"
      className="relative border-b border-[#C9A96E]/25 bg-[#FFFFFF] py-14 text-[#171717] sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12 text-center sm:mb-16"
        >
          <p className="text-[11px] font-medium tracking-[0.28em] text-[#C9A96E] uppercase">
            05 / Hành Trình Của Chúng Ta
          </p>
          <h2 className="mt-3 font-serif-display text-4xl font-normal text-[#171717] sm:text-5xl">
            Bốn Mùa Thanh Xuân
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#5C5852]">
            Từng cột mốc đáng nhớ trên chặng đường đại học—từ buổi sáng đầu tiên bỡ ngỡ bước qua
            cổng trường đến buổi chiều cùng nhau khép lại chương đẹp nhất.
          </p>
        </motion.div>

        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-3 w-px bg-[#C9A96E]/35 lg:left-1/2 lg:-translate-x-1/2"
          />

          <div className="space-y-12 sm:space-y-16">
            {timelineData.map((item, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 32 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                  className="relative pl-10 lg:grid lg:grid-cols-2 lg:items-center lg:gap-16 lg:pl-0"
                >
                  <div
                    aria-hidden="true"
                    className="absolute top-2 left-[5px] z-10 h-3.5 w-3.5 border border-[#C9A96E] bg-[#F7F3EA] lg:top-1/2 lg:left-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2"
                  >
                    <div className="m-[3px] h-1.5 w-1.5 bg-[#C9A96E]" />
                  </div>

                  <div className={`${isEven ? 'lg:order-1 lg:pr-8' : 'lg:order-2 lg:pl-8'}`}>
                    <div className="group overflow-hidden border border-[#171717]/10 bg-[#F7F3EA] p-2.5 shadow-[0_14px_38px_rgba(23,23,23,0.05)]">
                      <div className="aspect-[16/11] overflow-hidden bg-[#EFE9DA]">
                        <img
                          src={item.image}
                          alt={item.imageAlt}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                        />
                      </div>
                    </div>
                  </div>

                  <div
                    className={`mt-6 lg:mt-0 ${
                      isEven
                        ? 'lg:order-2 lg:pl-8 lg:text-left'
                        : 'lg:order-1 lg:pr-8 lg:text-right'
                    }`}
                  >
                    <div
                      className={`inline-flex items-center gap-3 text-[11px] font-medium tracking-[0.26em] text-[#C9A96E] uppercase ${
                        !isEven ? 'lg:flex-row-reverse' : ''
                      }`}
                    >
                      <span>{item.chapterLabel}</span>
                      <span className="h-px w-8 bg-[#C9A96E]/60" />
                      <span>{item.year}</span>
                    </div>

                    <h3 className="mt-3 font-serif-display text-3xl font-normal text-[#171717] sm:text-4xl">
                      {item.year} — {item.title}
                    </h3>

                    <p className="mt-2 font-editorial text-lg italic text-[#B6955A]">
                      {item.subtitle}
                    </p>

                    <p className="mt-4 text-sm leading-relaxed text-[#5C5852] sm:text-[15px] sm:leading-7">
                      {item.description}
                    </p>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
