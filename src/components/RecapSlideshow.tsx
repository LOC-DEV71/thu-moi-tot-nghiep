import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Film,
  Images,
  Pause,
  Play,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import type { RecapSlide } from '../data/recapData';
import { useAmbientMusic } from './AmbientMusicContext';

interface RecapSlideshowProps {
  isOpen: boolean;
  slides: RecapSlide[];
  videoSrc: string;
  hasVideo: boolean;
  onClose: () => void;
}

export function RecapSlideshow({
  isOpen,
  slides,
  videoSrc,
  hasVideo,
  onClose,
}: RecapSlideshowProps) {
  const { isPlaying: musicPlaying, isMuted, play: playMusic, toggleMute } = useAmbientMusic();

  const [mode, setMode] = useState<'slides' | 'video'>('slides');
  const [slideIndex, setSlideIndex] = useState(0);
  const [isSlideshowPlaying, setIsSlideshowPlaying] = useState(true);
  const [progress, setProgress] = useState(0);

  const currentSlide = slides[slideIndex];

  useEffect(() => {
    if (!isOpen) return;
    setSlideIndex(0);
    setProgress(0);
    setIsSlideshowPlaying(true);
    setMode('slides');
    if (!musicPlaying) {
      void playMusic();
    }
  }, [isOpen, musicPlaying, playMusic]);

  const goNext = useCallback(() => {
    setProgress(0);
    setSlideIndex((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  const goPrev = useCallback(() => {
    setProgress(0);
    setSlideIndex((prev) => (prev - 1 + slides.length) % slides.length);
  }, [slides.length]);

  useEffect(() => {
    if (!isOpen || mode !== 'slides' || !isSlideshowPlaying || !currentSlide) return;

    const tickMs = 50;
    const step = (tickMs / currentSlide.durationMs) * 100;

    const timer = window.setInterval(() => {
      setProgress((prev) => {
        if (prev + step >= 100) {
          goNext();
          return 0;
        }
        return prev + step;
      });
    }, tickMs);

    return () => window.clearInterval(timer);
  }, [currentSlide, goNext, isOpen, isSlideshowPlaying, mode]);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === ' ' && mode === 'slides') {
        e.preventDefault();
        setIsSlideshowPlaying((p) => !p);
      } else if (e.key === 'ArrowRight' && mode === 'slides') {
        goNext();
      } else if (e.key === 'ArrowLeft' && mode === 'slides') {
        goPrev();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [goNext, goPrev, isOpen, mode, onClose]);

  return (
    <AnimatePresence>
      {isOpen && currentSlide && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Trình chiếu hồi ức tốt nghiệp"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#171717] text-[#F7F3EA]"
        >
          {mode === 'slides' && (
            <AnimatePresence mode="sync">
              <motion.img
                key={`bg-${currentSlide.id}`}
                src={currentSlide.image}
                alt=""
                aria-hidden="true"
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.24 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.0 }}
                className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover blur-2xl"
              />
            </AnimatePresence>
          )}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#171717]/85 via-[#171717]/45 to-[#171717]/95"
          />

          <div className="relative z-10 px-4 pt-4 sm:px-10 sm:pt-6">
            {mode === 'slides' && (
              <div
                aria-label="Tiến trình trình chiếu"
                className="mb-4 grid gap-1.5"
                style={{ gridTemplateColumns: `repeat(${slides.length}, minmax(0, 1fr))` }}
              >
                {slides.map((s, idx) => {
                  const width =
                    idx < slideIndex ? '100%' : idx === slideIndex ? `${progress}%` : '0%';
                  return (
                    <button
                      key={s.id}
                      type="button"
                      aria-label={`Chuyển tới ảnh ${idx + 1}: ${s.title}`}
                      onClick={() => {
                        setSlideIndex(idx);
                        setProgress(0);
                      }}
                      className="h-1 overflow-hidden bg-white/20 transition-opacity hover:opacity-100"
                    >
                      <div
                        className="h-full bg-[#C9A96E] transition-[width] duration-75"
                        style={{ width }}
                      />
                    </button>
                  );
                })}
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3 text-[11px] tracking-[0.24em] text-[#C9A96E] uppercase">
                <span>Câu Chuyện Của Chúng Ta</span>
                {mode === 'slides' && (
                  <span className="text-[#A7A29A]">
                    · {String(slideIndex + 1).padStart(2, '0')} /{' '}
                    {String(slides.length).padStart(2, '0')}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2.5">
                {hasVideo && (
                  <button
                    type="button"
                    onClick={() => setMode((m) => (m === 'slides' ? 'video' : 'slides'))}
                    className="inline-flex items-center gap-1.5 border border-white/20 px-3 py-1.5 text-[10px] tracking-[0.2em] text-[#F7F3EA] uppercase transition-colors hover:border-[#C9A96E] hover:text-[#C9A96E]"
                  >
                    {mode === 'slides' ? (
                      <>
                        <Film className="h-3.5 w-3.5" />
                        <span>Video Tổng Kết</span>
                      </>
                    ) : (
                      <>
                        <Images className="h-3.5 w-3.5" />
                        <span>Ảnh Kỷ Niệm</span>
                      </>
                    )}
                  </button>
                )}

                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={isMuted ? 'Bật âm thanh' : 'Tắt âm thanh'}
                  className="flex h-8 w-8 items-center justify-center border border-white/20 text-[#F7F3EA] transition-colors hover:border-[#C9A96E] hover:text-[#C9A96E]"
                >
                  {isMuted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Đóng trình chiếu hồi ức"
                  className="inline-flex items-center gap-1.5 border border-white/25 bg-[#171717]/60 px-3.5 py-1.5 text-[10px] tracking-[0.22em] text-[#F7F3EA] uppercase transition-colors hover:border-[#C9A96E] hover:text-[#C9A96E]"
                >
                  <span>Đóng</span>
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>

          <div className="relative z-10 flex min-h-0 flex-1 items-center justify-center px-4 py-4 sm:px-12">
            {mode === 'slides' ? (
              <div className="relative flex h-full w-full max-w-5xl items-center justify-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentSlide.id}
                    initial={{ opacity: 0, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                    className="flex max-h-[60vh] w-full items-center justify-center overflow-hidden"
                  >
                    <motion.img
                      src={currentSlide.image}
                      alt={currentSlide.title}
                      initial={{ scale: 1 }}
                      animate={{ scale: isSlideshowPlaying ? 1.06 : 1.02 }}
                      transition={{
                        duration: currentSlide.durationMs / 1000,
                        ease: 'linear',
                      }}
                      className="max-h-[60vh] w-auto max-w-full border border-white/15 object-contain shadow-2xl"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
            ) : (
              <div className="w-full max-w-4xl border border-[#C9A96E]/35 bg-black">
                <video
                  src={videoSrc}
                  controls
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="aspect-video w-full"
                />
              </div>
            )}
          </div>

          <div className="relative z-10 border-t border-white/10 bg-[#171717]/80 px-6 py-5 backdrop-blur-md sm:px-10 sm:py-6">
            {mode === 'slides' ? (
              <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-5 sm:flex-row">
                <div className="max-w-2xl text-center sm:text-left">
                  <span className="text-[10px] tracking-[0.26em] text-[#C9A96E] uppercase">
                    {currentSlide.year}
                  </span>
                  <h3 className="mt-1 font-serif-display text-2xl text-[#FFFFFF]">
                    {currentSlide.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#A7A29A] sm:text-sm">
                    {currentSlide.caption}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-2.5">
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label="Khung hình trước"
                    className="flex h-10 w-10 items-center justify-center border border-white/20 text-[#F7F3EA] transition-colors hover:border-[#C9A96E] hover:text-[#C9A96E]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsSlideshowPlaying((p) => !p)}
                    aria-label={isSlideshowPlaying ? 'Tạm dừng trình chiếu' : 'Tiếp tục trình chiếu'}
                    className="inline-flex h-10 items-center gap-2 border border-[#C9A96E] bg-[#C9A96E]/15 px-5 text-[10px] font-medium tracking-[0.22em] text-[#F7F3EA] uppercase transition-colors hover:bg-[#C9A96E] hover:text-[#171717]"
                  >
                    {isSlideshowPlaying ? (
                      <>
                        <Pause className="h-3.5 w-3.5" />
                        <span>Tạm dừng</span>
                      </>
                    ) : (
                      <>
                        <Play className="h-3.5 w-3.5" />
                        <span>Phát tiếp</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="Khung hình tiếp theo"
                    className="flex h-10 w-10 items-center justify-center border border-white/20 text-[#F7F3EA] transition-colors hover:border-[#C9A96E] hover:text-[#C9A96E]"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ) : (
              <div className="mx-auto flex max-w-4xl items-center justify-between text-xs text-[#A7A29A]">
                <span>Thước phim kỷ niệm · Đồng bộ cùng nhạc nền</span>
                <button
                  type="button"
                  onClick={() => setMode('slides')}
                  className="text-[11px] tracking-[0.2em] text-[#C9A96E] uppercase hover:underline"
                >
                  Quay lại trình chiếu ảnh
                </button>
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
