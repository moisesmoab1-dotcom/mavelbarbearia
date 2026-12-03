import {motion, useScroll, useTransform} from 'motion/react';
import {ArrowDownRight, ChevronDown} from 'lucide-react';
import {MAVEL_IMAGES, MAVEL_LINKS} from '../data/mavelData';
import {WhatsAppIcon} from './BarberIcons';
import {ResilientImage} from './ResilientImage';

export function HeroSection() {
  const {scrollY} = useScroll();

  // Hero logo scroll choreography: smoothly scales down, translates upward, and fades into header
  const logoScale = useTransform(scrollY, [0, 360], [1, 0.68]);
  const logoY = useTransform(scrollY, [0, 360], [0, -72]);
  const logoOpacity = useTransform(scrollY, [0, 320], [1, 0.12]);
  const haloOpacity = useTransform(scrollY, [0, 300], [1, 0]);
  const contentY = useTransform(scrollY, [0, 400], [0, 48]);

  const scrollToWork = () => {
    const el = document.querySelector('#nosso-trabalho');
    if (el) {
      el.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  return (
    <section
      id="inicio"
      className="relative min-h-[100svh] flex flex-col justify-center items-center pt-24 pb-16 px-5 sm:px-8 overflow-hidden bg-[#050505]"
    >
      {/* Ambient luxury gold radial lighting */}
      <motion.div
        style={{opacity: haloOpacity}}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          className="absolute top-[12%] left-1/2 -translate-x-1/2 w-[680px] h-[680px] rounded-full blur-[130px]"
          style={{
            background:
              'radial-gradient(circle, rgba(201,163,74,0.18) 0%, rgba(201,163,74,0.05) 45%, transparent 72%)',
          }}
        />
        <div
          className="absolute bottom-0 inset-x-0 h-px"
          style={{
            background:
              'linear-gradient(90deg, transparent 0%, rgba(201,163,74,0.3) 50%, transparent 100%)',
          }}
        />
      </motion.div>

      <motion.div
        style={{y: contentY}}
        className="relative z-10 w-full max-w-[1040px] mx-auto flex flex-col items-center text-center"
      >
        {/* Prominent Official Logo with Scroll Transformation */}
        <motion.div
          initial={{opacity: 0, scale: 0.9, y: 18}}
          animate={{opacity: 1, scale: 1, y: 0}}
          transition={{duration: 0.8, ease: [0.16, 1, 0.3, 1]}}
          style={{scale: logoScale, y: logoY, opacity: logoOpacity}}
          className="relative mb-8 sm:mb-10"
        >
          {/* Outer rotating/glowing hairline ring */}
          <div
            aria-hidden="true"
            className="absolute -inset-3 rounded-full border border-[#C9A34A]/30"
          />
          <div
            aria-hidden="true"
            className="absolute -inset-6 rounded-full border border-[#C9A34A]/12"
          />

          <div className="relative w-40 h-40 sm:w-48 sm:h-48 md:w-52 md:h-52 rounded-full p-1.5 bg-gradient-to-b from-[#E2C275] via-[#C9A34A] to-[#6E561D] shadow-[0_0_60px_rgba(201,163,74,0.28)]">
            <ResilientImage
              src={MAVEL_IMAGES.logo}
              alt="Logo oficial da Mavel Barbearia"
              loading="eager"
              containerClassName="w-full h-full rounded-full bg-[#050505]"
              className="w-full h-full object-cover rounded-full"
            />
          </div>
        </motion.div>

        {/* Quiet Editorial Kicker */}
        <motion.div
          initial={{opacity: 0, y: 12}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.7, delay: 0.12, ease: [0.16, 1, 0.3, 1]}}
          className="mb-4 flex items-center gap-3 text-xs tracking-[0.26em] uppercase text-[#C9A34A]"
        >
          <span className="w-6 h-px bg-[#C9A34A]/60" aria-hidden="true" />
          <span>Mavel Barbearia</span>
          <span className="w-6 h-px bg-[#C9A34A]/60" aria-hidden="true" />
        </motion.div>

        {/* Main Hero Headline */}
        <motion.h1
          initial={{opacity: 0, y: 16}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1]}}
          className="font-[family-name:var(--font-display)] text-[clamp(2.25rem,5vw,4.25rem)] font-semibold leading-[1.08] tracking-[-0.01em] text-[#FFFFFF] max-w-4xl mb-5"
        >
          Seu estilo fala por você.{' '}
          <span className="text-[#E2C275] italic font-medium">
            A Mavel cuida de cada detalhe.
          </span>
        </motion.h1>

        {/* Short Description */}
        <motion.p
          initial={{opacity: 0, y: 14}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1]}}
          className="text-base sm:text-lg text-[#B8B8C0] leading-relaxed max-w-xl mb-10 font-normal"
        >
          Mais que um corte, uma experiência de estilo, cuidado e personalidade.
        </motion.p>

        {/* Two Action Buttons */}
        <motion.div
          initial={{opacity: 0, y: 14}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1]}}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto"
        >
          <a
            href={MAVEL_LINKS.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-gradient-to-r from-[#C9A34A] via-[#D8B45B] to-[#C9A34A] text-[#050505] font-semibold text-xs sm:text-sm tracking-[0.1em] uppercase rounded-sm shadow-[0_10px_30px_rgba(201,163,74,0.22)] hover:shadow-[0_14px_36px_rgba(201,163,74,0.38)] hover:brightness-105 transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2C275]"
          >
            <WhatsAppIcon className="w-4 h-4 shrink-0" />
            <span>AGENDAR PELO WHATSAPP</span>
          </a>

          <button
            type="button"
            onClick={scrollToWork}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-[#0A0A0C] border border-[#C9A34A]/50 text-[#F5F5F5] hover:text-[#E2C275] hover:border-[#C9A34A] font-semibold text-xs sm:text-sm tracking-[0.1em] uppercase rounded-sm transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A34A]"
          >
            <span>CONHECER NOSSO TRABALHO</span>
            <ArrowDownRight className="w-4 h-4 text-[#C9A34A] shrink-0" />
          </button>
        </motion.div>
      </motion.div>

      {/* Subtle Scroll Cue */}
      <motion.a
        href="#sobre"
        onClick={(e) => {
          e.preventDefault();
          document.querySelector('#sobre')?.scrollIntoView({behavior: 'smooth'});
        }}
        initial={{opacity: 0}}
        animate={{opacity: 1}}
        transition={{delay: 0.9, duration: 0.7}}
        aria-label="Rolar para conhecer a barbearia"
        className="mt-14 inline-flex flex-col items-center gap-2 text-[11px] tracking-[0.22em] uppercase text-[#C9A34A]/75 hover:text-[#E2C275] transition-colors"
      >
        <span>Explorar</span>
        <motion.span
          animate={{y: [0, 5, 0]}}
          transition={{duration: 2.2, repeat: Infinity, ease: 'easeInOut'}}
        >
          <ChevronDown className="w-4 h-4" />
        </motion.span>
      </motion.a>
    </section>
  );
}
