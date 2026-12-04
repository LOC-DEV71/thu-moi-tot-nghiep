import { useRef, useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { CalendarPlus, CheckCircle2, Clock, MapPin, Navigation, Shirt, Users } from 'lucide-react';
import { graduationConfig } from '../data/graduationConfig';
import { buildGoogleCalendarUrl, downloadGraduationIcs } from '../utils/calendar';

interface RsvpFormState {
  fullName: string;
  contact: string;
  guests: string;
  message: string;
}

interface RsvpErrors {
  fullName?: string;
  contact?: string;
  guests?: string;
}

function validateContact(value: string): boolean {
  const trimmed = value.trim();
  const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
  const digitsOnly = trimmed.replace(/[\s\-().+]/g, '');
  const isPhone = /^\d{8,15}$/.test(digitsOnly);
  return isEmail || isPhone;
}

export function EventSection() {
  const rsvpNameRef = useRef<HTMLInputElement>(null);
  const [form, setForm] = useState<RsvpFormState>({
    fullName: '',
    contact: '',
    guests: '1',
    message: '',
  });
  const [errors, setErrors] = useState<RsvpErrors>({});
  const [submittedGuest, setSubmittedGuest] = useState<RsvpFormState | null>(null);

  const focusRsvpForm = () => {
    const el = document.getElementById('rsvp-card');
    el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    window.setTimeout(() => {
      rsvpNameRef.current?.focus();
    }, 350);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors: RsvpErrors = {};

    if (form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Vui lòng nhập họ và tên của bạn.';
    }
    if (!validateContact(form.contact)) {
      nextErrors.contact = 'Vui lòng nhập địa chỉ email hoặc số điện thoại hợp lệ.';
    }
    const guestCount = Number(form.guests);
    if (!Number.isInteger(guestCount) || guestCount < 1 || guestCount > 6) {
      nextErrors.guests = 'Vui lòng chọn từ 1 đến 6 người tham dự.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmittedGuest({ ...form, fullName: form.fullName.trim(), contact: form.contact.trim() });
  };

  return (
    <section
      id="graduation-day"
      aria-label="Thông tin ngày lễ tốt nghiệp và xác nhận tham dự"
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
              08 / Ngày Lễ Tốt Nghiệp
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

            <button
              type="button"
              onClick={focusRsvpForm}
              className="inline-flex items-center gap-2 border border-[#C9A96E] px-5 py-3 text-[10px] font-medium tracking-[0.2em] text-[#171717] uppercase transition-colors hover:bg-[#C9A96E]/20"
            >
              <Users className="h-3.5 w-3.5 text-[#B6955A]" />
              <span>XÁC NHẬN THAM DỰ</span>
            </button>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Thông tin chi tiết & Bản đồ */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-8 lg:col-span-7"
          >
            <div className="grid grid-cols-1 gap-6 border border-[#171717]/12 bg-[#FFFFFF] p-6 sm:grid-cols-2 sm:p-8">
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

            <div
              id="graduation-day-map"
              className="border border-[#171717]/15 bg-[#FFFFFF] p-2.5"
            >
              <div className="aspect-[16/9] w-full overflow-hidden bg-[#EFE9DA]">
                <iframe
                  title="Bản đồ Trường Đại học Giao thông Vận tải TP.HCM Cơ sở 1"
                  src={graduationConfig.event.googleMapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0 grayscale-[20%] contrast-[1.02]"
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
            </div>
          </motion.div>

          {/* Biểu mẫu Xác nhận tham dự */}
          <motion.div
            id="rsvp-card"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="border border-[#C9A96E]/45 bg-[#FFFFFF] p-7 shadow-[0_24px_56px_rgba(23,23,23,0.06)] sm:p-9">
              <p className="text-[10px] font-medium tracking-[0.28em] text-[#C9A96E] uppercase">
                Phản Hồi Lời Mời
              </p>
              <h3 className="mt-2 font-serif-display text-3xl text-[#171717]">
                Xác Nhận Tham Dự
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#5C5852] sm:text-sm">
                Hãy cho tôi biết bạn sẽ đến chung vui để tôi có thể đón tiếp chu đáo và lưu giữ những
                tấm ảnh kỷ niệm cùng nhau vào chiều 27/12.
              </p>

              {submittedGuest ? (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-8 border border-[#C9A96E]/50 bg-[#F7F3EA] p-6 text-center"
                >
                  <CheckCircle2 className="mx-auto h-9 w-9 text-[#B6955A]" />
                  <h4 className="mt-3 font-serif-display text-2xl text-[#171717]">
                    Cảm ơn {submittedGuest.fullName}
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-[#5C5852] sm:text-sm">
                    Xác nhận tham dự cho{' '}
                    <span className="font-medium text-[#171717]">
                      {submittedGuest.guests} người
                    </span>{' '}
                    đã được ghi nhận. Rất mong được đón tiếp bạn vào lúc 15:00 ngày{' '}
                    {graduationConfig.event.dateDisplay}.
                  </p>
                  {submittedGuest.message && (
                    <p className="mt-4 border-t border-[#171717]/10 pt-3 font-editorial text-base italic text-[#242320]">
                      “{submittedGuest.message}”
                    </p>
                  )}
                  <button
                    type="button"
                    onClick={() => setSubmittedGuest(null)}
                    className="mt-6 text-[10px] font-medium tracking-[0.22em] text-[#B6955A] uppercase hover:underline"
                  >
                    Cập Nhật Thông Tin
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
                  <div>
                    <label
                      htmlFor="rsvp-name"
                      className="block text-[10px] font-medium tracking-[0.22em] text-[#5C5852] uppercase"
                    >
                      Họ và tên *
                    </label>
                    <input
                      ref={rsvpNameRef}
                      id="rsvp-name"
                      type="text"
                      required
                      placeholder="Ví dụ: Trần Minh Quân"
                      value={form.fullName}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, fullName: e.target.value }));
                        if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                      }}
                      className="mt-2 w-full border-b border-[#171717]/25 bg-transparent py-2.5 text-sm text-[#171717] placeholder:text-[#A7A29A] focus:border-[#C9A96E] focus:outline-none"
                    />
                    {errors.fullName && (
                      <p role="alert" className="mt-1.5 text-xs text-[#9E3F3F]">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="rsvp-contact"
                      className="block text-[10px] font-medium tracking-[0.22em] text-[#5C5852] uppercase"
                    >
                      Email hoặc Số điện thoại *
                    </label>
                    <input
                      id="rsvp-contact"
                      type="text"
                      required
                      placeholder="email@example.com hoặc 09xx xxx xxx"
                      value={form.contact}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, contact: e.target.value }));
                        if (errors.contact) setErrors((prev) => ({ ...prev, contact: undefined }));
                      }}
                      className="mt-2 w-full border-b border-[#171717]/25 bg-transparent py-2.5 text-sm text-[#171717] placeholder:text-[#A7A29A] focus:border-[#C9A96E] focus:outline-none"
                    />
                    {errors.contact && (
                      <p role="alert" className="mt-1.5 text-xs text-[#9E3F3F]">
                        {errors.contact}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="rsvp-guests"
                      className="block text-[10px] font-medium tracking-[0.22em] text-[#5C5852] uppercase"
                    >
                      Số người tham dự
                    </label>
                    <select
                      id="rsvp-guests"
                      value={form.guests}
                      onChange={(e) => setForm((prev) => ({ ...prev, guests: e.target.value }))}
                      className="mt-2 w-full border-b border-[#171717]/25 bg-transparent py-2.5 text-sm text-[#171717] focus:border-[#C9A96E] focus:outline-none"
                    >
                      {[1, 2, 3, 4, 5, 6].map((n) => (
                        <option key={n} value={n}>
                          {n} người
                        </option>
                      ))}
                    </select>
                    {errors.guests && (
                      <p role="alert" className="mt-1.5 text-xs text-[#9E3F3F]">
                        {errors.guests}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="rsvp-message"
                      className="block text-[10px] font-medium tracking-[0.22em] text-[#5C5852] uppercase"
                    >
                      Lời chúc & Ghi chú
                    </label>
                    <textarea
                      id="rsvp-message"
                      rows={3}
                      placeholder="Gửi vài lời chúc tốt nghiệp hoặc thời gian bạn dự kiến tới nhé..."
                      value={form.message}
                      onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
                      className="mt-2 w-full resize-none border border-[#171717]/15 bg-[#F7F3EA]/45 p-3 text-sm text-[#171717] placeholder:text-[#A7A29A] focus:border-[#C9A96E] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#171717] py-4 text-[11px] font-medium tracking-[0.24em] text-[#F7F3EA] uppercase transition-colors duration-300 hover:bg-[#C9A96E] hover:text-[#171717]"
                  >
                    Xác Nhận Tham Dự
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
