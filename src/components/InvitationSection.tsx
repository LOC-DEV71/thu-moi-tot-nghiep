import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { CalendarPlus, Check, MapPin, BookmarkCheck } from 'lucide-react';
import { graduationConfig } from '../data/graduationConfig';
import { buildGoogleCalendarUrl, downloadGraduationIcs } from '../utils/calendar';

interface CountdownState {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

function getTimeRemaining(targetIso: string): CountdownState {
  const diff = new Date(targetIso).getTime() - Date.now();
  if (diff <= 0 || !Number.isFinite(diff)) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
  }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    isPast: false,
  };
}

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.11,
      delayChildren: 0.08,
    },
  },
};

const staggerItem = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export function InvitationSection() {
  const [countdown, setCountdown] = useState<CountdownState>(() =>
    getTimeRemaining(graduationConfig.event.isoDate)
  );
  const [dateSaved, setDateSaved] = useState(false);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setCountdown(getTimeRemaining(graduationConfig.event.isoDate));
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  const handleSaveDate = () => {
    downloadGraduationIcs();
    setDateSaved(true);
    window.setTimeout(() => setDateSaved(false), 4500);
  };

  const handleViewLocation = () => {
    const el = document.getElementById('graduation-day-map') ?? document.getElementById('graduation-day');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const countdownUnits = [
    { label: 'Ngày', value: countdown.days },
    { label: 'Giờ', value: countdown.hours },
    { label: 'Phút', value: countdown.minutes },
    { label: 'Giây', value: countdown.seconds },
  ];

  return (
    <section
      id="invitation"
      aria-label="Thiệp mời lễ tốt nghiệp"
      className="relative border-b border-[#C9A96E]/25 bg-[#F7F3EA] py-20 text-[#171717] sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12 flex flex-wrap items-center justify-between gap-4 border-b border-[#171717]/12 pb-5 sm:mb-16"
        >
          <span className="text-[11px] font-medium tracking-[0.28em] text-[#C9A96E] uppercase">
            02 / Thiệp Mời Lễ Tốt Nghiệp
          </span>
          <span className="text-[11px] tracking-[0.24em] text-[#5C5852] uppercase">
            {graduationConfig.graduate.graduationClass} · {graduationConfig.event.dateDisplay}
          </span>
        </motion.div>

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Chân dung biên tập */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-md border border-[#C9A96E]/45 bg-[#EFE9DA] p-3 shadow-[0_24px_55px_rgba(23,23,23,0.08)] sm:p-4">
              <div className="group relative aspect-[3/4] overflow-hidden bg-[#171717]">
                <img
                  src={graduationConfig.graduate.avatarImage}
                  alt={`Chân dung tốt nghiệp của ${graduationConfig.graduate.fullName}`}
                  className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#171717]/75 via-[#171717]/10 to-transparent"
                />

                <div className="absolute right-5 bottom-5 left-5 text-[#F7F3EA]">
                  <p className="text-[10px] tracking-[0.28em] text-[#C9A96E] uppercase">
                    {graduationConfig.graduate.graduationClass}
                  </p>
                  <p className="mt-1 font-serif-display text-2xl tracking-wide text-[#FFFFFF]">
                    {graduationConfig.graduate.fullName}
                  </p>
                  <p className="mt-0.5 text-xs tracking-[0.12em] text-[#F7F3EA]/80 uppercase">
                    Ngành {graduationConfig.graduate.major}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Nội dung thiệp mời & Đếm ngược */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="lg:col-span-7"
          >
            <motion.p
              variants={staggerItem}
              className="text-[11px] font-medium tracking-[0.28em] text-[#C9A96E] uppercase"
            >
              Trân Trọng Kính Mời
            </motion.p>

            <motion.h2
              variants={staggerItem}
              className="mt-3 font-serif-display text-4xl font-normal tracking-tight text-[#171717] sm:text-5xl lg:text-[3.4rem] lg:leading-[1.08]"
            >
              {graduationConfig.graduate.fullName}
            </motion.h2>

            <motion.p
              variants={staggerItem}
              className="mt-3 text-sm font-medium tracking-[0.14em] text-[#5C5852] uppercase"
            >
              {graduationConfig.graduate.university} · {graduationConfig.graduate.universityCampus}
            </motion.p>

            <motion.blockquote
              variants={staggerItem}
              className="mt-7 border-l-2 border-[#C9A96E] pl-5 font-editorial text-xl italic leading-relaxed text-[#242320] sm:text-2xl"
            >
              “{graduationConfig.graduate.invitationMessage}”
            </motion.blockquote>

            <motion.div
              variants={staggerItem}
              className="mt-8 grid grid-cols-1 gap-5 border-y border-[#171717]/14 py-6 sm:grid-cols-2"
            >
              <div>
                <p className="text-[10px] tracking-[0.25em] text-[#A7A29A] uppercase">
                  Ngành Học & Niên Khóa
                </p>
                <p className="mt-1.5 font-serif-display text-lg text-[#171717]">
                  {graduationConfig.graduate.major}
                </p>
                <p className="text-xs text-[#5C5852]">{graduationConfig.graduate.graduationClass}</p>
              </div>

              <div>
                <p className="text-[10px] tracking-[0.25em] text-[#A7A29A] uppercase">
                  Thời Gian Tổ Chức
                </p>
                <p className="mt-1.5 font-serif-display text-lg text-[#171717]">
                  {graduationConfig.event.dayOfWeek}
                </p>
                <p className="text-xs text-[#5C5852]">{graduationConfig.event.timeDisplay}</p>
              </div>

              <div className="sm:col-span-2">
                <p className="text-[10px] tracking-[0.25em] text-[#A7A29A] uppercase">
                  Địa Điểm Tổ Chức
                </p>
                <p className="mt-1.5 font-serif-display text-lg text-[#171717]">
                  {graduationConfig.event.venueName} — {graduationConfig.event.venueHall}
                </p>
                <p className="text-xs text-[#5C5852]">
                  {graduationConfig.event.address}, {graduationConfig.event.city}
                </p>
              </div>
            </motion.div>

            <motion.div variants={staggerItem} className="mt-8">
              <p className="mb-3 text-[10px] tracking-[0.26em] text-[#A7A29A] uppercase">
                {countdown.isPast ? 'Ngày Lễ Tốt Nghiệp Đã Đến' : 'Đếm Ngược Đến Ngày Tốt Nghiệp'}
              </p>
              <div className="grid grid-cols-4 divide-x divide-[#171717]/12 border border-[#171717]/14 bg-[#FFFFFF]/65">
                {countdownUnits.map((unit) => (
                  <div key={unit.label} className="px-2 py-4 text-center sm:px-4">
                    <span className="block font-serif-display text-2xl text-[#171717] sm:text-3xl">
                      {String(unit.value).padStart(2, '0')}
                    </span>
                    <span className="mt-1 block text-[9px] tracking-[0.22em] text-[#5C5852] uppercase sm:text-[10px]">
                      {unit.label}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              variants={staggerItem}
              className="mt-9 flex flex-wrap items-center gap-3.5"
            >
              <button
                type="button"
                onClick={handleSaveDate}
                className="inline-flex items-center gap-2.5 bg-[#171717] px-6 py-3.5 text-[11px] font-medium tracking-[0.2em] text-[#F7F3EA] uppercase transition-colors hover:bg-[#C9A96E] hover:text-[#171717]"
              >
                {dateSaved ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    <span>Đã Lưu Lịch (.ICS)</span>
                  </>
                ) : (
                  <>
                    <BookmarkCheck className="h-3.5 w-3.5 text-[#C9A96E]" />
                    <span>LƯU NGÀY HẸN</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleViewLocation}
                className="inline-flex items-center gap-2.5 border border-[#171717]/30 bg-transparent px-6 py-3.5 text-[11px] font-medium tracking-[0.2em] text-[#171717] uppercase transition-colors hover:border-[#171717] hover:bg-[#171717] hover:text-[#F7F3EA]"
              >
                <MapPin className="h-3.5 w-3.5" />
                <span>XEM ĐỊA ĐIỂM</span>
              </button>

              <a
                href={buildGoogleCalendarUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 border border-[#C9A96E] bg-transparent px-6 py-3.5 text-[11px] font-medium tracking-[0.2em] text-[#171717] uppercase transition-colors hover:bg-[#C9A96E]/18"
              >
                <CalendarPlus className="h-3.5 w-3.5 text-[#B6955A]" />
                <span>THÊM VÀO LỊCH</span>
              </a>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
