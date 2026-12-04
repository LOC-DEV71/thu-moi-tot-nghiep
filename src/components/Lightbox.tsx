import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { GalleryItem } from '../data/galleryData';

interface LightboxProps {
  items: GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

export function Lightbox({ items, activeIndex, onClose, onNavigate }: LightboxProps) {
  const isOpen = activeIndex !== null && items[activeIndex] !== undefined;
  const currentItem = activeIndex !== null ? items[activeIndex] : null;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft') {
        onNavigate((activeIndex - 1 + items.length) % items.length);
      } else if (e.key === 'ArrowRight') {
        onNavigate((activeIndex + 1) % items.length);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex, isOpen, items.length, onClose, onNavigate]);

  return (
    <AnimatePresence>
      {isOpen && currentItem && activeIndex !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={currentItem.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#171717]/95 p-4 text-[#F7F3EA] backdrop-blur-md sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex items-center justify-between border-b border-white/10 pb-4"
          >
            <div className="flex items-center gap-4 text-[11px] tracking-[0.24em] text-[#C9A96E] uppercase">
              <span>
                {String(activeIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
              </span>
              <span className="hidden text-[#A7A29A] sm:inline">· {currentItem.momentTag}</span>
              <span className="hidden text-[#A7A29A] sm:inline">· {currentItem.year}</span>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Đóng trình xem ảnh"
              className="inline-flex items-center gap-2 border border-white/20 px-3.5 py-2 text-[10px] tracking-[0.22em] text-[#F7F3EA] uppercase transition-colors hover:border-[#C9A96E] hover:text-[#C9A96E]"
            >
              <span>Đóng</span>
              <X className="h-3.5 w-3.5" />
            </button>
          </div>

          <div
            onClick={(e) => e.stopPropagation()}
            className="relative mx-auto flex min-h-0 w-full max-w-5xl flex-1 items-center justify-center py-6"
          >
            <button
              type="button"
              onClick={() => onNavigate((activeIndex - 1 + items.length) % items.length)}
              aria-label="Ảnh trước"
              className="absolute left-0 z-10 flex h-11 w-11 items-center justify-center border border-white/15 bg-[#171717]/75 text-[#F7F3EA] transition-colors hover:border-[#C9A96E] hover:text-[#C9A96E] sm:left-2"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentItem.id}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="flex max-h-[68vh] w-full items-center justify-center px-12 sm:px-16"
              >
                <img
                  src={currentItem.src}
                  alt={currentItem.alt}
                  className="max-h-[68vh] w-auto max-w-full border border-white/10 object-contain shadow-2xl"
                />
              </motion.div>
            </AnimatePresence>

            <button
              type="button"
              onClick={() => onNavigate((activeIndex + 1) % items.length)}
              aria-label="Ảnh tiếp theo"
              className="absolute right-0 z-10 flex h-11 w-11 items-center justify-center border border-white/15 bg-[#171717]/75 text-[#F7F3EA] transition-colors hover:border-[#C9A96E] hover:text-[#C9A96E] sm:right-2"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          <div
            onClick={(e) => e.stopPropagation()}
            className="mx-auto w-full max-w-3xl border-t border-white/10 pt-4 text-center"
          >
            <h3 className="font-serif-display text-xl text-[#FFFFFF] sm:text-2xl">
              {currentItem.title}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#A7A29A] sm:text-sm">
              {currentItem.caption}
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
