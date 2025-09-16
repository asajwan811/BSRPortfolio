import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Building2, Award, Users, TrendingUp } from 'lucide-react';
import portraitImage from '@assets/generated_images/Professional_portrait_placeholder_cf53441a.png';

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const image = imageRef.current;
    const content = contentRef.current;
    const cards = cardsRef.current;

    if (!section || !image || !content || !cards) return;

    // Animate image on scroll
    gsap.fromTo(image, 
      { opacity: 0, x: -100 },
      { 
        opacity: 1, 
        x: 0, 
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: section,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse"
        }
      }
    );

    // Animate content
    gsap.fromTo(content,
      { opacity: 0, x: 100 },
      {
        opacity: 1,
        x: 0,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: section,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse"
        }
      }
    );

    // Animate cards with stagger
    gsap.fromTo(cards.children,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: cards,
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

  // Mock data for achievements //todo: remove mock functionality
  const achievements = [
    {
      icon: <Building2 className="h-6 w-6" />,
      title: "Corporate Leadership",
      description: "Leading strategic initiatives at Orix Leasing & Financial Services"
    },
    {
      icon: <Award className="h-6 w-6" />,
      title: "Industry Recognition", 
      description: "Recognized for excellence in financial services and leadership"
    },
    {
      icon: <Users className="h-6 w-6" />,
      title: "Team Development",
      description: "Mentoring and developing high-performing teams across departments"
    },
    {
      icon: <TrendingUp className="h-6 w-6" />,
      title: "Business Growth",
      description: "Driving sustainable growth and operational excellence"
    }
  ];

  return (
    <section 
      id="about"
      ref={sectionRef}
      className="py-20 bg-background"
      data-testid="section-about"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Professional Image */}
          <div ref={imageRef} className="relative" data-testid="div-about-image">
            <div className="aspect-[3/4] relative overflow-hidden rounded-lg shadow-xl">
              <img 
                src={portraitImage}
                alt="Bijender Singh Rawat"
                className="object-cover w-full h-full"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent" />
            </div>
            
            {/* Floating Badge */}
            <div className="absolute -bottom-4 -right-4 bg-card p-4 rounded-lg shadow-lg border">
              <Badge variant="default" className="text-sm font-medium">
                Assistant Vice President
              </Badge>
            </div>
          </div>

          {/* About Content */}
          <div ref={contentRef} className="space-y-6" data-testid="div-about-content">
            <div>
              <h2 className="text-4xl font-bold text-foreground mb-4">
                About Bijender Singh Rawat
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                A dedicated professional with extensive experience in financial services, 
                currently serving as Assistant Vice President at Orix Leasing & Financial 
                Services India Limited. Known for strategic thinking, leadership excellence, 
                and a passion for driving organizational growth.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-2xl font-semibold text-foreground">Professional Journey</h3>
              <p className="text-muted-foreground leading-relaxed">
                With a career spanning multiple years in the financial sector, Bijender has 
                consistently demonstrated expertise in leasing, financial planning, and 
                strategic business development. His leadership style combines analytical 
                precision with creative problem-solving.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-2xl font-semibold text-foreground">Beyond Business</h3>
              <p className="text-muted-foreground leading-relaxed">
                When not focused on business excellence, Bijender finds inspiration in poetry 
                and creative writing. His artistic pursuits complement his professional 
                achievements, showcasing a well-rounded personality that values both 
                analytical thinking and creative expression.
              </p>
            </div>
          </div>
        </div>

        {/* Achievements Grid */}
        <div ref={cardsRef} className="grid md:grid-cols-2 lg:grid-cols-4 gap-6" data-testid="grid-achievements">
          {achievements.map((achievement, index) => (
            <Card key={index} className="hover-elevate transition-all duration-300">
              <CardContent className="p-6 text-center space-y-4">
                <div className="flex justify-center text-primary">
                  {achievement.icon}
                </div>
                <h4 className="font-semibold text-foreground">{achievement.title}</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {achievement.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}