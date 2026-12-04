import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { AmbientMusicProvider, useAmbientMusic } from './components/AmbientMusicContext';
import { CustomCursor } from './components/CustomCursor';
import { EditorialNav } from './components/EditorialNav';
import { EventSection } from './components/EventSection';
import { FinalSection } from './components/FinalSection';
import { GallerySection } from './components/GallerySection';
import { IntroSection } from './components/IntroSection';
import { InvitationSection } from './components/InvitationSection';
import { LetterSection } from './components/LetterSection';
import { MusicPlayer } from './components/MusicPlayer';
import { ProfileSection } from './components/ProfileSection';
import { RecapSection } from './components/RecapSection';
import { TimelineSection } from './components/TimelineSection';
import { graduationConfig } from './data/graduationConfig';

function GraduationExperience() {
  const { play } = useAmbientMusic();
  const [hasOpened, setHasOpened] = useState<boolean>(() => {
    if (typeof window !== 'undefined' && window.location.hash && window.location.hash !== '#beginning') {
      return true;
    }
    return false;
  });
  const [transitionActive, setTransitionActive] = useState(false);

  // Scroll to deep hash on initial mount when opened via anchor
  useEffect(() => {
    if (hasOpened && window.location.hash && window.location.hash !== '#beginning') {
      const target = document.getElementById(window.location.hash.slice(1));
      target?.scrollIntoView({ behavior: 'auto' });
    }
  }, [hasOpened]);

  const handleOpenInvitation = useCallback(() => {
    void play();
    setTransitionActive(true);
    setHasOpened(true);

    window.setTimeout(() => {
      const el = document.getElementById('invitation');
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 260);

    window.setTimeout(() => {
      setTransitionActive(false);
    }, 900);
  }, [play]);

  return (
    <div className="relative min-h-screen bg-[#F7F3EA] text-[#171717]">
      <CustomCursor />
      <EditorialNav visible={hasOpened} />

      {/* Cinematic Chapter Transition Curtain */}
      <AnimatePresence>
        {transitionActive && (
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#171717]/90 backdrop-blur-sm"
          >
            <p className="text-[10px] tracking-[0.34em] text-[#C9A96E] uppercase">
              {graduationConfig.graduate.fullName}
            </p>
            <p className="mt-2 font-serif-display text-2xl tracking-[0.14em] text-[#FFFFFF]">
              {graduationConfig.concept.name}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <main>
        <IntroSection hasOpened={hasOpened} onOpenInvitation={handleOpenInvitation} />

        {hasOpened && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          >
            <InvitationSection />
            <ProfileSection />
            <GallerySection />
            <TimelineSection />
            <RecapSection />
            <LetterSection />
            <EventSection />
            <FinalSection />
          </motion.div>
        )}
      </main>

      <MusicPlayer />
    </div>
  );
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <AmbientMusicProvider>
        <GraduationExperience />
      </AmbientMusicProvider>
    </MotionConfig>
  );
}

export default App;
