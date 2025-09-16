import HeroSection from '@/components/HeroSection';
import HomeSection from '@/components/HomeSection';
import AboutSection from '@/components/AboutSection';

export default function Home() {
  return (
    <div data-testid="page-home">
      <HeroSection />
      <HomeSection />
      <AboutSection />
    </div>
  );
}