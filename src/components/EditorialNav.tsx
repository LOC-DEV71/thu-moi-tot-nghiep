import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { graduationConfig } from '../data/graduationConfig';

const NAV_LINKS = [
  { href: '#invitation', label: 'Thiệp mời' },
  { href: '#about', label: 'Giới thiệu' },
  { href: '#gallery', label: 'Thư viện' },
  { href: '#timeline', label: 'Hành trình' },
  { href: '#recap', label: 'Hồi ức' },
  { href: '#letter', label: 'Lá thư' },
  { href: '#graduation-day', label: 'Buổi lễ' },
];

export function EditorialNav({ visible }: { visible: boolean }) {
  const [scrolledPastHero, setScrolledPastHero] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolledPastHero(window.scrollY > window.innerHeight * 0.55);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && scrolledPastHero && (
        <motion.header
          initial={{ opacity: 0, y: -18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -18 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="fixed top-0 right-0 left-0 z-30 border-b border-[#171717]/10 bg-[#F7F3EA]/90 backdrop-blur-md"
        >
          <nav
            aria-label="Điều hướng chính"
            className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3.5 sm:px-10"
          >
            <a
              href="#beginning"
              className="font-serif-display text-sm tracking-[0.14em] text-[#171717] uppercase"
            >
              {graduationConfig.concept.name}
            </a>

            <ul className="hidden items-center gap-6 lg:flex">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[10px] font-medium tracking-[0.2em] text-[#5C5852] uppercase transition-colors hover:text-[#171717]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            <a
              href="#rsvp-card"
              className="border border-[#171717] px-4 py-1.5 text-[10px] font-medium tracking-[0.2em] text-[#171717] uppercase transition-colors hover:bg-[#171717] hover:text-[#F7F3EA]"
            >
              Xác nhận
            </a>
          </nav>
        </motion.header>
      )}
    </AnimatePresence>
  );
}
