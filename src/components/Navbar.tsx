import {useEffect, useState} from 'react';
import {AnimatePresence, motion, useScroll, useTransform} from 'motion/react';
import {Menu, X} from 'lucide-react';
import {MAVEL_IMAGES, MAVEL_LINKS} from '../data/mavelData';
import {InstagramIcon, WhatsAppIcon} from './BarberIcons';
import {ResilientImage} from './ResilientImage';

const NAV_ITEMS = [
  {label: 'Sobre', href: '#sobre'},
  {label: 'Serviços', href: '#servicos'},
  {label: 'Trabalhos', href: '#nosso-trabalho'},
  {label: 'Barba', href: '#especialidade-barba'},
  {label: 'Localização', href: '#localizacao'},
] as const;

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const {scrollY} = useScroll();

  // Compact brand badge smoothly appears as the user scrolls past the Hero logo
  const brandOpacity = useTransform(scrollY, [80, 260], [0.35, 1]);
  const brandScale = useTransform(scrollY, [80, 260], [0.92, 1]);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#050505]/92 backdrop-blur-md border-b border-[#C9A34A]/20 py-2.5 shadow-[0_8px_32px_rgba(0,0,0,0.65)]'
          : 'bg-gradient-to-b from-[#050505]/85 to-transparent py-4 border-b border-transparent'
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 flex items-center justify-between gap-6">
        {/* Zone 1: Single-line Brand Wordmark + Compact Logo */}
        <motion.a
          href="#inicio"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({top: 0, behavior: 'smooth'});
          }}
          style={{opacity: brandOpacity, scale: brandScale}}
          className="flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A34A] rounded-sm"
        >
          <ResilientImage
            src={MAVEL_IMAGES.logo}
            alt="Logo Mavel Barbearia"
            loading="eager"
            containerClassName={`rounded-full border border-[#C9A34A]/60 transition-all duration-300 shrink-0 ${
              isScrolled ? 'w-8 h-8' : 'w-9 h-9'
            }`}
            className="w-full h-full object-cover"
          />
          <span className="font-[family-name:var(--font-display)] text-lg sm:text-xl font-semibold tracking-[0.06em] uppercase text-[#F5F5F5]">
            Mavel <span className="text-[#C9A34A]">Barbearia</span>
          </span>
        </motion.a>

        {/* Zone 2: Clean single-line nav links */}
        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-7 text-[13px] font-medium tracking-[0.06em] uppercase text-[#D4D4D8]"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(item.href);
              }}
              className="relative py-1 whitespace-nowrap shrink-0 hover:text-[#E2C275] transition-colors duration-200 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[1px] after:bg-[#C9A34A] hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A34A] rounded-sm"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Instagram + Primary CTA + Mobile Toggle */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <a
            href={MAVEL_LINKS.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram da Mavel Barbearia"
            title="Seguir no Instagram"
            className="inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 border border-[#C9A34A]/40 text-[#E2C275] hover:bg-[#C9A34A] hover:text-[#050505] hover:border-[#C9A34A] rounded-sm transition-colors duration-200 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2C275]"
          >
            <InstagramIcon className="w-4 h-4" />
          </a>

          <a
            href={MAVEL_LINKS.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 text-xs font-semibold tracking-[0.08em] uppercase bg-[#C9A34A] text-[#050505] hover:bg-[#E2C275] transition-colors duration-200 rounded-sm whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2C275]"
          >
            <WhatsAppIcon className="w-3.5 h-3.5 shrink-0" />
            <span>Agendar</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-9 h-9 border border-[#C9A34A]/35 text-[#C9A34A] hover:bg-[#C9A34A]/10 rounded-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A34A]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{opacity: 0, y: -8}}
            animate={{opacity: 1, y: 0}}
            exit={{opacity: 0, y: -8}}
            transition={{duration: 0.2, ease: [0.16, 1, 0.3, 1]}}
            className="md:hidden bg-[#08080A]/98 backdrop-blur-lg border-b border-[#C9A34A]/25 px-6 py-5"
          >
            <nav aria-label="Menu móvel" className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.href);
                  }}
                  className="py-3 text-sm font-medium tracking-[0.08em] uppercase text-[#E4E4E7] hover:text-[#C9A34A] border-b border-white/[0.06] last:border-b-0 transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
