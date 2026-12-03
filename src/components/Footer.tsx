import {MAVEL_IMAGES, MAVEL_LINKS} from '../data/mavelData';
import {InstagramIcon, WhatsAppIcon} from './BarberIcons';
import {ResilientImage} from './ResilientImage';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#050505] border-t border-[#C9A34A]/20 pt-14 pb-10 px-5 sm:px-8">
      <div className="max-w-[1200px] mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 pb-10 border-b border-white/[0.08]">
          {/* Brand Logo + Tagline */}
          <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
            <ResilientImage
              src={MAVEL_IMAGES.logo}
              alt="Logo Mavel Barbearia"
              loading="lazy"
              containerClassName="w-14 h-14 rounded-full border border-[#C9A34A]/60 shrink-0"
              className="w-full h-full object-cover"
            />
            <div>
              <p className="font-[family-name:var(--font-display)] text-xl font-semibold tracking-[0.06em] uppercase text-[#FFFFFF]">
                Mavel <span className="text-[#C9A34A]">Barbearia</span>
              </p>
              <p className="text-sm text-[#A1A1AA] mt-0.5">
                Mavel Barbearia – Seu estilo fala por você.
              </p>
            </div>
          </div>

          {/* Operating Hours */}
          <div className="text-center md:text-left">
            <p className="text-[11px] tracking-[0.2em] uppercase text-[#C9A34A] mb-1">
              Horário de Funcionamento
            </p>
            <p className="text-sm text-[#E4E4E7] tabular-nums">
              Segunda a Sábado · 09h às 20h
            </p>
            <p className="text-xs text-[#A1A1AA] mt-0.5">
              Atendimento por ordem de chegada
            </p>
          </div>

          {/* Official Links */}
          <div className="flex items-center gap-3">
            <a
              href={MAVEL_LINKS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram da Mavel Barbearia"
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#09090B] border border-[#C9A34A]/35 text-[#E2C275] hover:bg-[#C9A34A] hover:text-[#050505] text-xs font-medium tracking-[0.1em] uppercase rounded-sm transition-colors duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2C275]"
            >
              <InstagramIcon className="w-4 h-4 shrink-0" />
              <span>Instagram</span>
            </a>

            <a
              href={MAVEL_LINKS.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp da Mavel Barbearia"
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#09090B] border border-[#C9A34A]/35 text-[#E2C275] hover:bg-[#C9A34A] hover:text-[#050505] text-xs font-medium tracking-[0.1em] uppercase rounded-sm transition-colors duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2C275]"
            >
              <WhatsAppIcon className="w-4 h-4 shrink-0" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#71717A] text-center">
          <p>© {currentYear} Mavel Barbearia. Todos os direitos reservados.</p>
          <p className="text-[#A1A1AA]">
            Mavel Barbearia – Seu estilo fala por você.
          </p>
        </div>
      </div>
    </footer>
  );
}
