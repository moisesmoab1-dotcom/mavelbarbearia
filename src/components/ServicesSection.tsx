import {motion} from 'motion/react';
import {MAVEL_LINKS, MAVEL_SERVICES, type ServiceItem} from '../data/mavelData';
import {
  ClipperIcon,
  ClipperRazorIcon,
  RazorIcon,
  WhatsAppIcon,
} from './BarberIcons';

function ServiceGlyph({id}: {id: ServiceItem['id']}) {
  if (id === 'corte') {
    return <ClipperIcon className="w-9 h-9 text-[#C9A34A]" />;
  }
  if (id === 'barba') {
    return <RazorIcon className="w-9 h-9 text-[#C9A34A]" />;
  }
  return <ClipperRazorIcon className="w-9 h-9 text-[#C9A34A]" />;
}

export function ServicesSection() {
  return (
    <section
      id="servicos"
      className="relative py-24 sm:py-32 px-5 sm:px-8 bg-[#050505] border-t border-[#C9A34A]/12"
    >
      {/* Subtle gold ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[560px] h-[280px] rounded-full blur-[120px]"
        style={{
          background:
            'radial-gradient(circle, rgba(201,163,74,0.09) 0%, transparent 70%)',
        }}
      />

      <div className="relative max-w-[1200px] mx-auto">
        {/* Section Heading */}
        <motion.div
          initial={{opacity: 0, y: 20}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.3}}
          transition={{duration: 0.7, ease: [0.16, 1, 0.3, 1]}}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-3 text-xs tracking-[0.24em] uppercase text-[#C9A34A] mb-4">
            <span className="w-6 h-px bg-[#C9A34A]/60" aria-hidden="true" />
            <span>Nossos Serviços</span>
            <span className="w-6 h-px bg-[#C9A34A]/60" aria-hidden="true" />
          </div>
          <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl md:text-5xl font-semibold text-[#FFFFFF]">
            Excelência em cada atendimento.
          </h2>
        </motion.div>

        {/* 3 Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {MAVEL_SERVICES.map((service, index) => (
            <motion.article
              key={service.id}
              initial={{opacity: 0, y: 24}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, amount: 0.2}}
              transition={{
                duration: 0.7,
                delay: index * 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group relative flex flex-col justify-between bg-[#09090B] border border-[#C9A34A]/25 hover:border-[#C9A34A]/75 rounded-lg p-8 sm:p-9 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_18px_45px_rgba(201,163,74,0.12)]"
            >
              {/* Top shimmer accent line on hover */}
              <div
                aria-hidden="true"
                className="absolute top-0 inset-x-8 h-px bg-gradient-to-r from-transparent via-[#C9A34A]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              />

              <div>
                <div className="flex items-start justify-between mb-8">
                  <div className="w-14 h-14 rounded-lg bg-[#050505] border border-[#C9A34A]/30 group-hover:border-[#C9A34A]/70 flex items-center justify-center transition-colors duration-300">
                    <ServiceGlyph id={service.id} />
                  </div>
                  <span className="text-xs tracking-[0.2em] text-[#C9A34A]/70 tabular-nums font-medium">
                    {service.number}
                  </span>
                </div>

                <h3 className="font-[family-name:var(--font-display)] text-2xl sm:text-[26px] font-semibold tracking-[0.03em] text-[#FFFFFF] mb-4">
                  {service.title}
                </h3>

                <div className="pt-4 border-t border-white/[0.07] mb-8">
                  <span className="block text-[11px] tracking-[0.18em] uppercase text-[#A1A1AA] mb-1">
                    Investimento
                  </span>
                  <p className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-bold text-[#E2C275] tabular-nums tracking-tight">
                    {service.price}
                  </p>
                </div>
              </div>

              <a
                href={MAVEL_LINKS.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-[#050505] border border-[#C9A34A]/55 text-[#E2C275] group-hover:bg-[#C9A34A] group-hover:text-[#050505] group-hover:border-[#C9A34A] font-semibold text-xs tracking-[0.12em] uppercase rounded-sm transition-all duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2C275]"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>AGENDAR AGORA</span>
              </a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
