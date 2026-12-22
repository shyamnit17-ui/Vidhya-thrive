import { HeroSection } from '../components/home/HeroSection.jsx';
import { FeaturesSection } from '../components/home/FeaturesSection.jsx';
import { AboutSection } from '../components/home/AboutSection.jsx';
import { CtaSection } from '../components/home/CtaSection.jsx';

export function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturesSection />
      <AboutSection />
      <CtaSection />
    </>
  );
}
