import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, ArrowRight, Sparkles, X, Pin } from 'lucide-react';
import { SCRAPBOOK_DATA } from '../../data/scrapbookContent';
import { WashiTape } from '../ui/WashiTape';

interface Stage4LetterProps {
  onNextStage: () => void;
}

const STICKY_COLORS: Record<string, string> = {
  yellow: 'bg-note-yellow border-amber-300/80',
  mint: 'bg-note-mint border-emerald-300/80',
  lavender: 'bg-note-lavender border-purple-300/80',
};

export function Stage4Letter({ onNextStage }: Stage4LetterProps) {
  const { letter } = SCRAPBOOK_DATA;
  const [isOpen, setIsOpen] = useState(false);
  const [activeNote, setActiveNote] = useState<{
    id: number;
    color: string;
    text: string;
  } | null>(null);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -24, scale: 0.95 }}
      transition={{ type: 'spring', stiffness: 250, damping: 22 }}
      className="relative w-full max-w-sm mx-auto text-center"
    >
      {/* Header Badge */}
      <div className="mb-5">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-pink-pale px-3 py-1 text-xs font-bold text-pink-pop border border-pink-soft">
          <Sparkles size={13} />
          A Little Note For You
        </span>
        <h2 className="mt-2 text-xl font-bold text-ink">
          {isOpen ? 'Baca pelan-pelan ya...' : 'Ada surat buat kamu'}
        </h2>
        {!isOpen && (
          <p className="text-xs font-medium text-ink-muted">
            Tap segel hatinya buat buka amplopnya 💌
          </p>
        )}
      </div>

      <AnimatePresence mode="wait">
        {/* === STATE 1: AMPLOP TERTUTUP === */}
        {!isOpen ? (
          <motion.div
            key="envelope-closed"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9, y: 12 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
            className="flex flex-col items-center justify-center py-6"
          >
            <motion.button
              type="button"
              onClick={() => setIsOpen(true)}
              whileHover={{ scale: 1.03, rotate: -1 }}
              whileTap={{ scale: 0.96 }}
              aria-label="Buka amplop surat"
              className="relative w-[300px] h-[200px] rounded-2xl bg-pink-soft border-2 border-pink-main/50 shadow-paper cursor-pointer overflow-hidden focus:outline-none"
            >
              {/* Lipatan segitiga atas amplop */}
              <svg
                viewBox="0 0 300 120"
                className="absolute top-0 left-0 w-full h-auto pointer-events-none"
                preserveAspectRatio="none"
              >
                <path
                  d="M0,0 L150,105 L300,0 Z"
                  fill="#FFE5EC"
                  stroke="#FF8FAB"
                  strokeWidth="2"
                />
              </svg>

              {/* Lipatan bawah halus */}
              <svg
                viewBox="0 0 300 120"
                className="absolute bottom-0 left-0 w-full h-auto pointer-events-none opacity-60"
                preserveAspectRatio="none"
              >
                <path d="M0,120 L150,40 L300,120 Z" fill="#FF8FAB" />
              </svg>

              {/* Segel Hati di Tengah */}
              <motion.div
                animate={{ scale: [1, 1.12, 1] }}
                transition={{
                  repeat: Infinity,
                  duration: 1.8,
                  ease: 'easeInOut',
                }}
                className="absolute top-[86px] left-1/2 -translate-x-1/2 -translate-y-1/2 flex h-14 w-14 items-center justify-center rounded-full bg-pink-pop text-white border-4 border-white shadow-md"
              >
                <Heart size={24} className="fill-white" />
              </motion.div>

              {/* Label Kecil di Bawah Amplop */}
              <span className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-white/85 px-3 py-0.5 font-handwriting text-lg text-ink shadow-2xs">
                For Jopaw 💕
              </span>
            </motion.button>
          </motion.div>
        ) : (
          /* === STATE 2: SURAT TERBUKA + STICKY NOTES === */
          <motion.div
            key="letter-opened"
            initial={{ opacity: 0, y: 40, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: 'spring', stiffness: 220, damping: 22 }}
            className="text-left"
          >
            {/* Kertas Surat Bergaris */}
            <div className="relative">
              <WashiTape
                color="pink"
                className="mx-auto -mb-3 relative z-10 -rotate-2"
              />

              <div
                className="rounded-3xl bg-white p-6 pt-8 border-2 border-pink-soft shadow-paper"
                style={{
                  backgroundImage:
                    'repeating-linear-gradient(transparent, transparent 29px, #FFE5EC 30px)',
                }}
              >
                <p className="font-handwriting text-2xl font-bold text-pink-pop mb-3">
                  {letter.greeting}
                </p>

                <div className="space-y-3 text-sm font-medium text-ink leading-[30px]">
                  {letter.paragraphs.map((paragraph, idx) => (
                    <motion.p
                      key={idx}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.15 + idx * 0.18 }}
                    >
                      {paragraph}
                    </motion.p>
                  ))}
                </div>

                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.55 }}
                  className="mt-5 pt-2 font-handwriting text-2xl font-bold text-ink text-right"
                >
                  {letter.closing}
                </motion.p>
              </div>
            </div>

            {/* Sticky Notes Harapan (bisa di-tap buat zoom) */}
            <div className="mt-5">
              <p className="text-[11px] font-bold uppercase tracking-wider text-ink-muted text-center mb-2.5">
                Catatan kecil buat ke depannya (tap buat perbesar)
              </p>

              <div className="grid grid-cols-2 gap-3">
                {letter.stickyNotes.map((note, idx) => {
                  const colorClass =
                    STICKY_COLORS[note.color] ?? STICKY_COLORS.yellow;
                  const tiltClass = idx % 2 === 0 ? '-rotate-2' : 'rotate-2';

                  return (
                    <motion.button
                      key={note.id}
                      type="button"
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.65 + idx * 0.1 }}
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.96 }}
                      onClick={() => setActiveNote(note)}
                      className={`relative rounded-xl border p-3.5 pt-5 text-left shadow-paper cursor-pointer ${colorClass} ${tiltClass}`}
                    >
                      <Pin
                        size={13}
                        className="absolute top-2 right-2 text-pink-pop fill-pink-pop/40 rotate-45"
                      />
                      <p className="font-handwriting text-lg text-ink leading-snug line-clamp-3">
                        {note.text}
                      </p>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* Tombol Lanjut ke Tahap 5 */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
              className="mt-6 flex items-center justify-center gap-2.5"
            >
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="rounded-full bg-white border-2 border-pink-soft px-4 py-2 text-xs font-bold text-ink hover:bg-pink-pale cursor-pointer"
              >
                Tutup amplop
              </button>

              <motion.button
                type="button"
                whileTap={{ scale: 0.95 }}
                onClick={onNextStage}
                className="inline-flex items-center gap-1.5 rounded-full bg-pink-main px-5 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-pink-pop transition-colors cursor-pointer"
              >
                Satu pertanyaan lagi
                <ArrowRight size={15} />
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Modal Zoom Sticky Note */}
      <AnimatePresence>
        {activeNote && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveNote(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#2B1D21]/60 backdrop-blur-[2px] p-5"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.85, rotate: -4 }}
              animate={{ opacity: 1, scale: 1, rotate: -1 }}
              exit={{ opacity: 0, scale: 0.85 }}
              transition={{ type: 'spring', stiffness: 300, damping: 22 }}
              onClick={(e) => e.stopPropagation()}
              className={`relative w-full max-w-[280px] rounded-2xl border-2 p-6 pt-8 shadow-xl text-center ${
                STICKY_COLORS[activeNote.color] ?? STICKY_COLORS.yellow
              }`}
            >
              <button
                type="button"
                onClick={() => setActiveNote(null)}
                aria-label="Tutup catatan"
                className="absolute top-3 right-3 flex h-7 w-7 items-center justify-center rounded-full bg-white/80 text-ink hover:bg-white cursor-pointer"
              >
                <X size={14} />
              </button>

              <Pin
                size={18}
                className="mx-auto mb-3 text-pink-pop fill-pink-pop/40"
              />
              <p className="font-handwriting text-2xl text-ink leading-relaxed">
                “{activeNote.text}”
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
