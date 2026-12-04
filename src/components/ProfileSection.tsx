import { motion } from 'framer-motion';
import { graduationConfig } from '../data/graduationConfig';

export function ProfileSection() {
  return (
    <section
      id="about"
      aria-label="Đôi nét về bản thân"
      className="relative border-b border-[#C9A96E]/25 bg-[#FFFFFF] py-20 text-[#171717] sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <div className="mb-12 flex flex-wrap items-center justify-between gap-4 border-b border-[#171717]/12 pb-5 sm:mb-16">
          <span className="text-[11px] font-medium tracking-[0.28em] text-[#C9A96E] uppercase">
            03 / {graduationConfig.graduate.aboutEyebrow}
          </span>
          <span className="text-[11px] tracking-[0.24em] text-[#5C5852] uppercase">
            Hồ Sơ Tốt Nghiệp
          </span>
        </div>

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, clipPath: 'inset(8% 0 8% 0)' }}
            whileInView={{ opacity: 1, clipPath: 'inset(0% 0 0% 0)' }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="group relative overflow-hidden bg-[#EFE9DA]">
              <div className="aspect-[3/4] w-full overflow-hidden">
                <img
                  src={graduationConfig.graduate.portraitImage}
                  alt={`Chân dung lễ tốt nghiệp của ${graduationConfig.graduate.fullName}`}
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex items-center justify-between border-t border-[#171717]/10 bg-[#F7F3EA] px-5 py-3 text-[10px] tracking-[0.24em] text-[#5C5852] uppercase">
                <span>Chân Dung · Phim 35mm</span>
                <span>{graduationConfig.graduate.cohortYears}</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <p className="text-[11px] font-medium tracking-[0.28em] text-[#C9A96E] uppercase">
              Nhân Vật Chính
            </p>
            <h2 className="mt-3 font-serif-display text-4xl font-normal text-[#171717] sm:text-5xl">
              {graduationConfig.graduate.fullName}
            </h2>

            <p className="mt-5 font-editorial text-2xl italic leading-snug text-[#242320] sm:text-[1.7rem]">
              {graduationConfig.graduate.aboutHeadline}
            </p>

            <dl className="mt-8 grid grid-cols-1 gap-5 border-y border-[#171717]/12 py-6 sm:grid-cols-2">
              <div>
                <dt className="text-[10px] tracking-[0.24em] text-[#A7A29A] uppercase">
                  Ngành học
                </dt>
                <dd className="mt-1 font-serif-display text-base text-[#171717]">
                  {graduationConfig.graduate.major}
                </dd>
              </div>
              <div>
                <dt className="text-[10px] tracking-[0.24em] text-[#A7A29A] uppercase">
                  Khóa / Niên khóa
                </dt>
                <dd className="mt-1 font-serif-display text-base text-[#171717]">
                  {graduationConfig.graduate.graduationClass}
                </dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-[10px] tracking-[0.24em] text-[#A7A29A] uppercase">
                  Trường đại học
                </dt>
                <dd className="mt-1 font-serif-display text-base text-[#171717]">
                  {graduationConfig.graduate.university} · {graduationConfig.graduate.universityCampus}
                </dd>
              </div>
            </dl>

            <div className="mt-8 space-y-5 text-sm leading-relaxed text-[#5C5852] sm:text-[15px] sm:leading-7">
              {graduationConfig.graduate.aboutParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 border-l-2 border-[#C9A96E] bg-[#F7F3EA]/70 py-4 pr-4 pl-5">
              <p className="font-editorial text-lg italic text-[#171717]">
                “{graduationConfig.graduate.aboutSignatureNote}”
              </p>
              <p className="mt-2 text-[10px] font-medium tracking-[0.26em] text-[#B6955A] uppercase">
                — {graduationConfig.graduate.fullName}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
