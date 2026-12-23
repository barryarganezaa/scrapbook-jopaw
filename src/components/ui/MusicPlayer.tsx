import { motion } from 'framer-motion';
import { Music, VolumeX } from 'lucide-react';

interface MusicPlayerProps {
  isPlaying: boolean;
  onToggle: () => void;
}

export function MusicPlayer({ isPlaying, onToggle }: MusicPlayerProps) {
  return (
    <motion.button
      initial={{ opacity: 0, scale: 0.5, y: -20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      whileTap={{ scale: 0.9 }}
      onClick={onToggle}
      aria-label={isPlaying ? 'Matikan musik' : 'Putar musik'}
      className="fixed top-4 right-4 z-50 flex items-center gap-2 rounded-full bg-white/90 px-3.5 py-2 text-xs font-bold text-ink border-2 border-pink-soft shadow-paper backdrop-blur-sm cursor-pointer"
    >
      <motion.span
        animate={isPlaying ? { rotate: [0, -10, 10, 0] } : { rotate: 0 }}
        transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
        className="flex h-6 w-6 items-center justify-center rounded-full bg-pink-main text-white"
      >
        {isPlaying ? <Music size={13} /> : <VolumeX size={13} />}
      </motion.span>
      <span>{isPlaying ? 'Playing' : 'Muted'}</span>
    </motion.button>
  );
}
