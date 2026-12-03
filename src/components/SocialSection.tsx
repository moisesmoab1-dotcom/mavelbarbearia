import {motion} from 'motion/react';
import {MAVEL_LINKS} from '../data/mavelData';
import {InstagramIcon} from './BarberIcons';

export function SocialSection() {
  return (
    <section
      id="redes-sociais"
      className="relative py-24 sm:py-28 px-5 sm:px-8 bg-[#070709] border-t border-[#C9A34A]/15 overflow-hidden"
    >
      {/* Subtle radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(201,163,74,0.08) 0%, transparent 60%)',
        }}
      />

      <div className="relative max-w-[780px] mx-auto text-center">
        <motion.div
          initial={{opacity: 0, y: 20}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.35}}
          transition={{duration: 0.75, ease: [0.16, 1, 0.3, 1]}}
          className="flex flex-col items-center"
        >
          <div className="w-16 h-16 rounded-2xl bg-[#050505] border border-[#C9A34A]/45 flex items-center justify-center text-[#C9A34A] mb-7 shadow-[0_0_32px_rgba(201,163,74,0.16)]">
            <InstagramIcon className="w-8 h-8" />
          </div>

          <p className="text-xs tracking-[0.24em] uppercase text-[#C9A34A] mb-3">
            @mavelbarbearia
          </p>

          <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl md:text-5xl font-semibold text-[#FFFFFF] mb-8">
            Continue conectado com a Mavel.
          </h2>

          <a
            href={MAVEL_LINKS.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#050505] border border-[#C9A34A]/65 text-[#E2C275] hover:bg-[#C9A34A] hover:text-[#050505] hover:border-[#C9A34A] font-semibold text-xs sm:text-sm tracking-[0.12em] uppercase rounded-sm transition-all duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2C275]"
          >
            <InstagramIcon className="w-4 h-4 shrink-0" />
            <span>SEGUIR NO INSTAGRAM</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
