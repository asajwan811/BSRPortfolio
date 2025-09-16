import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { BookOpen, Heart, Star, Calendar } from 'lucide-react';
import poetryImage from '@assets/generated_images/Poetry_collection_background_6377c7a8.png';

gsap.registerPlugin(ScrollTrigger);

interface Poem {
  id: number;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  featured: boolean;
}

export default function PoetrySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  // Mock poetry data //todo: remove mock functionality
  const poems: Poem[] = [
    {
      id: 1,
      title: "Echoes of Success",
      excerpt: "In the halls of ambition where dreams take flight...",
      category: "Professional",
      date: "2024-01-15",
      featured: true
    },
    {
      id: 2,
      title: "Moments of Reflection",
      excerpt: "When the world grows quiet and thoughts run deep...",
      category: "Personal",
      date: "2023-12-20",
      featured: false
    },
    {
      id: 3,
      title: "Leadership's Grace",
      excerpt: "To lead is not to command but to inspire...",
      category: "Leadership",
      date: "2023-11-10",
      featured: true
    },
    {
      id: 4,
      title: "The Journey Forward",
      excerpt: "Every step we take writes another line...",
      category: "Motivational",
      date: "2023-10-05",
      featured: false
    },
    {
      id: 5,
      title: "Seasons of Change",
      excerpt: "Like autumn leaves that dance in the wind...",
      category: "Nature",
      date: "2023-09-18",
      featured: false
    },
    {
      id: 6,
      title: "Digital Dreams",
      excerpt: "In screens of light where futures are born...",
      category: "Technology",
      date: "2023-08-25",
      featured: true
    }
  ];

  const categories = ['All', 'Professional', 'Personal', 'Leadership', 'Motivational', 'Nature', 'Technology'];
  
  const filteredPoems = selectedCategory === 'All' 
    ? poems 
    : poems.filter(poem => poem.category === selectedCategory);

  useEffect(() => {
    const section = sectionRef.current;
    const header = headerRef.current;
    const grid = gridRef.current;

    if (!section || !header || !grid) return;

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

    // Animate poem cards
    gsap.fromTo(grid.children,
      { opacity: 0, y: 30, scale: 0.95 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.6,
        stagger: 0.1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: grid,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse"
        }
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, [filteredPoems]);

  const handleReadPoem = (poem: Poem) => {
    console.log(`Read poem: ${poem.title}`);
    // Future: Navigate to full poem page
  };

  return (
    <section 
      ref={sectionRef}
      className="py-20 relative overflow-hidden"
      data-testid="section-poetry"
    >
      {/* Background */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-5"
        style={{ backgroundImage: `url(${poetryImage})` }}
      />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div ref={headerRef} className="text-center mb-12" data-testid="div-poetry-header">
          <div className="flex justify-center mb-4">
            <BookOpen className="h-12 w-12 text-primary" />
          </div>
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Poetry Collection
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            A collection of thoughts, reflections, and inspirations woven into verse. 
            Each poem tells a story of professional journey, personal growth, and 
            the beauty found in everyday moments.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-12" data-testid="div-category-filters">
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              onClick={() => setSelectedCategory(category)}
              className="text-sm"
              data-testid={`button-category-${category.toLowerCase()}`}
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Poems Grid */}
        <div 
          ref={gridRef}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          data-testid="grid-poems"
        >
          {filteredPoems.map((poem) => (
            <Card 
              key={poem.id} 
              className={`hover-elevate transition-all duration-300 ${
                poem.featured ? 'ring-2 ring-primary/20' : ''
              }`}
            >
              <CardHeader className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <CardTitle className="text-xl font-semibold text-foreground leading-tight">
                    {poem.title}
                  </CardTitle>
                  {poem.featured && (
                    <Star className="h-5 w-5 text-primary fill-current flex-shrink-0 mt-1" />
                  )}
                </div>
                
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="h-4 w-4" />
                  {new Date(poem.date).toLocaleDateString('en-US', { 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}
                </div>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <p className="text-muted-foreground italic leading-relaxed">
                  "{poem.excerpt}"
                </p>
                
                <div className="flex items-center justify-between">
                  <Badge variant="secondary" className="text-xs">
                    {poem.category}
                  </Badge>
                  
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => handleReadPoem(poem)}
                    className="text-primary hover:text-primary/80"
                    data-testid={`button-read-poem-${poem.id}`}
                  >
                    Read More
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-12">
          <Button 
            size="lg"
            onClick={() => console.log('View all poems clicked')}
            data-testid="button-view-all-poems"
          >
            <Heart className="mr-2 h-5 w-5" />
            View Complete Collection
          </Button>
        </div>
      </div>
    </section>
  );
}