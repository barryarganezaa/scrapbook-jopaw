import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Sparkles, MessageCircleHeart } from 'lucide-react';
import { SCRAPBOOK_DATA } from '../../data/scrapbookContent';
import { WashiTape } from '../ui/WashiTape';

interface Stage3QuizProps {
  onNextStage: () => void;
}

const OPTION_STYLES = [
  'bg-note-yellow/75 border-amber-200/80 -rotate-1',
  'bg-note-mint/75 border-emerald-200/80 rotate-1',
  'bg-note-lavender/75 border-purple-200/80 -rotate-[0.5deg]',
  'bg-pink-pale border-pink-soft rotate-[0.8deg]',
];

export function Stage3Quiz({ onNextStage }: Stage3QuizProps) {
  const { quizzes } = SCRAPBOOK_DATA;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOptionIdx, setSelectedOptionIdx] = useState<number | null>(null);

  const currentQuiz = quizzes[currentIndex];
  const isLastQuestion = currentIndex === quizzes.length - 1;
  const hasAnswered = selectedOptionIdx !== null;
  const selectedOption = hasAnswered
    ? currentQuiz.options[selectedOptionIdx]
    : null;

  const handleSelectOption = (idx: number) => {
    setSelectedOptionIdx(idx);
  };

  const handleNext = () => {
    if (isLastQuestion) {
      onNextStage();
    } else {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOptionIdx(null);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -24, scale: 0.95 }}
      transition={{ type: 'spring', stiffness: 250, damping: 22 }}
      className="relative w-full max-w-sm mx-auto text-center"
    >
      {/* Header Badge */}
      <div className="mb-4">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-note-lavender px-3 py-1 text-xs font-bold text-ink border border-purple-200/70">
          <Sparkles size={13} className="text-pink-pop" />
          Throwback Mini-Quiz
        </span>
        <h2 className="mt-2 text-xl font-bold text-ink">
          Cek Ingatan Dulu Yuk!
        </h2>
        <p className="text-xs font-medium text-ink-muted">
          Pertanyaan {currentIndex + 1} dari {quizzes.length} — nggak ada nilai jelek kok 😝
        </p>
      </div>

      {/* Kartu Soal */}
      <div className="relative">
        <WashiTape
          color="yellow"
          className="mx-auto -mb-3 relative z-10 rotate-2"
        />

        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuiz.id}
            initial={{ opacity: 0, x: 30, rotate: 1 }}
            animate={{ opacity: 1, x: 0, rotate: 0 }}
            exit={{ opacity: 0, x: -30, rotate: -1 }}
            transition={{ type: 'spring', stiffness: 260, damping: 22 }}
            className="rounded-3xl bg-white p-6 pt-8 border-2 border-pink-soft shadow-paper"
          >
            {/* Indikator Titik Progres */}
            {quizzes.length > 1 && (
              <div className="mb-4 flex items-center justify-center gap-1.5">
                {quizzes.map((q, idx) => (
                  <span
                    key={q.id}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      idx === currentIndex
                        ? 'w-5 bg-pink-pop'
                        : idx < currentIndex
                        ? 'w-2 bg-pink-main/70'
                        : 'w-2 bg-pink-soft/70'
                    }`}
                  />
                ))}
              </div>
            )}

            {/* Teks Pertanyaan */}
            <p className="text-base font-bold text-ink leading-relaxed">
              {currentQuiz.question}
            </p>

            {/* Daftar Opsi Jawaban Ala Potongan Memo */}
            <div className="mt-5 space-y-2.5">
              {currentQuiz.options.map((option, idx) => {
                const isSelected = selectedOptionIdx === idx;
                const baseColor = OPTION_STYLES[idx % OPTION_STYLES.length];

                return (
                  <motion.button
                    key={idx}
                    type="button"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={() => handleSelectOption(idx)}
                    className={`w-full rounded-2xl border-2 px-4 py-3 text-left text-sm font-bold text-ink transition-all cursor-pointer shadow-2xs ${baseColor} ${
                      isSelected
                        ? 'ring-2 ring-pink-pop ring-offset-2 scale-[1.01]'
                        : hasAnswered
                        ? 'opacity-65 hover:opacity-100'
                        : 'hover:brightness-95'
                    }`}
                  >
                    {option.text}
                  </motion.button>
                );
              })}
            </div>

            {/* Stiker Reaksi Muncul Setelah Jawaban Dipilih */}
            <AnimatePresence mode="wait">
              {selectedOption && (
                <motion.div
                  key={`${currentQuiz.id}-${selectedOptionIdx}`}
                  initial={{ opacity: 0, scale: 0.85, y: 10, rotate: -3 }}
                  animate={{ opacity: 1, scale: 1, y: 0, rotate: -1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 18 }}
                  className="mt-5 rounded-2xl bg-pink-pale/80 border-2 border-dashed border-pink-main/60 p-4 text-left"
                >
                  <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-pink-pop mb-1">
                    <MessageCircleHeart size={14} />
                    Balasan dariku
                  </div>
                  <p className="font-handwriting text-xl text-ink leading-snug">
                    “{selectedOption.reaction}”
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Tombol Lanjut (muncul setelah memilih jawaban) */}
            <AnimatePresence>
              {hasAnswered && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-5"
                >
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.95 }}
                    onClick={handleNext}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-pink-main py-3 text-sm font-bold text-white shadow-sm hover:bg-pink-pop transition-colors cursor-pointer"
                  >
                    {isLastQuestion ? 'Buka Surat Buat Kamu' : 'Pertanyaan Berikutnya'}
                    <ArrowRight size={16} />
                  </motion.button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
