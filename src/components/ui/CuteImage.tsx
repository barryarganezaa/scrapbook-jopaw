import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, ImageOff } from 'lucide-react';

interface CuteImageProps {
  src: string;
  alt: string;
  className?: string;
  style?: React.CSSProperties;
}

export function CuteImage({ src, alt, className = '', style }: CuteImageProps) {
  const [status, setStatus] = useState<'loading' | 'loaded' | 'error'>('loading');

  // Reset status loading setiap kali src foto berganti
  useEffect(() => {
    setStatus('loading');
  }, [src]);

  return (
    <div className="relative h-full w-full overflow-hidden bg-pink-pale">
      {/* Animasi Loading Gemas */}
      <AnimatePresence>
        {status === 'loading' && (
          <motion.div
            key="loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-pink-pale animate-pulse"
          >
            <motion.div
              animate={{ scale: [1, 1.2, 1], y: [0, -4, 0] }}
              transition={{
                repeat: Infinity,
                duration: 1.1,
                ease: 'easeInOut',
              }}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-pink-pop shadow-xs border border-pink-soft"
            >
              <Heart size={20} className="fill-pink-pop" />
            </motion.div>
            <p className="mt-2.5 font-handwriting text-lg text-ink-muted">
              tunggu bentar yaa gemas
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Fallback kalau sinyal putus / gambar gagal dimuat */}
      {status === 'error' ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-pink-pale px-4 text-center">
          <ImageOff size={24} className="text-pink-pop/70 mb-1.5" />
          <p className="font-handwriting text-lg text-ink leading-tight">
            Yah, fotonya gagal ke-load 🥲
          </p>
          <p className="mt-1 text-[10px] font-medium text-ink-muted">
            Coba cek sinyal sebentar ya
          </p>
        </div>
      ) : (
        <motion.img
          key={src}
          src={src}
          alt={alt}
          style={style}
          initial={{ opacity: 0 }}
          animate={{ opacity: status === 'loaded' ? 1 : 0 }}
          transition={{ duration: 0.35 }}
          onLoad={() => setStatus('loaded')}
          onError={() => setStatus('error')}
          className={className}
        />
      )}
    </div>
  );
}
