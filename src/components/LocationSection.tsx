import {motion} from 'motion/react';
import {MapPin, Navigation} from 'lucide-react';
import {MAVEL_LINKS} from '../data/mavelData';

export function LocationSection() {
  return (
    <section
      id="localizacao"
      className="relative py-24 sm:py-32 px-5 sm:px-8 bg-[#050505] border-t border-[#C9A34A]/15"
    >
      <div className="max-w-[1200px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left: Info & CTA */}
          <motion.div
            initial={{opacity: 0, y: 24}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.25}}
            transition={{duration: 0.75, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-5 flex flex-col justify-center"
          >
            <div className="inline-flex items-center gap-3 text-xs tracking-[0.24em] uppercase text-[#C9A34A] mb-4">
              <MapPin className="w-4 h-4 text-[#C9A34A]" />
              <span>Localização</span>
            </div>

            <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl md:text-5xl font-semibold text-[#FFFFFF] mb-5">
              Venha conhecer a Mavel.
            </h2>

            <p className="text-base sm:text-lg text-[#B8B8C0] leading-relaxed mb-8">
              Estamos prontos para cuidar do seu estilo. Será um prazer receber
              você!
            </p>

            <div className="pt-6 border-t border-[#C9A34A]/20 mb-8 flex flex-col gap-2 text-sm text-[#D4D4D8]">
              <span className="text-xs tracking-[0.18em] uppercase text-[#C9A34A]">
                Atendimento Presencial
              </span>
              <span>Segunda a Sábado · 09h às 20h</span>
              <span className="text-[#A1A1AA]">Ordem de chegada</span>
            </div>

            <div>
              <a
                href={MAVEL_LINKS.googleMaps}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-gradient-to-r from-[#C9A34A] via-[#D8B45B] to-[#C9A34A] text-[#050505] font-semibold text-xs sm:text-sm tracking-[0.12em] uppercase rounded-sm shadow-[0_10px_30px_rgba(201,163,74,0.2)] hover:shadow-[0_14px_36px_rgba(201,163,74,0.36)] hover:brightness-105 transition-all duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2C275]"
              >
                <Navigation className="w-4 h-4 shrink-0" />
                <span>COMO CHEGAR</span>
              </a>
            </div>
          </motion.div>

          {/* Right: Embedded Google Map */}
          <motion.div
            initial={{opacity: 0, y: 24}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.25}}
            transition={{duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-7"
          >
            <div className="relative h-[340px] sm:h-[420px] lg:h-full lg:min-h-[420px] rounded-xl overflow-hidden border border-[#C9A34A]/35 bg-[#09090B] shadow-[0_20px_50px_rgba(0,0,0,0.65)]">
              <iframe
                title="Localização da Mavel Barbearia no Google Maps"
                src={MAVEL_LINKS.googleMapsEmbed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="w-full h-full border-0 grayscale-[28%] contrast-[1.06] brightness-[0.88]"
              />
              {/* Subtle vignette border integration */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-[#C9A34A]/25 rounded-xl"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
