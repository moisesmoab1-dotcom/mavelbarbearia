import {useCallback, useEffect, useState} from 'react';
import {AnimatePresence, motion, type PanInfo} from 'motion/react';
import {ChevronLeft, ChevronRight, Maximize2} from 'lucide-react';
import {BEARD_GALLERY, MAVEL_LINKS} from '../data/mavelData';
import {RazorIcon, WhatsAppIcon} from './BarberIcons';
import {LightboxModal} from './LightboxModal';
import {ResilientImage} from './ResilientImage';

export function BeardSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const total = BEARD_GALLERY.length;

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

  useEffect(() => {
    if (isPaused || lightboxIndex !== null) return;
    const timer = window.setInterval(() => {
      goNext();
    }, 5500);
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

  return (
    <section
      id="especialidade-barba"
      className="relative py-24 sm:py-32 px-5 sm:px-8 bg-[#070709] border-t border-[#C9A34A]/15 overflow-hidden"
    >
      {/* Warm gold subtle backdrop glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-0 w-[520px] h-[520px] rounded-full blur-[150px]"
        style={{
          background:
            'radial-gradient(circle, rgba(201,163,74,0.12) 0%, transparent 72%)',
        }}
      />

      <div className="relative max-w-[1200px] mx-auto">
        {/* Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12 sm:mb-14">
          <motion.div
            initial={{opacity: 0, y: 20}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.3}}
            transition={{duration: 0.7, ease: [0.16, 1, 0.3, 1]}}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-3 text-xs tracking-[0.24em] uppercase text-[#C9A34A] mb-4">
              <RazorIcon className="w-4 h-4 text-[#C9A34A]" />
              <span>Especialidade em Barba</span>
            </div>

            <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl md:text-5xl font-semibold text-[#FFFFFF] mb-3">
              Precisão em cada detalhe.
            </h2>

            <p className="text-base sm:text-lg text-[#B8B8C0]">
              Uma barba bem feita transforma o visual.
            </p>
          </motion.div>

          <motion.div
            initial={{opacity: 0, y: 16}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.3}}
            transition={{duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1]}}
            className="flex items-center gap-4 shrink-0"
          >
            {/* Carousel Controls */}
            <div className="flex items-center gap-2.5">
              <span className="text-xs tracking-[0.2em] text-[#C9A34A] tabular-nums mr-1">
                {String(currentIndex + 1).padStart(2, '0')} /{' '}
                {String(total).padStart(2, '0')}
              </span>
              <button
                type="button"
                onClick={goPrev}
                aria-label="Foto anterior de barba"
                className="w-11 h-11 rounded-full bg-[#050505] border border-[#C9A34A]/40 text-[#E2C275] hover:bg-[#C9A34A] hover:text-[#050505] flex items-center justify-center transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2C275]"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Próxima foto de barba"
                className="w-11 h-11 rounded-full bg-[#050505] border border-[#C9A34A]/40 text-[#E2C275] hover:bg-[#C9A34A] hover:text-[#050505] flex items-center justify-center transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2C275]"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </motion.div>
        </div>

        {/* Interactive Large-Format Beard Carousel */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={() => setIsPaused(false)}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch"
        >
          {/* Main Active Slide */}
          <div className="lg:col-span-8 relative">
            <div className="relative h-[430px] sm:h-[540px] lg:h-[580px] rounded-xl overflow-hidden border border-[#C9A34A]/35 bg-[#050505] shadow-[0_20px_60px_rgba(0,0,0,0.75)]">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={BEARD_GALLERY[currentIndex].id}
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
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        'radial-gradient(circle at center, rgba(201,163,74,0.08) 0%, rgba(5,5,5,0.6) 75%)',
                    }}
                  />

                  <ResilientImage
                    src={BEARD_GALLERY[currentIndex].src}
                    alt={BEARD_GALLERY[currentIndex].alt}
                    loading="eager"
                    containerClassName="w-full h-full flex items-center justify-center bg-transparent p-2 sm:p-3"
                    className="w-full h-full object-contain rounded-lg select-none"
                  />

                  <button
                    type="button"
                    onClick={() => setLightboxIndex(currentIndex)}
                    aria-label="Ampliar fotografia de barba"
                    className="absolute bottom-4 right-4 inline-flex items-center gap-2 px-3.5 py-2 rounded-sm bg-[#050505]/85 backdrop-blur-sm border border-[#C9A34A]/50 text-[#E2C275] hover:bg-[#C9A34A] hover:text-[#050505] text-[11px] font-semibold tracking-[0.14em] uppercase transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2C275]"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span>Ampliar</span>
                  </button>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Right Column: Interactive Thumbnails + CTA */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-6">
            <div className="grid grid-cols-3 lg:grid-cols-1 gap-3 sm:gap-4 flex-1">
              {BEARD_GALLERY.map((photo, idx) => {
                const isActive = idx === currentIndex;
                return (
                  <button
                    key={photo.id}
                    type="button"
                    onClick={() => goToIndex(idx)}
                    aria-label={`Selecionar foto de barba ${idx + 1}`}
                    aria-current={isActive ? 'true' : undefined}
                    className={`relative h-[100px] sm:h-[130px] lg:h-[156px] rounded-xl overflow-hidden border transition-all duration-300 bg-[#050505] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2C275] ${
                      isActive
                        ? 'border-[#C9A34A] shadow-[0_0_24px_rgba(201,163,74,0.2)] opacity-100'
                        : 'border-[#C9A34A]/20 opacity-50 hover:opacity-85 hover:border-[#C9A34A]/55'
                    }`}
                  >
                    <ResilientImage
                      src={photo.src}
                      alt={photo.alt}
                      loading="lazy"
                      containerClassName="w-full h-full bg-[#08080A] p-1.5"
                      className="w-full h-full object-contain"
                    />
                  </button>
                );
              })}
            </div>

            <a
              href={MAVEL_LINKS.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-gradient-to-r from-[#C9A34A] via-[#D8B45B] to-[#C9A34A] text-[#050505] font-semibold text-xs sm:text-sm tracking-[0.1em] uppercase rounded-sm shadow-[0_10px_30px_rgba(201,163,74,0.2)] hover:shadow-[0_14px_36px_rgba(201,163,74,0.35)] hover:brightness-105 transition-all duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2C275]"
            >
              <WhatsAppIcon className="w-4 h-4 shrink-0" />
              <span>QUERO FAZER MINHA BARBA</span>
            </a>
          </div>
        </div>

        {/* Position Indicators */}
        <div
          role="tablist"
          aria-label="Selecionar foto de barba"
          className="mt-7 flex items-center justify-center gap-2.5 lg:justify-start"
        >
          {BEARD_GALLERY.map((photo, index) => {
            const isActive = index === currentIndex;
            return (
              <button
                key={photo.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Ir para foto de barba ${index + 1}`}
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

      {/* Lightbox for Beard Photos */}
      <LightboxModal
        photos={BEARD_GALLERY}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </section>
  );
}
