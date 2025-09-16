import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Award, 
  Trophy, 
  Star, 
  Building2, 
  Users, 
  TrendingUp,
  Calendar,
  Target
} from 'lucide-react';
import awardsImage from '@assets/generated_images/Awards_achievement_placeholder_30f17955.png';
import teamImage from '@assets/generated_images/Team_collaboration_placeholder_8d555ee7.png';
import meetingImage from '@assets/generated_images/Meeting_room_placeholder_e2dbb612.png';
import buildingImage from '@assets/generated_images/Corporate_building_placeholder_e067b986.png';

gsap.registerPlugin(ScrollTrigger);

interface Achievement {
  id: number;
  title: string;
  description: string;
  category: string;
  year: string;
  icon: React.ReactNode;
  featured: boolean;
}

export default function AchievementsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const achievementsRef = useRef<HTMLDivElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);

  // Mock achievements data //todo: remove mock functionality
  const achievements: Achievement[] = [
    {
      id: 1,
      title: "Assistant Vice President Promotion",
      description: "Promoted to Assistant Vice President at Orix Leasing & Financial Services India Limited, recognizing exceptional leadership and strategic contribution to organizational growth.",
      category: "Career Milestone",
      year: "2023",
      icon: <Building2 className="h-6 w-6" />,
      featured: true
    },
    {
      id: 2,
      title: "Excellence in Financial Services",
      description: "Recognized for outstanding performance in financial planning, risk management, and client relationship development across multiple quarters.",
      category: "Professional Recognition",
      year: "2022",
      icon: <Trophy className="h-6 w-6" />,
      featured: true
    },
    {
      id: 3,
      title: "Team Leadership Award",
      description: "Acknowledged for exceptional team leadership and mentoring, resulting in 25% improvement in team performance and client satisfaction scores.",
      category: "Leadership",
      year: "2022",
      icon: <Users className="h-6 w-6" />,
      featured: false
    },
    {
      id: 4,
      title: "Strategic Business Development",
      description: "Led successful implementation of new business strategies resulting in significant revenue growth and market expansion initiatives.",
      category: "Business Growth",
      year: "2021",
      icon: <TrendingUp className="h-6 w-6" />,
      featured: true
    },
    {
      id: 5,
      title: "Industry Innovation Recognition",
      description: "Recognized for implementing innovative financial solutions and digital transformation initiatives within the leasing sector.",
      category: "Innovation",
      year: "2021",
      icon: <Star className="h-6 w-6" />,
      featured: false
    },
    {
      id: 6,
      title: "Client Excellence Achievement",
      description: "Achieved highest client satisfaction ratings and successfully managed key corporate accounts with zero default rates.",
      category: "Client Service",
      year: "2020",
      icon: <Target className="h-6 w-6" />,
      featured: false
    }
  ];

  // Mock statistics //todo: remove mock functionality
  const stats = [
    { label: "Years of Experience", value: "15+", icon: <Calendar className="h-6 w-6" /> },
    { label: "Client Satisfaction", value: "98%", icon: <Star className="h-6 w-6" /> },
    { label: "Team Members Led", value: "50+", icon: <Users className="h-6 w-6" /> },
    { label: "Projects Completed", value: "200+", icon: <Trophy className="h-6 w-6" /> }
  ];

  useEffect(() => {
    const section = sectionRef.current;
    const header = headerRef.current;
    const statsDiv = statsRef.current;
    const achievementsDiv = achievementsRef.current;
    const gallery = galleryRef.current;

    if (!section || !header || !statsDiv || !achievementsDiv || !gallery) return;

    // Animate header
    gsap.fromTo(header,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: section,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse"
        }
      }
    );

    // Animate stats with stagger
    gsap.fromTo(statsDiv.children,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: statsDiv,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse"
        }
      }
    );

    // Animate achievements
    gsap.fromTo(achievementsDiv.children,
      { opacity: 0, y: 30, scale: 0.95 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.6,
        stagger: 0.15,
        ease: "power2.out",
        scrollTrigger: {
          trigger: achievementsDiv,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse"
        }
      }
    );

    // Animate gallery images
    gsap.fromTo(gallery.children,
      { opacity: 0, scale: 0.8 },
      {
        opacity: 1,
        scale: 1,
        duration: 0.8,
        stagger: 0.1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: gallery,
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

  return (
    <section 
      ref={sectionRef}
      className="py-20 bg-background"
      data-testid="section-achievements"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div ref={headerRef} className="text-center mb-16" data-testid="div-achievements-header">
          <div className="flex justify-center mb-4">
            <Award className="h-12 w-12 text-primary" />
          </div>
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Professional Achievements
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            A journey of excellence marked by significant milestones, professional recognition, 
            and contributions to the financial services industry. Each achievement represents 
            dedication to excellence and commitment to organizational success.
          </p>
        </div>

        {/* Statistics */}
        <div ref={statsRef} className="grid md:grid-cols-4 gap-6 mb-16" data-testid="grid-statistics">
          {stats.map((stat, index) => (
            <Card key={index} className="text-center hover-elevate transition-all duration-300">
              <CardContent className="p-6 space-y-4">
                <div className="flex justify-center text-primary">
                  {stat.icon}
                </div>
                <div className="text-3xl font-bold text-foreground">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Achievements Grid */}
        <div ref={achievementsRef} className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16" data-testid="grid-achievements-detailed">
          {achievements.map((achievement) => (
            <Card 
              key={achievement.id} 
              className={`hover-elevate transition-all duration-300 ${
                achievement.featured ? 'ring-2 ring-primary/20' : ''
              }`}
            >
              <CardHeader className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-primary/10 rounded-lg text-primary">
                      {achievement.icon}
                    </div>
                    {achievement.featured && (
                      <Badge variant="default" className="text-xs">Featured</Badge>
                    )}
                  </div>
                  <Badge variant="outline" className="text-xs">{achievement.year}</Badge>
                </div>
                
                <CardTitle className="text-xl font-semibold text-foreground leading-tight">
                  {achievement.title}
                </CardTitle>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <p className="text-muted-foreground leading-relaxed text-sm">
                  {achievement.description}
                </p>
                
                <Badge variant="secondary" className="text-xs">
                  {achievement.category}
                </Badge>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Image Gallery */}
        <div className="space-y-8">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-foreground mb-4">
              Professional Journey
            </h3>
            <p className="text-muted-foreground">
              Visual highlights from career milestones and professional environments
            </p>
          </div>
          
          <div ref={galleryRef} className="grid md:grid-cols-2 lg:grid-cols-4 gap-6" data-testid="gallery-professional">
            <div className="aspect-[4/3] relative overflow-hidden rounded-lg shadow-lg">
              <img 
                src={awardsImage}
                alt="Professional Awards and Recognition"
                className="object-cover w-full h-full hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
              <div className="absolute bottom-4 left-4 text-white">
                <p className="font-semibold">Awards & Recognition</p>
              </div>
            </div>

            <div className="aspect-[4/3] relative overflow-hidden rounded-lg shadow-lg">
              <img 
                src={teamImage}
                alt="Team Leadership and Collaboration"
                className="object-cover w-full h-full hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
              <div className="absolute bottom-4 left-4 text-white">
                <p className="font-semibold">Team Leadership</p>
              </div>
            </div>

            <div className="aspect-[4/3] relative overflow-hidden rounded-lg shadow-lg">
              <img 
                src={meetingImage}
                alt="Strategic Business Meetings"
                className="object-cover w-full h-full hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
              <div className="absolute bottom-4 left-4 text-white">
                <p className="font-semibold">Strategic Planning</p>
              </div>
            </div>

            <div className="aspect-[4/3] relative overflow-hidden rounded-lg shadow-lg">
              <img 
                src={buildingImage}
                alt="Corporate Environment"
                className="object-cover w-full h-full hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
              <div className="absolute bottom-4 left-4 text-white">
                <p className="font-semibold">Corporate Excellence</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}