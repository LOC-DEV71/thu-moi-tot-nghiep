import { motion } from 'framer-motion';
import { CalendarPlus, Clock, MapPin, Navigation, Shirt } from 'lucide-react';
import { graduationConfig } from '../data/graduationConfig';
import { buildGoogleCalendarUrl, downloadGraduationIcs } from '../utils/calendar';

export function EventSection() {
  return (
    <section
      id="graduation-day"
      aria-label="Thông tin ngày lễ tốt nghiệp và địa điểm"
      className="relative border-b border-[#C9A96E]/25 bg-[#F7F3EA] py-14 text-[#171717] sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10 flex flex-col justify-between gap-6 border-b border-[#171717]/12 pb-6 md:flex-row md:items-end"
        >
          <div>
            <p className="text-[11px] font-medium tracking-[0.28em] text-[#C9A96E] uppercase">
              07 / Ngày Lễ Tốt Nghiệp
            </p>
            <h2 className="mt-3 font-serif-display text-4xl font-normal text-[#171717] sm:text-5xl">
              Thông Tin Buổi Lễ & Địa Điểm
            </h2>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={graduationConfig.event.googleMapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#171717] px-5 py-3 text-[10px] font-medium tracking-[0.2em] text-[#F7F3EA] uppercase transition-colors hover:bg-[#C9A96E] hover:text-[#171717]"
            >
              <Navigation className="h-3.5 w-3.5 text-[#C9A96E]" />
              <span>CHỈ ĐƯỜNG</span>
            </a>

            <button
              type="button"
              onClick={downloadGraduationIcs}
              className="inline-flex items-center gap-2 border border-[#171717]/30 px-5 py-3 text-[10px] font-medium tracking-[0.2em] text-[#171717] uppercase transition-colors hover:border-[#171717] hover:bg-[#171717] hover:text-[#F7F3EA]"
            >
              <CalendarPlus className="h-3.5 w-3.5" />
              <span>THÊM VÀO LỊCH</span>
            </button>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Thông tin chi tiết buổi lễ */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="grid h-full grid-cols-1 gap-6 border border-[#171717]/12 bg-[#FFFFFF] p-6 sm:grid-cols-2 sm:p-8">
              <div>
                <div className="flex items-center gap-2 text-[10px] tracking-[0.24em] text-[#C9A96E] uppercase">
                  <Clock className="h-3.5 w-3.5" />
                  <span>Ngày & Giờ Tổ Chức</span>
                </div>
                <p className="mt-2 font-serif-display text-2xl text-[#171717]">
                  {graduationConfig.event.dateDisplay}
                </p>
                <p className="mt-1 text-sm text-[#5C5852]">{graduationConfig.event.dayOfWeek}</p>
                <p className="mt-1 text-sm font-medium text-[#171717]">
                  {graduationConfig.event.timeDisplay}
                </p>
                <p className="mt-1 text-xs text-[#A7A29A]">{graduationConfig.event.doorsOpen}</p>
              </div>

              <div>
                <div className="flex items-center gap-2 text-[10px] tracking-[0.24em] text-[#C9A96E] uppercase">
                  <MapPin className="h-3.5 w-3.5" />
                  <span>Địa Điểm Tổ Chức</span>
                </div>
                <p className="mt-2 font-serif-display text-xl text-[#171717]">
                  {graduationConfig.event.venueName}
                </p>
                <p className="mt-1 text-sm font-medium text-[#242320]">
                  {graduationConfig.event.venueHall}
                </p>
                <p className="mt-1 text-sm text-[#5C5852]">
                  {graduationConfig.event.address}, {graduationConfig.event.city}
                </p>
              </div>

              <div className="border-t border-[#171717]/10 pt-5 sm:col-span-2">
                <div className="flex items-center gap-2 text-[10px] tracking-[0.24em] text-[#C9A96E] uppercase">
                  <Shirt className="h-3.5 w-3.5" />
                  <span>Trang Phục Tham Dự</span>
                </div>
                <p className="mt-1.5 font-serif-display text-lg text-[#171717]">
                  {graduationConfig.event.dressCode}
                </p>
                <p className="mt-0.5 text-xs text-[#5C5852]">
                  {graduationConfig.event.dressCodeNote}
                </p>
              </div>

              <div className="border-t border-[#171717]/10 pt-5 sm:col-span-2">
                <p className="text-[10px] tracking-[0.24em] text-[#C9A96E] uppercase">
                  Hướng Dẫn Tham Dự
                </p>
                <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#5C5852] sm:text-sm">
                  {graduationConfig.event.attendanceInstructions.map((note) => (
                    <li key={note} className="flex gap-2.5">
                      <span className="mt-2 h-1 w-1 shrink-0 bg-[#C9A96E]" />
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>

          {/* Bản đồ Google Maps */}
          <motion.div
            id="graduation-day-map"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.85, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col border border-[#171717]/15 bg-[#FFFFFF] p-2.5 lg:col-span-6"
          >
            <div className="min-h-[300px] flex-1 overflow-hidden bg-[#EFE9DA]">
              <iframe
                title="Bản đồ Trường Đại học Giao thông Vận tải TP.HCM Cơ sở 1"
                src={graduationConfig.event.googleMapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[300px] w-full border-0 grayscale-[20%] contrast-[1.02]"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 px-2 pt-2.5 pb-1 text-[11px] text-[#5C5852]">
              <span>
                {graduationConfig.event.venueName} · {graduationConfig.event.venueHall}
              </span>
              <a
                href={buildGoogleCalendarUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[10px] font-medium tracking-[0.2em] text-[#B6955A] uppercase hover:underline"
              >
                Mở Google Calendar
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
