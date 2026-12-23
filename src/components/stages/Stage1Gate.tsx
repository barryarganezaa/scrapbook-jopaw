import { useState, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Heart, Lock, Sparkles, HelpCircle } from 'lucide-react';
import { SCRAPBOOK_DATA } from '../../data/scrapbookContent';
import { WashiTape } from '../ui/WashiTape';
import { playSfx, preloadSfx } from '../../utils/soundManager';
import { useEffect } from 'react';

interface Stage1GateProps {
  onUnlock: () => void;
}

export function Stage1Gate({ onUnlock }: Stage1GateProps) {
  const [input, setInput] = useState('');
  const [wrongCount, setWrongCount] = useState(0);
  const [shakeKey, setShakeKey] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [isUnlocked, setIsUnlocked] = useState(false);

  const { gate } = SCRAPBOOK_DATA;

  useEffect(() => {
    preloadSfx('confetti');
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isUnlocked) return;

    const normalizedInput = input.trim().toLowerCase();
    const normalizedAnswer = gate.answer.trim().toLowerCase();

    if (normalizedInput === normalizedAnswer) {
      setIsUnlocked(true);

      playSfx('confetti', 0.65);
      setTimeout(() => {
        confetti({
          particleCount: 70,
          spread: 65,
          origin: { y: 0.6 },
          colors: ['#FF8FAB', '#FFC2D1', '#FB6F92', '#FFF3B0', '#FFFFFF'],
        });
      }, 80);

      // Delay sebentar biar animasi unlock & confetti kelihatan sebelum pindah halaman
      setTimeout(() => {
        onUnlock();
      }, 950);
    } else {
      setWrongCount((prev) => prev + 1);
      setShakeKey((prev) => prev + 1);
      setInput('');
    }
  };

  // Ambil pesan ledekan sesuai jumlah salah
  const currentWrongMessage =
    wrongCount > 0
      ? gate.wrongMessages[Math.min(wrongCount - 1, gate.wrongMessages.length - 1)]
      : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -30, scale: 0.95 }}
      transition={{ type: 'spring', stiffness: 260, damping: 22 }}
      className="relative w-full max-w-sm mx-auto"
    >
      {/* Hiasan Selotip di Atas Sampul */}
      <WashiTape
        color="pink"
        className="mx-auto -mb-3 relative z-10 -rotate-2"
      />

      {/* Kartu Sampul Jurnal */}
      <div className="relative rounded-3xl bg-white p-7 pt-9 border-2 border-pink-soft shadow-paper text-center overflow-visible">
        {/* Stiker Dekorasi Pojok */}
        <motion.div
          animate={{ rotate: [12, 18, 12], y: [0, -3, 0] }}
          transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
          className="absolute -top-4 -right-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-note-yellow border-2 border-white shadow-sm text-pink-pop"
        >
          <Sparkles size={20} />
        </motion.div>

        {/* Ikon Gembok / Hati */}
        <motion.div
          animate={
            isUnlocked
              ? { scale: [1, 1.3, 1], rotate: [0, -10, 10, 0] }
              : { scale: 1 }
          }
          className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-pink-pale text-pink-pop border-2 border-pink-soft"
        >
          {isUnlocked ? (
            <Heart size={30} className="fill-pink-pop" />
          ) : (
            <Lock size={28} />
          )}
        </motion.div>

        <h1 className="text-2xl font-bold text-ink tracking-tight">
          {gate.title}
        </h1>
        <p className="mt-1.5 text-xs font-semibold uppercase tracking-wider text-ink-muted">
          Special Access Only
        </p>

        {/* Kotak Pertanyaan */}
        <div className="mt-5 rounded-2xl bg-pink-pale/60 p-4 border border-pink-soft/70">
          <p className="text-sm font-semibold text-ink leading-relaxed">
            {gate.question}
          </p>
        </div>

        {/* Form Input dengan Animasi Shake */}
        <form onSubmit={handleSubmit} className="mt-4 space-y-3">
          <motion.div
            key={shakeKey}
            animate={
              shakeKey > 0
                ? { x: [0, -10, 10, -8, 8, -4, 4, 0] }
                : { x: 0 }
            }
            transition={{ duration: 0.45 }}
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={isUnlocked}
              placeholder="Ketik jawabannya di sini..."
              className="w-full rounded-2xl border-2 border-pink-soft bg-paper px-4 py-3 text-center text-sm font-bold text-ink placeholder:font-medium placeholder:text-ink-muted/60 focus:border-pink-main focus:outline-none transition-colors"
            />
          </motion.div>

          {/* Pesan Ledekan Saat Salah */}
          <AnimatePresence mode="wait">
            {currentWrongMessage && !isUnlocked && (
              <motion.p
                key={wrongCount}
                initial={{ opacity: 0, y: -6, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0 }}
                className="text-xs font-bold text-pink-pop"
              >
                {currentWrongMessage}
              </motion.p>
            )}
          </AnimatePresence>

          <motion.button
            type="submit"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.96 }}
            disabled={isUnlocked}
            className="w-full rounded-2xl bg-pink-main py-3.5 text-sm font-bold text-white shadow-sm hover:bg-pink-pop active:bg-pink-pop transition-colors cursor-pointer disabled:opacity-70"
          >
            {isUnlocked ? 'Yeay! Membuka halaman... ✨' : 'Buka Gembok 💌'}
          </motion.button>
        </form>

        {/* Tombol Hint Muncul Setelah 2x Salah */}
        <AnimatePresence>
          {wrongCount >= 2 && !isUnlocked && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="mt-4 pt-3 border-t border-dashed border-pink-soft"
            >
              {!showHint ? (
                <button
                  type="button"
                  onClick={() => setShowHint(true)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-note-mint px-3 py-1 text-xs font-bold text-ink shadow-2xs cursor-pointer hover:brightness-95"
                >
                  <HelpCircle size={13} />
                  Butuh contekan dikit?
                </button>
              ) : (
                <motion.p
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="font-handwriting text-lg text-ink bg-note-yellow/70 rounded-xl px-3 py-1.5 -rotate-1"
                >
                  Hint: {gate.hint}
                </motion.p>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
