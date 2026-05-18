import Navigation from '@/components/navigation/Navigation';
import Footer from '@/components/layout/Footer';
import HeroSection from '@/sections/HeroSection';
import AboutSection from '@/sections/AboutSection';
import ExperienceSection from '@/sections/ExperienceSection';
import SkillsSection from '@/sections/SkillsSection';
import CertificationsSection from '@/sections/CertificationsSection';
import WorkSection from '@/sections/WorkSection';
import { PhilosophySection, ContactCTASection } from '@/sections/PhilosophyAndContact';

export default function HomePage() {
  return (
    <>
      <Navigation />
      <main>
        <HeroSection />
        <div className="h-px mx-16" style={{ background: 'rgba(255,255,255,0.07)' }} />
        <AboutSection />
        <div className="h-px mx-16" style={{ background: 'rgba(255,255,255,0.07)' }} />
        <ExperienceSection />
        <div className="h-px mx-16" style={{ background: 'rgba(255,255,255,0.07)' }} />
        <SkillsSection />
        <div className="h-px mx-16" style={{ background: 'rgba(255,255,255,0.07)' }} />
        <CertificationsSection />
        <div className="h-px mx-16" style={{ background: 'rgba(255,255,255,0.07)' }} />
        <WorkSection />
        <div className="h-px mx-16" style={{ background: 'rgba(255,255,255,0.07)' }} />
        <PhilosophySection />
        <div className="h-px mx-16" style={{ background: 'rgba(255,255,255,0.07)' }} />
        <ContactCTASection />
      </main>
      <Footer />
    </>
  );
}
