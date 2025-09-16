import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Button } from '@/components/ui/button';
import heroImage from '@assets/generated_images/Professional_office_hero_background_c4f8cdab.png';

export default function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const buttonRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const hero = heroRef.current;
    const title = titleRef.current;
    const subtitle = subtitleRef.current;
    const button = buttonRef.current;

    if (!hero || !title || !subtitle || !button) return;

    // Set initial states
    gsap.set([title, subtitle, button], { opacity: 0, y: 50 });

    // Create timeline
    const tl = gsap.timeline({ delay: 0.5 });
    
    tl.to(title, { opacity: 1, y: 0, duration: 1, ease: "power3.out" })
      .to(subtitle, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, "-=0.3")
      .to(button, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, "-=0.2");

    // Parallax effect on scroll
    const handleScroll = () => {
      const scrollY = window.scrollY;
      gsap.to(hero, { y: scrollY * 0.5, duration: 0.3 });
    };

    window.addEventListener('scroll', handleScroll);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      tl.kill();
    };
  }, []);

  const scrollToAbout = () => {
    const aboutSection = document.getElementById('about');
    aboutSection?.scrollIntoView({ behavior: 'smooth' });
  };

  const navigateToPoetry = () => {
    window.location.href = '/poetry';
  };

  return (
    <section 
      ref={heroRef}
      className="relative h-screen flex items-center justify-center overflow-hidden z-0"
      data-testid="section-hero"
    >
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-background/60 to-background/80" />
      
      {/* Hero Content */}
      <div className="relative z-10 text-center max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 
          ref={titleRef}
          className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold text-foreground mb-6 tracking-tight"
          data-testid="text-hero-title"
        >
          BIJENDER SINGH RAWAT
        </h1>
        
        <p 
          ref={subtitleRef}
          className="text-xl sm:text-2xl lg:text-3xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed"
          data-testid="text-hero-subtitle"
        >
          Assistant Vice President<br />
          Orix Leasing & Financial Services India Limited
        </p>
        
        <div ref={buttonRef} className="flex flex-col sm:flex-row gap-4 justify-center" data-testid="div-hero-buttons">
          <Button 
            size="lg" 
            className="text-lg px-8 py-6"
            onClick={scrollToAbout}
            data-testid="button-learn-more"
          >
            Learn More About Me
          </Button>
          <Button 
            variant="outline" 
            size="lg" 
            className="text-lg px-8 py-6 bg-background/50 backdrop-blur-sm"
            onClick={navigateToPoetry}
            data-testid="button-poetry-collection"
          >
            View Poetry Collection
          </Button>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-foreground/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-foreground/50 rounded-full mt-2 animate-pulse" />
        </div>
      </div>
    </section>
  );
}