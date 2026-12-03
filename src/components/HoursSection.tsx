import {motion} from 'motion/react';
import {Clock, MapPin} from 'lucide-react';

export function HoursSection() {
  return (
    <section
      id="horarios"
      className="relative py-24 sm:py-28 px-5 sm:px-8 bg-[#050505] border-t border-[#C9A34A]/15"
    >
      <div className="max-w-[920px] mx-auto">
        <motion.div
          initial={{opacity: 0, y: 24}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.3}}
          transition={{duration: 0.75, ease: [0.16, 1, 0.3, 1]}}
          className="relative bg-[#09090B] border border-[#C9A34A]/30 rounded-xl p-8 sm:p-14 text-center overflow-hidden"
        >
          {/* Subtle top gold shimmer hairline */}
          <div
            aria-hidden="true"
            className="gold-shimmer-line absolute top-0 inset-x-0 h-[1px]"
          />

          {/* Gold Clock Icon */}
          <div className="mx-auto w-16 h-16 rounded-full bg-[#050505] border border-[#C9A34A]/45 flex items-center justify-center text-[#C9A34A] mb-7 shadow-[0_0_30px_rgba(201,163,74,0.14)]">
            <Clock className="w-7 h-7" strokeWidth={1.6} />
          </div>

          <p className="text-xs tracking-[0.24em] uppercase text-[#C9A34A] mb-3">
            Horário de Funcionamento
          </p>

          <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl md:text-5xl font-semibold text-[#FFFFFF] mb-8">
            Estamos esperando por você.
          </h2>

          {/* Hours Display */}
          <div className="max-w-lg mx-auto py-7 px-6 border-y border-[#C9A34A]/20 mb-8">
            <p className="text-xs sm:text-sm tracking-[0.22em] uppercase text-[#D4D4D8] font-semibold mb-2">
              SEGUNDA A SÁBADO
            </p>
            <p className="font-[family-name:var(--font-display)] text-4xl sm:text-5xl font-bold text-[#E2C275] tabular-nums tracking-tight">
              09h às 20h
            </p>
          </div>

          {/* Walk-in Highlight */}
          <div className="flex flex-col items-center gap-2 max-w-md mx-auto">
            <p className="inline-flex items-center gap-2 text-sm sm:text-base font-semibold text-[#FFFFFF]">
              <MapPin className="w-4 h-4 text-[#C9A34A] shrink-0" />
              <span>Atendimento por ordem de chegada.</span>
            </p>
            <p className="text-sm text-[#A1A1AA] leading-relaxed">
              Nosso atendimento é realizado presencialmente na barbearia,
              respeitando a ordem de chegada para garantir dedicação e
              qualidade em cada corte.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
