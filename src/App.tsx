import {MotionConfig} from 'motion/react';
import {AboutSection} from './components/AboutSection';
import {BeardSection} from './components/BeardSection';
import {FloatingWhatsApp} from './components/FloatingWhatsApp';
import {Footer} from './components/Footer';
import {HeroSection} from './components/HeroSection';
import {HoursSection} from './components/HoursSection';
import {LocationSection} from './components/LocationSection';
import {Navbar} from './components/Navbar';
import {ServicesSection} from './components/ServicesSection';
import {SocialSection} from './components/SocialSection';
import {WorkCarouselSection} from './components/WorkCarouselSection';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#050505] text-[#F5F5F5] flex flex-col">
        <Navbar />
        <main className="flex-1">
          <HeroSection />
          <AboutSection />
          <ServicesSection />
          <WorkCarouselSection />
          <BeardSection />
          <HoursSection />
          <LocationSection />
          <SocialSection />
        </main>
        <Footer />
        <FloatingWhatsApp />
      </div>
    </MotionConfig>
  );
}
