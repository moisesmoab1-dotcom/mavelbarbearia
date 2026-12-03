import {useRef} from 'react';
import {motion, useScroll, useTransform} from 'motion/react';
import {MAVEL_IMAGES} from '../data/mavelData';
import {ResilientImage} from './ResilientImage';

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const {scrollYProgress} = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const imageParallaxY = useTransform(scrollYProgress, [0, 1], [-24, 24]);

  return (
    <section
      ref={sectionRef}
      id="sobre"
      className="relative py-24 sm:py-32 px-5 sm:px-8 bg-[#050505] overflow-hidden"
    >
      <div className="max-w-[1200px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Left: Complementary Image with Parallax & Gold Framing */}
          <motion.div
            initial={{opacity: 0, y: 24}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.25}}
            transition={{duration: 0.8, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-6 relative min-h-[380px] sm:min-h-[460px] flex"
          >
            {/* Architectural offset gold frame */}
            <div
              aria-hidden="true"
              className="absolute -inset-2.5 sm:-inset-3.5 border border-[#C9A34A]/25 rounded-lg pointer-events-none translate-x-2 translate-y-2"
            />
            <div className="relative w-full h-full rounded-lg overflow-hidden border border-[#C9A34A]/35 bg-[#0A0A0C]">
              <motion.div
                style={{y: imageParallaxY}}
                className="w-full h-[112%] -mt-[6%]"
              >
                <ResilientImage
                  src={MAVEL_IMAGES.about}
                  alt="Mavel Barbearia — estilo, cuidado e atendimento profissional"
                  loading="lazy"
                  containerClassName="w-full h-full"
                  className="w-full h-full object-cover object-center"
                />
              </motion.div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505]/75 via-transparent to-[#050505]/20"
              />
            </div>
          </motion.div>

          {/* Right: Editorial Narrative */}
          <motion.div
            initial={{opacity: 0, y: 24}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.25}}
            transition={{duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-6 flex flex-col justify-center"
          >
            <div className="flex items-center gap-3 text-xs tracking-[0.24em] uppercase text-[#C9A34A] mb-5">
              <span>Sobre a Barbearia</span>
              <span className="h-px w-12 bg-[#C9A34A]/50" aria-hidden="true" />
            </div>

            <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl md:text-5xl font-semibold leading-[1.12] text-[#FFFFFF] mb-6">
              Seu estilo merece esse cuidado.
            </h2>

            <p className="text-base sm:text-lg text-[#B8B8C0] leading-[1.75] mb-10 max-w-xl">
              Na Mavel Barbearia, cada detalhe faz a diferença. Trabalhamos para
              oferecer cortes bem executados, acabamento de qualidade e um
              atendimento pensado para valorizar seu estilo.
            </p>

            {/* Clean Editorial Pillars (no pill boxes) */}
            <div className="pt-8 border-t border-[#C9A34A]/20 grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div>
                <p className="text-xs tracking-[0.18em] uppercase text-[#C9A34A] mb-1.5">
                  01. Precisão
                </p>
                <p className="text-sm text-[#D4D4D8]">
                  Cortes bem executados e simetria no acabamento.
                </p>
              </div>
              <div>
                <p className="text-xs tracking-[0.18em] uppercase text-[#C9A34A] mb-1.5">
                  02. Cuidado
                </p>
                <p className="text-sm text-[#D4D4D8]">
                  Atenção dedicada a cada linha e detalhe do visual.
                </p>
              </div>
              <div>
                <p className="text-xs tracking-[0.18em] uppercase text-[#C9A34A] mb-1.5">
                  03. Presença
                </p>
                <p className="text-sm text-[#D4D4D8]">
                  Atendimento pensado para valorizar sua identidade.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
