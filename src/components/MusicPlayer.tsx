import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Disc3, Pause, Play, Volume2, VolumeX, ChevronDown, ChevronUp } from 'lucide-react';
import { graduationConfig } from '../data/graduationConfig';
import { useAmbientMusic } from './AmbientMusicContext';

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds <= 0) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export function MusicPlayer() {
  const {
    isPlaying,
    isMuted,
    volume,
    currentTime,
    duration,
    isUsingFallback,
    play,
    togglePlay,
    toggleMute,
    setVolume,
    seek,
  } = useAmbientMusic();

  const [expanded, setExpanded] = useState(false);
  const progressPercent = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <aside
      aria-label="Trình phát nhạc nền"
      className="fixed right-4 bottom-4 z-40 sm:right-6 sm:bottom-6"
    >
      <div className="border border-[#C9A96E]/35 bg-[#171717]/92 text-[#F7F3EA] shadow-[0_14px_38px_rgba(0,0,0,0.28)] backdrop-blur-md">
        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-b border-[#C9A96E]/20"
            >
              <div className="w-64 px-4 pt-3.5 pb-3 sm:w-72">
                <div className="mb-2 flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-[10px] tracking-[0.22em] text-[#C9A96E] uppercase">
                      {isUsingFallback ? 'Giai Điệu Piano Dự Phòng' : 'Nhạc Nền Kỷ Niệm'}
                    </p>
                    <p className="truncate font-serif-display text-sm text-[#FFFFFF]">
                      {graduationConfig.music.title}
                    </p>
                    <p className="truncate text-[11px] text-[#A7A29A]">
                      {graduationConfig.music.artist}
                    </p>
                  </div>
                </div>

                {duration > 0 && !isUsingFallback && (
                  <div className="mb-3">
                    <div
                      role="slider"
                      tabIndex={0}
                      aria-label="Tiến trình bài hát"
                      aria-valuemin={0}
                      aria-valuemax={Math.round(duration)}
                      aria-valuenow={Math.round(currentTime)}
                      onClick={(e) => {
                        const rect = e.currentTarget.getBoundingClientRect();
                        const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
                        seek(ratio * duration);
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'ArrowRight') seek(currentTime + 5);
                        if (e.key === 'ArrowLeft') seek(currentTime - 5);
                      }}
                      className="group relative h-1.5 w-full cursor-pointer bg-white/15"
                    >
                      <div
                        className="h-full bg-[#C9A96E] transition-[width] duration-150"
                        style={{ width: `${progressPercent}%` }}
                      />
                    </div>
                    <div className="mt-1 flex justify-between text-[10px] tracking-wider text-[#A7A29A]">
                      <span>{formatTime(currentTime)}</span>
                      <span>{formatTime(duration)}</span>
                    </div>
                  </div>
                )}

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={toggleMute}
                    aria-label={isMuted ? 'Bật tiếng' : 'Tắt tiếng'}
                    className="text-[#A7A29A] transition-colors hover:text-[#C9A96E]"
                  >
                    {isMuted || volume === 0 ? (
                      <VolumeX className="h-3.5 w-3.5" />
                    ) : (
                      <Volume2 className="h-3.5 w-3.5" />
                    )}
                  </button>
                  <input
                    type="range"
                    aria-label="Âm lượng"
                    min={0}
                    max={1}
                    step={0.01}
                    value={isMuted ? 0 : volume}
                    onChange={(e) => setVolume(parseFloat(e.target.value))}
                    className="h-1 flex-1 cursor-pointer appearance-none bg-white/20 accent-[#C9A96E]"
                  />
                  <span className="w-7 text-right text-[10px] text-[#A7A29A]">
                    {Math.round((isMuted ? 0 : volume) * 100)}%
                  </span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex items-center gap-2.5 px-3 py-2 sm:px-3.5 sm:py-2.5">
          <button
            type="button"
            onClick={() => void (isPlaying ? togglePlay() : play())}
            aria-label={isPlaying ? 'Tạm dừng nhạc nền' : 'Phát nhạc nền'}
            className="flex h-8 w-8 shrink-0 items-center justify-center border border-[#C9A96E]/55 bg-[#C9A96E]/12 text-[#C9A96E] transition-colors hover:bg-[#C9A96E] hover:text-[#171717]"
          >
            {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="ml-0.5 h-3.5 w-3.5" />}
          </button>

          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="flex min-w-0 max-w-[145px] items-center gap-2 text-left sm:max-w-[185px]"
            aria-expanded={expanded}
            aria-label="Mở rộng điều khiển nhạc"
          >
            <Disc3
              className={`h-3.5 w-3.5 shrink-0 text-[#C9A96E] ${isPlaying ? 'animate-spin' : ''}`}
              style={{ animationDuration: '8s' }}
            />
            <div className="min-w-0">
              <p className="truncate text-[11px] font-medium tracking-wide text-[#F7F3EA]">
                {graduationConfig.music.title}
              </p>
              <p className="text-[9px] tracking-[0.18em] text-[#A7A29A] uppercase">
                {isPlaying ? 'Đang phát' : 'Đã tạm dừng'}
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={toggleMute}
            aria-label={isMuted ? 'Bật tiếng nhạc nền' : 'Tắt tiếng nhạc nền'}
            className="hidden h-7 w-7 items-center justify-center text-[#A7A29A] transition-colors hover:text-[#C9A96E] sm:flex"
          >
            {isMuted || volume === 0 ? (
              <VolumeX className="h-3.5 w-3.5" />
            ) : (
              <Volume2 className="h-3.5 w-3.5" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-label={expanded ? 'Thu gọn trình phát nhạc' : 'Mở rộng trình phát nhạc'}
            className="flex h-7 w-6 items-center justify-center text-[#A7A29A] transition-colors hover:text-[#F7F3EA]"
          >
            {expanded ? (
              <ChevronDown className="h-3.5 w-3.5" />
            ) : (
              <ChevronUp className="h-3.5 w-3.5" />
            )}
          </button>
        </div>
      </div>
    </aside>
  );
}
