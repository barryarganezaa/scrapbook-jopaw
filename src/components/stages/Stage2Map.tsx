import { useState, useEffect } from 'react';
import { CuteImage } from '../ui/CuteImage';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MapPin,
  ChevronLeft,
  ChevronRight,
  X,
  CameraOff,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  Lock,
} from 'lucide-react';
import {
  SCRAPBOOK_DATA,
  type CityData,
  type CityId,
} from '../../data/scrapbookContent';
import { WashiTape } from '../ui/WashiTape';

interface Stage2MapProps {
  onNextStage: () => void;
}

const PIN_ORDER: Record<CityId, number> = {
  jakarta: 0,
  bandung: 1,
  jogja: 2,
};

export function Stage2Map({ onNextStage }: Stage2MapProps) {
  const [view, setView] = useState<'polaroid' | 'map'>('polaroid');
  const [jopawIndex, setJopawIndex] = useState(0);
  const [viewedJopaw, setViewedJopaw] = useState<number[]>([0]);
  const [visitedCities, setVisitedCities] = useState<CityId[]>([]);
  const [selectedCity, setSelectedCity] = useState<CityData | null>(null);
  const [selectedDateIndex, setSelectedDateIndex] = useState(0);
  const [mediaIndex, setMediaIndex] = useState(0);

  const { jopawGallery, cities } = SCRAPBOOK_DATA;
  const currentJopaw = jopawGallery[jopawIndex];
  const hasViewedAllJopaw = viewedJopaw.length === jopawGallery.length;
  const hasVisitedAllCities = visitedCities.length === cities.length;

  // Preload foto berikutnya biar pas di-tap langsung muncul
  useEffect(() => {
    const nextJopaw = jopawGallery[(jopawIndex + 1) % jopawGallery.length];
    if (nextJopaw) {
      const img = new Image();
      img.src = nextJopaw.src;
    }
  }, [jopawIndex, jopawGallery]);

  useEffect(() => {
    if (!selectedCity) return;
    const dateItem = selectedCity.dates[selectedDateIndex];
    if (!dateItem) return;
    dateItem.media.forEach((m) => {
      if (m.type === 'image') {
        const img = new Image();
        img.src = m.src;
      }
    });
  }, [selectedCity, selectedDateIndex]);

  const goToJopaw = (nextIdx: number) => {
    setJopawIndex(nextIdx);
    setViewedJopaw((prev) =>
      prev.includes(nextIdx) ? prev : [...prev, nextIdx]
    );
  };

  const handleOpenCity = (city: CityData) => {
    setSelectedCity(city);
    setSelectedDateIndex(0);
    setMediaIndex(0);
    if (!visitedCities.includes(city.id)) {
      setVisitedCities((prev) => [...prev, city.id]);
    }
  };

  const handleCloseModal = () => {
    setSelectedCity(null);
  };

  const handleSwitchDate = (idx: number) => {
    setSelectedDateIndex(idx);
    setMediaIndex(0);
  };

  const activeDate = selectedCity ? selectedCity.dates[selectedDateIndex] : null;
  const activeMedia =
    activeDate && activeDate.media.length > 0
      ? activeDate.media[mediaIndex]
      : null;

  return (
    <div className="relative w-full">
      <AnimatePresence mode="wait">
        {/* === SUB-VIEW 1: POLAROID PEMBUKA (JOPAW) === */}
        {view === 'polaroid' && (
          <motion.div
            key="polaroid-intro"
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 240, damping: 22 }}
            className="w-full max-w-sm mx-auto text-center"
          >
            <div className="mb-4">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-pink-pale px-3 py-1 text-xs font-bold text-pink-pop border border-pink-soft">
                <Sparkles size={13} />
                My Favorite Person
              </span>
              <h2 className="mt-2 text-xl font-bold text-ink">
                Sebelum lihat peta kita...
              </h2>
              <p className="text-xs text-ink-muted font-medium">
                Tap fotonya buat ganti ({jopawIndex + 1}/{jopawGallery.length})
              </p>
            </div>

            {/* Bingkai Polaroid */}
            <div className="relative mx-auto w-[280px]">
              <WashiTape
                color={currentJopaw.tapeColor}
                className="mx-auto -mb-3 relative z-10 -rotate-2"
              />
              <motion.div
                key={currentJopaw.id}
                initial={{
                  opacity: 0,
                  rotate: currentJopaw.rotation - 4,
                  scale: 0.92,
                }}
                animate={{
                  opacity: 1,
                  rotate: currentJopaw.rotation,
                  scale: 1,
                }}
                transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                onClick={() =>
                  goToJopaw((jopawIndex + 1) % jopawGallery.length)
                }
                className="cursor-pointer rounded-xl bg-white p-3 pb-5 shadow-paper border border-pink-soft/60 select-none active:scale-[0.98] transition-transform"
              >
                <div className="aspect-[4/5] w-full overflow-hidden rounded-lg bg-pink-pale">
                  <CuteImage
                    src={currentJopaw.src}
                    alt={currentJopaw.caption}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <p className="mt-3 font-handwriting text-2xl text-ink leading-tight">
                  {currentJopaw.caption}
                </p>
              </motion.div>
            </div>

            {/* Indikator Titik Progres */}
            <div className="mt-4 flex items-center justify-center gap-1.5">
              {jopawGallery.map((item, idx) => {
                const isSeen = viewedJopaw.includes(idx);
                const isCurrent = idx === jopawIndex;
                return (
                  <span
                    key={item.id}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      isCurrent
                        ? 'w-5 bg-pink-pop'
                        : isSeen
                        ? 'w-2 bg-pink-main/70'
                        : 'w-2 bg-pink-soft/70'
                    }`}
                  />
                );
              })}
            </div>

            {/* Navigasi & Tombol Lanjut */}
            <div className="mt-4 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() =>
                  goToJopaw(
                    (jopawIndex - 1 + jopawGallery.length) % jopawGallery.length
                  )
                }
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white border-2 border-pink-soft text-ink shadow-2xs cursor-pointer hover:bg-pink-pale"
                aria-label="Foto sebelumnya"
              >
                <ChevronLeft size={18} />
              </button>

              <motion.button
                type="button"
                disabled={!hasViewedAllJopaw}
                whileTap={hasViewedAllJopaw ? { scale: 0.95 } : undefined}
                animate={
                  hasViewedAllJopaw ? { scale: [1, 1.06, 1] } : { scale: 1 }
                }
                transition={{ duration: 0.35 }}
                onClick={() => setView('map')}
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold transition-colors ${
                  hasViewedAllJopaw
                    ? 'bg-pink-main text-white shadow-sm hover:bg-pink-pop cursor-pointer'
                    : 'bg-pink-pale text-ink-muted border border-pink-soft cursor-not-allowed'
                }`}
              >
                {hasViewedAllJopaw ? (
                  <>
                    Lihat Peta Kita
                    <ArrowRight size={16} />
                  </>
                ) : (
                  <>
                    <Lock size={14} />
                    Lihat dulu ({viewedJopaw.length}/{jopawGallery.length})
                  </>
                )}
              </motion.button>

              <button
                type="button"
                onClick={() =>
                  goToJopaw((jopawIndex + 1) % jopawGallery.length)
                }
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white border-2 border-pink-soft text-ink shadow-2xs cursor-pointer hover:bg-pink-pale"
                aria-label="Foto berikutnya"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </motion.div>
        )}

        {/* === SUB-VIEW 2: PETA PULAU JAWA INTERAKTIF === */}
        {view === 'map' && (
          <motion.div
            key="java-map"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ type: 'spring', stiffness: 240, damping: 24 }}
            className="w-full max-w-md mx-auto text-center"
          >
            <div className="mb-4">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-note-yellow px-3 py-1 text-xs font-bold text-ink border border-amber-200/70">
                <MapPin size={13} className="text-pink-pop" />
                Our Little Journey Map
              </span>
              <h2 className="mt-2 text-xl font-bold text-ink">
                Jejak Kita di Pulau Jawa
              </h2>
              <p className="text-xs text-ink-muted font-medium">
                Tap tiap titik kota buat buka kenangannya ✨
              </p>
            </div>

            {/* Kartu Peta SVG */}
            <div className="relative rounded-3xl bg-white p-4 pt-6 border-2 border-pink-soft shadow-paper">
              <WashiTape
                color="mint"
                className="absolute -top-3 left-1/2 -translate-x-1/2 rotate-1"
              />

              <svg
                viewBox="0 0 600 220"
                className="w-full h-auto overflow-visible"
                role="img"
                aria-label="Peta Pulau Jawa dengan titik Jakarta, Bandung, dan Yogyakarta"
              >
                {/* 1. Isi warna pastel pink muncul lembut setelah garis hampir selesai digambar */}
                <motion.path
                  d="M28,96 C38,68 78,60 112,68 C142,74 176,82 214,84 C252,86 286,76 322,86 C358,96 396,86 438,98 C482,110 526,112 562,130 C578,138 584,154 574,166 C560,180 518,176 476,166 C438,156 398,162 356,154 C318,148 274,150 232,144 C192,138 148,142 106,132 C68,124 22,124 28,96 Z"
                  fill="#FFE5EC"
                  stroke="none"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.4, duration: 0.7, ease: 'easeOut' }}
                />

                {/* 2. Animasi menggambar garis luar Pulau Jawa */}
                <motion.path
                  d="M28,96 C38,68 78,60 112,68 C142,74 176,82 214,84 C252,86 286,76 322,86 C358,96 396,86 438,98 C482,110 526,112 562,130 C578,138 584,154 574,166 C560,180 518,176 476,166 C438,156 398,162 356,154 C318,148 274,150 232,144 C192,138 148,142 106,132 C68,124 22,124 28,96 Z"
                  fill="none"
                  stroke="#FF8FAB"
                  strokeWidth="4"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.7, ease: 'easeInOut' }}
                />

                {/* 3. Animasi garis rute putus-putus Jakarta - Bandung - Jogja */}
                <motion.path
                  d="M112,72 Q132,96 162,108 T318,138"
                  fill="none"
                  stroke="#FB6F92"
                  strokeWidth="2.5"
                  strokeDasharray="6 6"
                  strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 0.75 }}
                  transition={{ delay: 1.85, duration: 0.95, ease: 'easeInOut' }}
                />

                {/* 4. Titik Pin 3 Kota Pop-up Berurutan (Jakarta -> Bandung -> Yogyakarta) */}
                {cities.map((city) => {
                  const isVisited = visitedCities.includes(city.id);
                  const popDelay = 2.0 + (PIN_ORDER[city.id] ?? 0) * 0.4;

                  return (
                    <motion.g
                      key={city.id}
                      onClick={() => handleOpenCity(city)}
                      className="cursor-pointer group"
                      style={{ transformOrigin: `${city.pinX}px ${city.pinY}px` }}
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{
                        delay: popDelay,
                        type: 'spring',
                        stiffness: 380,
                        damping: 18,
                      }}
                    >
                      {/* Hit area besar buat jempol di layar HP */}
                      <circle
                        cx={city.pinX}
                        cy={city.pinY}
                        r="26"
                        fill="transparent"
                      />

                      {/* Efek pulse lembut */}
                      <motion.circle
                        cx={city.pinX}
                        cy={city.pinY}
                        r="14"
                        fill={city.color}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{
                          opacity: [0.45, 0.1, 0.45],
                          scale: [1, 1.5, 1],
                        }}
                        transition={{
                          delay: popDelay + 0.35,
                          repeat: Infinity,
                          duration: 2.2,
                          ease: 'easeInOut',
                        }}
                      />

                      {/* Pin utama */}
                      <circle
                        cx={city.pinX}
                        cy={city.pinY}
                        r="9"
                        fill={isVisited ? '#4A353B' : city.color}
                        stroke="#FFFFFF"
                        strokeWidth="3"
                      />

                      {/* Label Kota */}
                      <text
                        x={city.pinX + city.labelOffset.x}
                        y={city.pinY + city.labelOffset.y}
                        textAnchor="middle"
                        fill="#4A353B"
                        className="text-[13px] font-bold select-none"
                      >
                        {city.name} {isVisited ? '✓' : ''}
                      </text>
                    </motion.g>
                  );
                })}
              </svg>

              {/* Shortcut Tombol Kota (muncul berurutan mengikuti pin) */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 2.9, duration: 0.4 }}
                className="mt-4 flex flex-wrap items-center justify-center gap-2"
              >
                {cities.map((city) => {
                  const isVisited = visitedCities.includes(city.id);
                  return (
                    <button
                      key={city.id}
                      type="button"
                      onClick={() => handleOpenCity(city)}
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold border transition-all cursor-pointer ${
                        isVisited
                          ? 'bg-note-mint border-emerald-300/60 text-ink'
                          : 'bg-pink-pale border-pink-soft text-ink hover:bg-pink-soft/60'
                      }`}
                    >
                      {isVisited ? (
                        <CheckCircle2 size={13} className="text-emerald-600" />
                      ) : (
                        <MapPin size={13} className="text-pink-pop" />
                      )}
                      {city.name}
                      <span className="text-[10px] opacity-70">
                        ({city.dates.length})
                      </span>
                    </button>
                  );
                })}
              </motion.div>
            </div>

            {/* Footer Progres & Tombol Lanjut */}
            <div className="mt-5 flex flex-col items-center gap-3">
              <p className="text-xs font-semibold text-ink-muted">
                {visitedCities.length}/3 kota sudah dibuka
              </p>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setView('polaroid')}
                  className="rounded-full bg-white border-2 border-pink-soft px-4 py-2 text-xs font-bold text-ink hover:bg-pink-pale cursor-pointer"
                >
                  ← Polaroid
                </button>

                <motion.button
                  type="button"
                  disabled={!hasVisitedAllCities}
                  whileTap={hasVisitedAllCities ? { scale: 0.95 } : undefined}
                  animate={hasVisitedAllCities ? { scale: [1, 1.06, 1] } : { scale: 1 }}
                  transition={{ duration: 0.35 }}
                  onClick={onNextStage}
                  className={`inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-sm font-bold transition-colors ${
                    hasVisitedAllCities
                      ? 'bg-pink-main text-white shadow-sm hover:bg-pink-pop cursor-pointer'
                      : 'bg-pink-pale text-ink-muted border border-pink-soft cursor-not-allowed'
                  }`}
                >
                  {hasVisitedAllCities ? (
                    <>
                      Lanjut
                      <ArrowRight size={15} />
                    </>
                  ) : (
                    <>
                      <Lock size={14} />
                      Buka semua ({visitedCities.length}/{cities.length})
                    </>
                  )}
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* === MODAL KENANGAN PER KOTA === */}
      <AnimatePresence>
        {selectedCity && activeDate && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleCloseModal}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#2B1D21]/65 backdrop-blur-[2px] p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 16 }}
              transition={{ type: 'spring', stiffness: 280, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-sm max-h-[88dvh] overflow-y-auto rounded-3xl bg-paper p-5 border-2 border-pink-soft shadow-xl"
            >
              {/* Header Modal */}
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-pink-pop">
                    {selectedCity.name} • {selectedCity.badge}
                  </span>
                  <h3 className="text-lg font-bold text-ink leading-tight">
                    {activeDate.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={handleCloseModal}
                  aria-label="Tutup"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white border border-pink-soft text-ink hover:bg-pink-pale cursor-pointer"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Tab Tanggal */}
              {selectedCity.dates.length > 1 && (
                <div className="mt-3 flex gap-1.5 overflow-x-auto pb-1">
                  {selectedCity.dates.map((d, idx) => (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => handleSwitchDate(idx)}
                      className={`shrink-0 rounded-full px-3 py-1 text-xs font-bold border transition-colors cursor-pointer ${
                        idx === selectedDateIndex
                          ? 'bg-pink-main border-pink-main text-white'
                          : 'bg-white border-pink-soft text-ink-muted hover:bg-pink-pale'
                      }`}
                    >
                      {d.date}
                    </button>
                  ))}
                </div>
              )}

              {/* Area Media */}
              <div className="mt-4">
                {activeMedia ? (
                  <div className="rounded-2xl bg-white p-2.5 shadow-paper border border-pink-soft/70">
                    <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-pink-pale">
                      {activeMedia.type === 'image' ? (
                        <CuteImage
                          src={activeMedia.src}
                          alt={activeDate.title}
                          style={{
                            objectPosition: activeMedia.objectPosition ?? 'center',
                          }}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <video
                          key={activeMedia.src}
                          src={activeMedia.src}
                          controls
                          playsInline
                          preload="metadata"
                          className="h-full w-full object-cover bg-black"
                        />
                      )}
                    </div>

                    {activeDate.media.length > 1 && (
                      <div className="mt-2.5 flex items-center justify-between px-1">
                        <button
                          type="button"
                          onClick={() =>
                            setMediaIndex(
                              (prev) =>
                                (prev - 1 + activeDate.media.length) %
                                activeDate.media.length
                            )
                          }
                          className="flex h-8 w-8 items-center justify-center rounded-full bg-pink-pale text-ink hover:bg-pink-soft cursor-pointer"
                        >
                          <ChevronLeft size={16} />
                        </button>
                        <span className="text-xs font-bold text-ink-muted">
                          {mediaIndex + 1} / {activeDate.media.length}
                          {activeMedia.type === 'video' ? ' • Video' : ''}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setMediaIndex(
                              (prev) => (prev + 1) % activeDate.media.length
                            )
                          }
                          className="flex h-8 w-8 items-center justify-center rounded-full bg-pink-pale text-ink hover:bg-pink-soft cursor-pointer"
                        >
                          <ChevronRight size={16} />
                        </button>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="rounded-2xl bg-note-yellow/75 border-2 border-dashed border-amber-300/80 p-5 text-center shadow-paper">
                    <div className="mx-auto mb-2.5 flex h-11 w-11 items-center justify-center rounded-full bg-white text-pink-pop shadow-xs">
                      <CameraOff size={20} />
                    </div>
                    <p className="text-xs font-bold uppercase tracking-wider text-ink-muted">
                      {activeDate.date} • Lost Photos
                    </p>
                    <p className="mt-2 font-handwriting text-xl text-ink leading-relaxed">
                      “{activeDate.note}”
                    </p>
                  </div>
                )}
              </div>

              {/* Deskripsi & Highlights */}
              <div className="mt-4 rounded-2xl bg-white p-3.5 border border-pink-soft/70">
                <p className="text-xs font-bold text-pink-pop mb-1.5">
                  📅 {activeDate.date}
                </p>
                <ul className="space-y-1 text-xs font-medium text-ink">
                  {activeDate.highlights.map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-pink-main">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                {activeMedia && (
                  <p className="mt-3 pt-2.5 border-t border-dashed border-pink-soft font-handwriting text-lg text-ink leading-snug">
                    {activeDate.note}
                  </p>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
