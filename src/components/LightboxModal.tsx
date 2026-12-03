import {useEffect} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {ChevronLeft, ChevronRight, X} from 'lucide-react';
import type {GalleryPhoto} from '../data/mavelData';

interface LightboxModalProps {
  photos: GalleryPhoto[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export function LightboxModal({
  photos,
  activeIndex,
  onClose,
  onChangeIndex,
}: LightboxModalProps) {
  const isOpen = activeIndex !== null && photos[activeIndex] !== undefined;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % photos.length);
      } else if (e.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + photos.length) % photos.length);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, activeIndex, photos.length, onClose, onChangeIndex]);

  return (
    <AnimatePresence>
      {isOpen && activeIndex !== null && (
        <motion.div
          initial={{opacity: 0}}
          animate={{opacity: 1}}
          exit={{opacity: 0}}
          transition={{duration: 0.22}}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Visualização ampliada da fotografia"
          className="fixed inset-0 z-50 bg-[#050505]/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
        >
          {/* Close button */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar visualização"
            className="absolute top-5 right-5 z-10 w-11 h-11 rounded-full bg-[#0C0C0E] border border-[#C9A34A]/45 text-[#E2C275] hover:bg-[#C9A34A] hover:text-[#050505] flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2C275]"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Previous */}
          {photos.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onChangeIndex((activeIndex - 1 + photos.length) % photos.length);
              }}
              aria-label="Foto anterior"
              className="absolute left-3 sm:left-6 z-10 w-11 h-11 rounded-full bg-[#0C0C0E]/90 border border-[#C9A34A]/45 text-[#E2C275] hover:bg-[#C9A34A] hover:text-[#050505] flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2C275]"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          )}

          {/* Photo Frame */}
          <motion.div
            key={photos[activeIndex].id}
            initial={{opacity: 0, scale: 0.96}}
            animate={{opacity: 1, scale: 1}}
            exit={{opacity: 0, scale: 0.96}}
            transition={{duration: 0.25, ease: [0.16, 1, 0.3, 1]}}
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl max-h-[85vh] w-full flex flex-col items-center justify-center"
          >
            <img
              src={photos[activeIndex].src}
              alt={photos[activeIndex].alt}
              referrerPolicy="no-referrer"
              className="max-h-[78vh] max-w-full w-auto h-auto object-contain rounded-lg border border-[#C9A34A]/35 shadow-[0_24px_80px_rgba(0,0,0,0.85)]"
            />
            <div className="mt-4 flex items-center gap-3 text-xs tracking-[0.18em] uppercase text-[#C9A34A] tabular-nums">
              <span>
                {String(activeIndex + 1).padStart(2, '0')} /{' '}
                {String(photos.length).padStart(2, '0')}
              </span>
              <span aria-hidden="true">·</span>
              <span className="text-[#A1A1AA]">Mavel Barbearia</span>
            </div>
          </motion.div>

          {/* Next */}
          {photos.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onChangeIndex((activeIndex + 1) % photos.length);
              }}
              aria-label="Próxima foto"
              className="absolute right-3 sm:right-6 z-10 w-11 h-11 rounded-full bg-[#0C0C0E]/90 border border-[#C9A34A]/45 text-[#E2C275] hover:bg-[#C9A34A] hover:text-[#050505] flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2C275]"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
