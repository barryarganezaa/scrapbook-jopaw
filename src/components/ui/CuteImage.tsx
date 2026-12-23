import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Heart, ImageOff } from 'lucide-react';

interface CuteImageProps {
  src: string;
  alt: string;
  className?: string;
  style?: React.CSSProperties;
}

// Cache in-memory: foto yang sudah pernah ke-load nggak bakal kedip loading lagi
const loadedCache = new Set<string>();

export function CuteImage({ src, alt, className = '', style }: CuteImageProps) {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [status, setStatus] = useState<'loading' | 'loaded' | 'error'>(() =>
    loadedCache.has(src) ? 'loaded' : 'loading'
  );
  const [showLoader, setShowLoader] = useState(false);

  useEffect(() => {
    // Jika sudah pernah ke-load, langsung tampil tanpa loading
    if (loadedCache.has(src)) {
      setStatus('loaded');
      setShowLoader(false);
      return;
    }

    // Jika gambar ternyata sudah selesai di cache browser
    if (imgRef.current?.complete && imgRef.current.naturalWidth > 0) {
      loadedCache.add(src);
      setStatus('loaded');
      setShowLoader(false);
      return;
    }

    setStatus('loading');
    setShowLoader(false);

    // Tunda 150ms sebelum menampilkan loader biar foto yang cepat nggak nge-flash
    const timer = setTimeout(() => {
      setShowLoader(true);
    }, 150);

    return () => clearTimeout(timer);
  }, [src]);

  const handleLoad = () => {
    loadedCache.add(src);
    setStatus('loaded');
    setShowLoader(false);
  };

  const handleError = () => {
    setStatus('error');
    setShowLoader(false);
  };

  return (
    <div className="relative h-full w-full overflow-hidden bg-pink-pale">
      {/* Loader hanya muncul kalau loading benar-benar > 150ms */}
      {status === 'loading' && showLoader && (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-pink-pale">
          <motion.div
            animate={{ scale: [1, 1.15, 1] }}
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
            tunggu bentar yaa...
          </p>
        </div>
      )}

      {/* Fallback kalau sinyal putus / gagal load */}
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
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          style={style}
          onLoad={handleLoad}
          onError={handleError}
          className={`${className} transition-opacity duration-300 ${
            status === 'loaded' ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}
    </div>
  );
}
