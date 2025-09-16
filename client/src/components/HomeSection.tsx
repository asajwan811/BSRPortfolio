import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  Briefcase, 
  BookOpen, 
  Award, 
  Mail,
  ArrowRight
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function HomeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const cards = cardsRef.current;

    if (!section || !cards) return;

    // Animate cards with stagger
    gsap.fromTo(cards.children,
      { opacity: 0, y: 50, scale: 0.95 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.8,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: section,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse"
        }
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  const sections = [
    {
      title: "Professional Excellence",
      description: "Discover my journey as Assistant Vice President at Orix Leasing & Financial Services India Limited, marked by strategic leadership and business growth.",
      icon: <Briefcase className="h-8 w-8" />,
      action: "Learn About My Career",
      link: "/#about",
      color: "bg-primary/10 text-primary"
    },
    {
      title: "Achievements & Recognition",
      description: "Explore career milestones, professional awards, and contributions that have shaped my journey in the financial services industry.",
      icon: <Award className="h-8 w-8" />,
      action: "View Achievements",
      link: "/achievements",
      color: "bg-secondary/10 text-secondary-foreground"
    },
    {
      title: "Poetry Collection",
      description: "Immerse yourself in a curated collection of poetry that reflects on leadership, life experiences, and creative expression.",
      icon: <BookOpen className="h-8 w-8" />,
      action: "Read Poetry",
      link: "/poetry",
      color: "bg-accent/10 text-accent-foreground"
    },
    {
      title: "Connect & Collaborate",
      description: "Open for professional collaboration, business opportunities, and meaningful conversations within the financial services sector.",
      icon: <Mail className="h-8 w-8" />,
      action: "Get In Touch",
      link: "/contact",
      color: "bg-muted/50 text-muted-foreground"
    }
  ];

  const handleNavigation = (link: string) => {
    if (link.startsWith('/#')) {
      const element = document.getElementById(link.substring(2));
      element?.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.location.href = link;
    }
  };

  return (
    <section 
      ref={sectionRef}
      className="py-20 bg-gradient-to-b from-transparent via-background/80 to-background relative z-10"
      data-testid="section-home"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Welcome to My Professional Portfolio
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Explore the intersection of professional excellence and creative expression. 
            From strategic leadership in financial services to the artistry of poetry, 
            discover a journey marked by dedication, innovation, and meaningful impact.
          </p>
        </div>

        {/* Navigation Cards */}
        <div 
          ref={cardsRef}
          className="grid md:grid-cols-2 gap-8"
          data-testid="grid-home-sections"
        >
          {sections.map((section, index) => (
            <Card 
              key={index} 
              className="hover-elevate transition-all duration-300 cursor-pointer group"
              onClick={() => handleNavigation(section.link)}
            >
              <CardContent className="p-8 space-y-6">
                <div className={`inline-flex p-3 rounded-lg ${section.color}`}>
                  {section.icon}
                </div>
                
                <div className="space-y-3">
                  <h3 className="text-2xl font-semibold text-foreground group-hover:text-primary transition-colors">
                    {section.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {section.description}
                  </p>
                </div>
                
                <Button 
                  variant="ghost" 
                  className="w-full justify-between group-hover:bg-primary/5 transition-colors"
                  data-testid={`button-home-${section.title.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  {section.action}
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="max-w-2xl mx-auto space-y-6">
            <h3 className="text-2xl font-semibold text-foreground">
              Ready to Connect?
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              Whether you're interested in professional collaboration, industry insights, 
              or simply want to discuss the intersection of business and creativity, 
              I'd love to hear from you.
            </p>
            <Button 
              size="lg"
              onClick={() => handleNavigation('/contact')}
              data-testid="button-home-cta"
            >
              <Mail className="mr-2 h-5 w-5" />
              Start a Conversation
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}