import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';

export default function Home() {
  return (
    <div data-testid="page-home">
      <HeroSection />
      <AboutSection />
    </div>
  );
}