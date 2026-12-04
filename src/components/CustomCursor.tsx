import { useEffect, useRef, useState } from 'react';

export function CustomCursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [cursorLabel, setCursorLabel] = useState<string | null>(null);
  const [isPointerHover, setIsPointerHover] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine) and (hover: hover)').matches;
    const wideDesktop = window.innerWidth >= 1024;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || !wideDesktop || reducedMotion) return;

    setEnabled(true);

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let visible = false;
    let idleTimer = 0;
    let rafId = 0;

    const setVisibility = (show: boolean) => {
      visible = show;
      const opacity = show ? '1' : '0';
      if (ringRef.current) ringRef.current.style.opacity = opacity;
      if (dotRef.current) dotRef.current.style.opacity = opacity;
    };

    const evaluateTarget = (x: number, y: number) => {
      const target = document.elementFromPoint(x, y) as HTMLElement | null;
      const interactive = target?.closest<HTMLElement>(
        '[data-cursor], a, button, input, select, textarea, [role="button"]'
      );
      if (interactive) {
        setCursorLabel(interactive.getAttribute('data-cursor'));
        setIsPointerHover(true);
      } else {
        setCursorLabel(null);
        setIsPointerHover(false);
      }
    };

    const handleMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!visible) {
        ringX = mouseX;
        ringY = mouseY;
        setVisibility(true);
      }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }
      evaluateTarget(mouseX, mouseY);

      window.clearTimeout(idleTimer);
      idleTimer = window.setTimeout(() => setVisibility(false), 3000);
    };

    const handleScrollOrClick = () => {
      if (!visible || mouseX < 0 || mouseY < 0) return;
      requestAnimationFrame(() => evaluateTarget(mouseX, mouseY));
    };

    const handleLeave = () => {
      setVisibility(false);
      setCursorLabel(null);
      setIsPointerHover(false);
    };

    const animate = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }
      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    window.addEventListener('scroll', handleScrollOrClick, { passive: true });
    window.addEventListener('click', handleScrollOrClick);
    document.addEventListener('mouseleave', handleLeave);
    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(idleTimer);
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('scroll', handleScrollOrClick);
      window.removeEventListener('click', handleScrollOrClick);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[9999] -translate-x-1/2 -translate-y-1/2 opacity-0 transition-[width,height,background-color,border-color,opacity] duration-200 ease-out"
        style={{
          width: cursorLabel ? 62 : isPointerHover ? 42 : 28,
          height: cursorLabel ? 62 : isPointerHover ? 42 : 28,
          borderRadius: '9999px',
          border: cursorLabel
            ? '1px solid rgba(201, 169, 110, 0.9)'
            : isPointerHover
              ? '1px solid rgba(201, 169, 110, 0.7)'
              : '1px solid rgba(201, 169, 110, 0.45)',
          backgroundColor: cursorLabel
            ? 'rgba(23, 23, 23, 0.85)'
            : isPointerHover
              ? 'rgba(201, 169, 110, 0.08)'
              : 'transparent',
          backdropFilter: cursorLabel ? 'blur(4px)' : 'none',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {cursorLabel && (
          <span className="text-[9px] font-medium tracking-[0.22em] text-[#F7F3EA] uppercase">
            {cursorLabel}
          </span>
        )}
      </div>
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[9999] h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#C9A96E] opacity-0 transition-opacity duration-200"
      />
    </>
  );
}
