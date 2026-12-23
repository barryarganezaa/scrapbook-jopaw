import { motion } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';

interface MusicPlayerProps {
  isPlaying: boolean;
  onToggle: () => void;
}

export function MusicPlayer({ isPlaying, onToggle }: MusicPlayerProps) {
  return (
    <motion.button
      type="button"
      onClick={onToggle}
      whileTap={{ scale: 0.92 }}
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      aria-label={isPlaying ? 'Matikan musik' : 'Nyalakan musik'}
      className="fixed top-3.5 right-3.5 z-40 flex h-9 w-9 sm:h-auto sm:w-auto items-center justify-center gap-1.5 rounded-full bg-white/90 backdrop-blur-sm border border-pink-soft text-pink-pop shadow-sm hover:bg-pink-pale transition-colors cursor-pointer sm:px-3 sm:py-1.5"
    >
      <motion.span
        animate={isPlaying ? { scale: [1, 1.15, 1] } : { scale: 1 }}
        transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
        className="flex items-center justify-center"
      >
        {isPlaying ? <Volume2 size={16} /> : <VolumeX size={16} className="text-ink-muted" />}
      </motion.span>

      <span className="hidden sm:inline text-xs font-bold text-ink">
        {isPlaying ? 'Playing' : 'Muted'}
      </span>
    </motion.button>
  );
}
