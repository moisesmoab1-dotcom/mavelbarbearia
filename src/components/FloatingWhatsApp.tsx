import {motion} from 'motion/react';
import {MAVEL_LINKS} from '../data/mavelData';
import {WhatsAppIcon} from './BarberIcons';

export function FloatingWhatsApp() {
  return (
    <motion.a
      href={MAVEL_LINKS.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Agendar pelo WhatsApp"
      initial={{opacity: 0, scale: 0.85, y: 16}}
      animate={{opacity: 1, scale: 1, y: 0}}
      transition={{delay: 0.7, duration: 0.4, ease: [0.16, 1, 0.3, 1]}}
      whileHover={{scale: 1.06}}
      whileTap={{scale: 0.96}}
      className="fixed bottom-5 right-5 z-40 w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-gradient-to-br from-[#E2C275] via-[#C9A34A] to-[#9E7C2F] text-[#050505] border border-[#F5E6B8]/40 shadow-[0_10px_30px_rgba(201,163,74,0.35)] flex items-center justify-center transition-shadow duration-200 hover:shadow-[0_14px_40px_rgba(201,163,74,0.55)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2C275]"
    >
      <WhatsAppIcon className="w-6 h-6 sm:w-7 sm:h-7" />
    </motion.a>
  );
}
