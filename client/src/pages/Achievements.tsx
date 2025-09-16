import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import AchievementsSection from '@/components/AchievementsSection';

export default function Achievements() {
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const page = pageRef.current;
    if (!page) return;

    // Page entrance animation
    gsap.fromTo(page, 
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }
    );
  }, []);

  return (
    <div ref={pageRef} className="pt-16" data-testid="page-achievements">
      <div className="bg-gradient-to-b from-background to-muted/20 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold text-foreground mb-6">
            Professional Achievements
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            A comprehensive overview of career milestones, professional recognition, 
            and contributions to the financial services industry that define excellence 
            and commitment to organizational success.
          </p>
        </div>
      </div>
      <AchievementsSection />
    </div>
  );
}