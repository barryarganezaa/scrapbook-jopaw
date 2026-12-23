import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Heart, Sparkles, RotateCcw, TicketCheck } from 'lucide-react';
import { SCRAPBOOK_DATA } from '../../data/scrapbookContent';
import { WashiTape } from '../ui/WashiTape';
import { playSfx } from '../../utils/soundManager';

interface Stage5EndingProps {
  onRestart: () => void;
}

const NO_BUTTON_TEXTS = [
  'Nggak',
  'Yakin? 🤨',
  'Eits meleset 😝',
  'Salah pencet ya?',
  'Gabisa diklik wlee',
  'Udah pencet Iya aja 💕',
];

function FilmstripBackground() {
  // Ambil semua foto (skip video) otomatis dari 3 kota
  const allPhotos = useMemo(() => {
    const photos = SCRAPBOOK_DATA.cities.flatMap((city) =>
      city.dates.flatMap((d) =>
        d.media.filter((m) => m.type === 'image').map((m) => m.src)
      )
    );
    // Gandakan kalau jumlah foto dikit biar baris selalu penuh
    return photos.length > 0 ? photos : [];
  }, []);

  if (allPhotos.length === 0) return null;

  // Bagi menjadi 4 baris dengan urutan offset berbeda supaya nggak seragam
  const rows = [
    { id: 'row-1', offset: 0, duration: 42, direction: 'left' as const },
    { id: 'row-2', offset: 4, duration: 48, direction: 'right' as const },
    { id: 'row-3', offset: 8, duration: 44, direction: 'left' as const },
    { id: 'row-4', offset: 12, duration: 50, direction: 'right' as const },
  ];

  const getRowPhotos = (offset: number) => {
    const shifted = [
      ...allPhotos.slice(offset % allPhotos.length),
      ...allPhotos.slice(0, offset % allPhotos.length),
    ];
    // Duplikasi 2x agar animasi x: 0 -> -50% loop tanpa putus
    return [...shifted, ...shifted];
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.1, ease: 'easeOut' }}
      aria-hidden="true"
      className="fixed inset-0 z-0 overflow-hidden pointer-events-none select-none flex flex-col justify-center gap-4 -rotate-3 scale-110"
    >
      {rows.map((row) => {
        const items = getRowPhotos(row.offset);
        return (
          <div key={row.id} className="flex w-max">
            <motion.div
              className="flex gap-3.5 pr-3.5"
              animate={{
                x: row.direction === 'left' ? ['0%', '-50%'] : ['-50%', '0%'],
              }}
              transition={{
                repeat: Infinity,
                repeatType: 'loop',
                duration: row.duration,
                ease: 'linear',
              }}
            >
              {items.map((src, idx) => (
                <div
                  key={`${row.id}-${idx}`}
                  className="w-28 sm:w-32 shrink-0 rounded-lg bg-white p-1.5 pb-3 shadow-sm border border-pink-soft/50"
                >
                  <div className="aspect-[4/5] w-full overflow-hidden rounded bg-pink-pale">
                    <img
                      src={src}
                      alt=""
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        );
      })}

      {/* Lapisan kabut pastel biar tiket di tengah tetap jelas terbaca */}
      <div className="fixed inset-0 bg-paper/65 backdrop-blur-[2px]" />
    </motion.div>
  );
}

export function Stage5Ending({ onRestart }: Stage5EndingProps) {
  const { ending } = SCRAPBOOK_DATA;
  const [noCount, setNoCount] = useState(0);
  const [noPosition, setNoPosition] = useState({ x: 0, y: 0 });
  const [isAccepted, setIsAccepted] = useState(false);

  const todayFormatted = new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date());

  const handleRunAway = () => {
    const randomX = Math.floor(Math.random() * 160) - 80;
    const randomY = Math.floor(Math.random() * 130) - 65;

    setNoPosition({ x: randomX, y: randomY });
    setNoCount((prev) => prev + 1);
  };

  const triggerCelebration = () => {
    const colors = ['#FF8FAB', '#FFC2D1', '#FB6F92', '#FFF3B0', '#FFFFFF'];

    playSfx('confetti', 0.7);
    confetti({
      particleCount: 90,
      spread: 75,
      origin: { y: 0.6 },
      colors,
    });

    setTimeout(() => {
      confetti({
        particleCount: 50,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.65 },
        colors,
      });
      confetti({
        particleCount: 50,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.65 },
        colors,
      });
    }, 300);
  };

  const handleAccept = () => {
    setIsAccepted(true);
    triggerCelebration();
  };

  const yesScale = Math.min(1 + noCount * 0.14, 1.7);
  const noScale = Math.max(1 - noCount * 0.1, 0.65);
  const currentNoText =
    NO_BUTTON_TEXTS[Math.min(noCount, NO_BUTTON_TEXTS.length - 1)];

  return (
    <>
      {/* Background Kolase Filmstrip muncul saat sudah klik "Iya, mau!" */}
      {isAccepted && <FilmstripBackground />}

      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -24, scale: 0.95 }}
        transition={{ type: 'spring', stiffness: 250, damping: 22 }}
        className="relative z-10 w-full max-w-sm mx-auto text-center"
      >
        <AnimatePresence mode="wait">
          {/* === STATE 1: PERTANYAAN PENUTUP === */}
          {!isAccepted ? (
            <motion.div
              key="ending-question"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9, y: -20 }}
              transition={{ type: 'spring', stiffness: 260, damping: 22 }}
            >
              <div className="mb-4">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-note-yellow px-3 py-1 text-xs font-bold text-ink border border-amber-200/70">
                  <Sparkles size={13} className="text-pink-pop" />
                  Final Question
                </span>
              </div>

              <div className="relative rounded-3xl bg-white p-7 pt-9 border-2 border-pink-soft shadow-paper overflow-visible">
                <WashiTape
                  color="pink"
                  className="absolute -top-3 left-1/2 -translate-x-1/2 -rotate-2"
                />

                <motion.div
                  animate={{ scale: [1, 1.12, 1] }}
                  transition={{
                    repeat: Infinity,
                    duration: 1.8,
                    ease: 'easeInOut',
                  }}
                  className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-pink-pale text-pink-pop border-2 border-pink-soft"
                >
                  <Heart size={30} className="fill-pink-pop" />
                </motion.div>

                <h2 className="text-2xl font-bold text-ink leading-snug">
                  {ending.question}
                </h2>

                <p className="mt-2 text-xs font-medium text-ink-muted">
                  Pilih dengan jujur ya (walau jawabannya udah ketebak sih)
                </p>

                <div className="mt-8 flex flex-col items-center gap-4 min-h-[120px] justify-center">
                  <motion.button
                    type="button"
                    onClick={handleAccept}
                    animate={{ scale: yesScale }}
                    whileHover={{ scale: yesScale * 1.04 }}
                    whileTap={{ scale: yesScale * 0.94 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 18 }}
                    className="z-10 inline-flex items-center gap-2 rounded-full bg-pink-pop px-8 py-3.5 text-sm font-bold text-white shadow-md hover:brightness-105 cursor-pointer"
                  >
                    <Heart size={16} className="fill-white" />
                    Iya, mau!
                  </motion.button>

                  <motion.button
                    type="button"
                    onClick={handleRunAway}
                    onMouseEnter={noCount > 0 ? handleRunAway : undefined}
                    animate={{
                      x: noPosition.x,
                      y: noPosition.y,
                      scale: noScale,
                    }}
                    transition={{ type: 'spring', stiffness: 380, damping: 20 }}
                    className="rounded-full bg-pink-pale border-2 border-pink-soft px-5 py-2 text-xs font-bold text-ink-muted cursor-pointer hover:bg-pink-soft/50"
                  >
                    {currentNoText}
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ) : (
            /* === STATE 2: TIKET RESMI BALIKAN (KEEPSAKE CARD) === */
            <motion.div
              key="comeback-ticket"
              initial={{ opacity: 0, scale: 0.85, rotate: -3 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 240, damping: 20 }}
              className="text-center"
            >
              <div className="mb-4">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-note-mint px-3.5 py-1 text-xs font-bold text-ink border border-emerald-200/80 shadow-xs">
                  <TicketCheck size={14} className="text-emerald-600" />
                  Officially Back Together!
                </span>
              </div>

              <div className="relative rounded-3xl bg-white border-2 border-pink-main shadow-xl overflow-hidden text-left">
                <div className="bg-pink-pale/85 px-6 pt-6 pb-5 border-b-2 border-dashed border-pink-main/50 text-center">
                  <WashiTape
                    color="yellow"
                    className="absolute -top-3 left-1/2 -translate-x-1/2 rotate-1"
                  />
                  <motion.div
                    animate={{ rotate: [0, -8, 8, 0] }}
                    transition={{
                      repeat: Infinity,
                      duration: 3,
                      ease: 'easeInOut',
                    }}
                    className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-white text-pink-pop shadow-xs border border-pink-soft"
                  >
                    <Heart size={24} className="fill-pink-pop" />
                  </motion.div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-pink-pop">
                    {ending.ticketTitle}
                  </p>
                  <h3 className="mt-1 font-handwriting text-3xl font-bold text-ink">
                    New Chapter Begins
                  </h3>
                </div>

                <div className="p-6 space-y-3 bg-white">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-semibold text-ink-muted">Date</span>
                    <span className="font-bold text-ink">{todayFormatted}</span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-semibold text-ink-muted">Passenger</span>
                    <span className="font-bold text-ink">Kamu & Aku</span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-semibold text-ink-muted">Route</span>
                    <span className="font-bold text-ink">
                      JKT → BDG → JOG → ∞
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-semibold text-ink-muted">
                      Ticket No.
                    </span>
                    <span className="font-mono font-bold text-pink-pop">
                      #LOVE-052023
                    </span>
                  </div>

                  <div className="mt-4 pt-3 border-t border-dashed border-pink-soft text-center">
                    <p className="font-handwriting text-xl text-ink leading-snug">
                      “{ending.ticketSubtitle}”
                    </p>
                  </div>
                </div>

                {/* Lengkungan sobekan tiket */}
                <span
                  aria-hidden="true"
                  className="absolute top-[138px] -left-3 h-6 w-6 rounded-full bg-paper border-r-2 border-pink-main"
                />
                <span
                  aria-hidden="true"
                  className="absolute top-[138px] -right-3 h-6 w-6 rounded-full bg-paper border-l-2 border-pink-main"
                />
              </div>

              <p className="mt-4 text-xs font-bold text-ink drop-shadow-2xs">
                Screenshot tiket ini terus kirim ke aku ya!
              </p>

              <div className="mt-4 flex items-center justify-center gap-2.5">
                <button
                  type="button"
                  onClick={triggerCelebration}
                  className="rounded-full bg-pink-pale border border-pink-soft px-4 py-2 text-xs font-bold text-pink-pop hover:bg-pink-soft/60 cursor-pointer shadow-xs"
                >
                  🎉 Konfeti lagi
                </button>

                <button
                  type="button"
                  onClick={onRestart}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white border-2 border-pink-soft px-4 py-2 text-xs font-bold text-ink hover:bg-pink-pale cursor-pointer shadow-xs"
                >
                  <RotateCcw size={13} />
                  Ulang dari awal
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </>
  );
}
