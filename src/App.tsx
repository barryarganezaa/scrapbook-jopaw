import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Stage1Gate } from './components/stages/Stage1Gate';
import { Stage2Map } from './components/stages/Stage2Map';
import { Stage3Quiz } from './components/stages/Stage3Quiz';
import { Stage4Letter } from './components/stages/Stage4Letter';
import { Stage5Ending } from './components/stages/Stage5Ending';
import { MusicPlayer } from './components/ui/MusicPlayer';
import { playMainBgm, toggleMuteBgm } from './utils/soundManager';

export function App() {
  const [stage, setStage] = useState<number>(1);
  const [isFading, setIsFading] = useState<boolean>(false);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const handleUnlock = () => {
    // Mulai lagu utama langsung di event unlock agar tidak diblokir browser HP
    playMainBgm(0.45);
    setIsPlaying(true);

    setIsFading(true);
    setTimeout(() => {
      setStage(2);
      setTimeout(() => {
        setIsFading(false);
      }, 250);
    }, 650);
  };

  const handleToggleMusic = () => {
    const playingNow = toggleMuteBgm();
    setIsPlaying(playingNow);
  };

  return (
    <main className="relative min-h-dvh w-full overflow-x-hidden px-5 py-10 flex flex-col items-center justify-center">
      {/* Tombol Musik Melayang (muncul setelah gembok terbuka) */}
      {stage > 1 && (
        <MusicPlayer isPlaying={isPlaying} onToggle={handleToggleMusic} />
      )}

      {/* Overlay transisi fade out gelap hangat */}
      <AnimatePresence>
        {isFading && (
          <motion.div
            key="fade-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55, ease: 'easeInOut' }}
            className="fixed inset-0 z-50 bg-[#2B1D21] pointer-events-none"
          />
        )}
      </AnimatePresence>

      {/* Kontainer Utama Perpindahan Halaman */}
      <div className="w-full max-w-md mx-auto">
        <AnimatePresence mode="wait">
          {stage === 1 && (
            <Stage1Gate key="stage-1" onUnlock={handleUnlock} />
          )}

          {stage === 2 && (
            <Stage2Map key="stage-2" onNextStage={() => setStage(3)} />
          )}

          {stage === 3 && (
            <Stage3Quiz key="stage-3" onNextStage={() => setStage(4)} />
          )}

          {stage === 4 && (
            <Stage4Letter key="stage-4" onNextStage={() => setStage(5)} />
          )}

          {stage === 5 && (
            <Stage5Ending key="stage-5" onRestart={() => setStage(1)} />
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}

export default App;
