import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { graduationConfig } from '../data/graduationConfig';

interface AmbientMusicContextValue {
  isPlaying: boolean;
  isMuted: boolean;
  volume: number;
  currentTime: number;
  duration: number;
  isUsingFallback: boolean;
  hasInteracted: boolean;
  play: () => Promise<void>;
  pause: () => void;
  togglePlay: () => Promise<void>;
  toggleMute: () => void;
  setVolume: (next: number) => void;
  seek: (seconds: number) => void;
}

const AmbientMusicContext = createContext<AmbientMusicContextValue | null>(null);

// Gentle nostalgic chord progression for Web Audio fallback when MP3 is unavailable
const FALLBACK_CHORDS: number[][] = [
  [261.63, 329.63, 392.0, 493.88], // Cmaj7
  [220.0, 261.63, 329.63, 392.0], // Am7
  [174.61, 220.0, 261.63, 329.63], // Fmaj7
  [196.0, 246.94, 293.66, 392.0], // G6
];

export function AmbientMusicProvider({ children }: { children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fallbackCtxRef = useRef<AudioContext | null>(null);
  const fallbackGainRef = useRef<GainNode | null>(null);
  const fallbackIntervalRef = useRef<number | null>(null);
  const chordStepRef = useRef(0);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolumeState] = useState(graduationConfig.music.defaultVolume);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isUsingFallback, setIsUsingFallback] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

  const stopFallbackEngine = useCallback(() => {
    if (fallbackIntervalRef.current !== null) {
      window.clearInterval(fallbackIntervalRef.current);
      fallbackIntervalRef.current = null;
    }
    if (fallbackCtxRef.current && fallbackCtxRef.current.state === 'running') {
      void fallbackCtxRef.current.suspend();
    }
  }, []);

  const triggerFallbackChord = useCallback((ctx: AudioContext, master: GainNode) => {
    const chord = FALLBACK_CHORDS[chordStepRef.current % FALLBACK_CHORDS.length];
    chordStepRef.current += 1;
    const now = ctx.currentTime;

    chord.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const noteGain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      osc.type = idx === 0 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, now);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(880, now);

      const onset = now + idx * 0.08;
      noteGain.gain.setValueAtTime(0.0001, onset);
      noteGain.gain.exponentialRampToValueAtTime(0.085, onset + 0.55);
      noteGain.gain.exponentialRampToValueAtTime(0.0001, onset + 3.7);

      osc.connect(filter);
      filter.connect(noteGain);
      noteGain.connect(master);

      osc.start(onset);
      osc.stop(onset + 3.8);
    });
  }, []);

  const startFallbackEngine = useCallback(async () => {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    if (!fallbackCtxRef.current) {
      const ctx = new AudioCtx();
      const master = ctx.createGain();
      master.gain.value = isMuted ? 0 : volume * 0.45;
      master.connect(ctx.destination);
      fallbackCtxRef.current = ctx;
      fallbackGainRef.current = master;
    }

    const ctx = fallbackCtxRef.current;
    const master = fallbackGainRef.current;
    if (!ctx || !master) return;

    if (ctx.state === 'suspended') {
      await ctx.resume();
    }

    master.gain.setValueAtTime(isMuted ? 0 : volume * 0.45, ctx.currentTime);
    triggerFallbackChord(ctx, master);

    if (fallbackIntervalRef.current !== null) {
      window.clearInterval(fallbackIntervalRef.current);
    }
    fallbackIntervalRef.current = window.setInterval(() => {
      if (fallbackCtxRef.current && fallbackGainRef.current) {
        triggerFallbackChord(fallbackCtxRef.current, fallbackGainRef.current);
      }
    }, 3600);
  }, [isMuted, triggerFallbackChord, volume]);

  useEffect(() => {
    const audio = new Audio(graduationConfig.music.src);
    audio.loop = true;
    audio.preload = 'metadata';
    audio.volume = graduationConfig.music.defaultVolume;
    audioRef.current = audio;

    const onLoadedMetadata = () => {
      if (Number.isFinite(audio.duration)) {
        setDuration(audio.duration);
      }
    };

    const onTimeUpdate = () => {
      setCurrentTime(audio.currentTime);
    };

    const onError = () => {
      setIsUsingFallback(true);
    };

    const onEnded = () => {
      setIsPlaying(false);
    };

    audio.addEventListener('loadedmetadata', onLoadedMetadata);
    audio.addEventListener('timeupdate', onTimeUpdate);
    audio.addEventListener('error', onError);
    audio.addEventListener('ended', onEnded);

    return () => {
      audio.pause();
      audio.removeEventListener('loadedmetadata', onLoadedMetadata);
      audio.removeEventListener('timeupdate', onTimeUpdate);
      audio.removeEventListener('error', onError);
      audio.removeEventListener('ended', onEnded);
      stopFallbackEngine();
      if (fallbackCtxRef.current) {
        void fallbackCtxRef.current.close();
      }
    };
  }, [stopFallbackEngine]);

  const play = useCallback(async () => {
    setHasInteracted(true);
    const audio = audioRef.current;

    if (audio && !isUsingFallback) {
      try {
        audio.volume = volume;
        audio.muted = isMuted;
        await audio.play();
        setIsPlaying(true);
        return;
      } catch {
        setIsUsingFallback(true);
      }
    }

    await startFallbackEngine();
    setIsPlaying(true);
  }, [isMuted, isUsingFallback, startFallbackEngine, volume]);

  const pause = useCallback(() => {
    const audio = audioRef.current;
    if (audio && !audio.paused) {
      audio.pause();
    }
    stopFallbackEngine();
    setIsPlaying(false);
  }, [stopFallbackEngine]);

  const togglePlay = useCallback(async () => {
    if (isPlaying) {
      pause();
    } else {
      await play();
    }
  }, [isPlaying, pause, play]);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const next = !prev;
      if (audioRef.current) {
        audioRef.current.muted = next;
      }
      if (fallbackGainRef.current && fallbackCtxRef.current) {
        fallbackGainRef.current.gain.setValueAtTime(
          next ? 0 : volume * 0.45,
          fallbackCtxRef.current.currentTime
        );
      }
      return next;
    });
  }, [volume]);

  const setVolume = useCallback(
    (next: number) => {
      const clamped = Math.min(1, Math.max(0, next));
      setVolumeState(clamped);
      if (clamped > 0 && isMuted) {
        setIsMuted(false);
      }
      if (audioRef.current) {
        audioRef.current.volume = clamped;
        audioRef.current.muted = clamped === 0;
      }
      if (fallbackGainRef.current && fallbackCtxRef.current) {
        fallbackGainRef.current.gain.setValueAtTime(
          clamped * 0.45,
          fallbackCtxRef.current.currentTime
        );
      }
    },
    [isMuted]
  );

  const seek = useCallback((seconds: number) => {
    const audio = audioRef.current;
    if (!audio || !Number.isFinite(audio.duration) || audio.duration <= 0) return;
    const clamped = Math.min(audio.duration, Math.max(0, seconds));
    audio.currentTime = clamped;
    setCurrentTime(clamped);
  }, []);

  return (
    <AmbientMusicContext.Provider
      value={{
        isPlaying,
        isMuted,
        volume,
        currentTime,
        duration,
        isUsingFallback,
        hasInteracted,
        play,
        pause,
        togglePlay,
        toggleMute,
        setVolume,
        seek,
      }}
    >
      {children}
    </AmbientMusicContext.Provider>
  );
}

export function useAmbientMusic(): AmbientMusicContextValue {
  const ctx = useContext(AmbientMusicContext);
  if (!ctx) {
    throw new Error('useAmbientMusic must be used inside AmbientMusicProvider');
  }
  return ctx;
}
