import {useCallback, useEffect, useState} from 'react';
import {AnimatePresence, motion, type PanInfo} from 'motion/react';
import {ChevronLeft, ChevronRight, Maximize2} from 'lucide-react';
import {WORK_GALLERY} from '../data/mavelData';
import {LightboxModal} from './LightboxModal';
import {ResilientImage} from './ResilientImage';

export function WorkCarouselSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const total = WORK_GALLERY.length;

  const goNext = useCallback(() => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % total);
  }, [total]);

  const goPrev = useCallback(() => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const goToIndex = (index: number) => {
    setDirection(index > currentIndex ? 1 : -1);
    setCurrentIndex(index);
  };

  // Slow, discreet autoplay that pauses on hover or when lightbox is open
  useEffect(() => {
    if (isPaused || lightboxIndex !== null) return;
    const timer = window.setInterval(() => {
      goNext();
    }, 5200);
    return () => window.clearInterval(timer);
  }, [isPaused, lightboxIndex, goNext]);

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo,
  ) => {
    if (info.offset.x < -50 || info.velocity.x < -300) {
      goNext();
    } else if (info.offset.x > 50 || info.velocity.x > 300) {
      goPrev();
    }
  };

  const prevIndex = (currentIndex - 1 + total) % total;
  const nextIndex = (currentIndex + 1) % total;

  return (
    <section
      id="nosso-trabalho"
      className="relative py-24 sm:py-32 px-5 sm:px-8 bg-[#050505] border-t border-[#C9A34A]/12 overflow-hidden"
    >
      <div className="max-w-[1200px] mx-auto">
        {/* Heading */}
        <motion.div
          initial={{opacity: 0, y: 20}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.3}}
          transition={{duration: 0.7, ease: [0.16, 1, 0.3, 1]}}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-14"
        >
          <div>
            <div className="inline-flex items-center gap-3 text-xs tracking-[0.24em] uppercase text-[#C9A34A] mb-4">
              <span>Nosso Trabalho</span>
              <span className="w-10 h-px bg-[#C9A34A]/50" aria-hidden="true" />
            </div>
            <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl md:text-5xl font-semibold text-[#FFFFFF] mb-3">
              Nosso trabalho fala por nós.
            </h2>
            <p className="text-base text-[#B8B8C0] max-w-xl">
              Confira alguns dos estilos e resultados da Mavel Barbearia.
            </p>
          </div>

          {/* Desktop Navigation Controls */}
          <div className="flex items-center gap-3 shrink-0">
            <span className="text-xs tracking-[0.2em] text-[#C9A34A] tabular-nums mr-2">
              {String(currentIndex + 1).padStart(2, '0')} /{' '}
              {String(total).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={goPrev}
              aria-label="Foto anterior do carrossel"
              className="w-11 h-11 rounded-full bg-[#09090B] border border-[#C9A34A]/40 text-[#E2C275] hover:bg-[#C9A34A] hover:text-[#050505] flex items-center justify-center transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2C275]"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Próxima foto do carrossel"
              className="w-11 h-11 rounded-full bg-[#09090B] border border-[#C9A34A]/40 text-[#E2C275] hover:bg-[#C9A34A] hover:text-[#050505] flex items-center justify-center transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2C275]"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </motion.div>

        {/* Interactive Carousel Stage */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={() => setIsPaused(false)}
          className="relative"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            {/* Left Preview Thumbnail (Desktop) */}
            <button
              type="button"
              onClick={goPrev}
              aria-label="Visualizar corte anterior"
              className="hidden lg:block lg:col-span-3 relative h-[380px] rounded-xl overflow-hidden border border-[#C9A34A]/15 opacity-45 hover:opacity-75 transition-opacity duration-300 bg-[#08080A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A34A]"
            >
              <ResilientImage
                src={WORK_GALLERY[prevIndex].src}
                alt={WORK_GALLERY[prevIndex].alt}
                loading="lazy"
                containerClassName="w-full h-full bg-[#08080A]"
                className="w-full h-full object-contain p-2"
              />
            </button>

            {/* Center Active Slide with Swipe/Drag & Click-to-Enlarge */}
            <div className="lg:col-span-6 relative">
              <div className="relative h-[430px] sm:h-[520px] rounded-xl overflow-hidden border border-[#C9A34A]/35 bg-[#08080A] shadow-[0_20px_60px_rgba(0,0,0,0.75)]">
                <AnimatePresence mode="wait" custom={direction}>
                  <motion.div
                    key={WORK_GALLERY[currentIndex].id}
                    custom={direction}
                    initial={{opacity: 0, x: direction > 0 ? 36 : -36}}
                    animate={{opacity: 1, x: 0}}
                    exit={{opacity: 0, x: direction > 0 ? -36 : 36}}
                    transition={{duration: 0.35, ease: [0.16, 1, 0.3, 1]}}
                    drag="x"
                    dragConstraints={{left: 0, right: 0}}
                    dragElastic={0.18}
                    onDragEnd={handleDragEnd}
                    className="w-full h-full cursor-grab active:cursor-grabbing flex items-center justify-center relative group"
                  >
                    {/* Subtle radial gold aura behind uncropped photo */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          'radial-gradient(circle at center, rgba(201,163,74,0.08) 0%, rgba(5,5,5,0.6) 75%)',
                      }}
                    />

                    {/* object-contain ensures haircuts are NEVER cropped */}
                    <ResilientImage
                      src={WORK_GALLERY[currentIndex].src}
                      alt={WORK_GALLERY[currentIndex].alt}
                      loading="eager"
                      containerClassName="w-full h-full flex items-center justify-center bg-transparent p-2 sm:p-3"
                      className="w-full h-full object-contain rounded-lg select-none"
                    />

                    {/* Click to Enlarge Action */}
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(currentIndex)}
                      aria-label="Ampliar fotografia"
                      className="absolute bottom-4 right-4 inline-flex items-center gap-2 px-3.5 py-2 rounded-sm bg-[#050505]/85 backdrop-blur-sm border border-[#C9A34A]/50 text-[#E2C275] hover:bg-[#C9A34A] hover:text-[#050505] text-[11px] font-semibold tracking-[0.14em] uppercase transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2C275]"
                    >
                      <Maximize2 className="w-3.5 h-3.5" />
                      <span>Ampliar</span>
                    </button>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Right Preview Thumbnail (Desktop) */}
            <button
              type="button"
              onClick={goNext}
              aria-label="Visualizar próximo corte"
              className="hidden lg:block lg:col-span-3 relative h-[380px] rounded-xl overflow-hidden border border-[#C9A34A]/15 opacity-45 hover:opacity-75 transition-opacity duration-300 bg-[#08080A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A34A]"
            >
              <ResilientImage
                src={WORK_GALLERY[nextIndex].src}
                alt={WORK_GALLERY[nextIndex].alt}
                loading="lazy"
                containerClassName="w-full h-full bg-[#08080A]"
                className="w-full h-full object-contain p-2"
              />
            </button>
          </div>

          {/* Position Indicators */}
          <div
            role="tablist"
            aria-label="Selecionar foto do carrossel"
            className="mt-8 flex items-center justify-center gap-2.5"
          >
            {WORK_GALLERY.map((photo, index) => {
              const isActive = index === currentIndex;
              return (
                <button
                  key={photo.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Ir para foto ${index + 1}`}
                  onClick={() => goToIndex(index)}
                  className="py-2 px-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A34A] rounded-sm"
                >
                  <span
                    className={`block h-1 rounded-full transition-all duration-300 ${
                      isActive
                        ? 'w-10 bg-[#C9A34A]'
                        : 'w-4 bg-[#C9A34A]/25 hover:bg-[#C9A34A]/55'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Lightbox for Enlarged Haircut View */}
      <LightboxModal
        photos={WORK_GALLERY}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </section>
  );
}
