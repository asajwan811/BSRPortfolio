import { 
  Mail, 
  Phone, 
  MapPin, 
  Building2, 
  Linkedin, 
  Twitter, 
  Facebook,
  Instagram
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';

export default function Footer() {
  // Mock contact information //todo: remove mock functionality
  const contactInfo = {
    email: "bijender.rawat@orix.co.in",
    phone: "+91 98765 43210",
    alternatePhone: "+91 11 4567 8900",
    address: {
      line1: "Orix Leasing & Financial Services India Limited",
      line2: "Corporate Office, Business District",
      city: "New Delhi",
      state: "Delhi",
      pincode: "110001",
      country: "India"
    }
  };

  const socialLinks = [
    {
      icon: <Linkedin className="h-5 w-5" />,
      label: "LinkedIn",
      url: "#",
      color: "hover:text-blue-600"
    },
    {
      icon: <Twitter className="h-5 w-5" />,
      label: "Twitter", 
      url: "#",
      color: "hover:text-blue-400"
    },
    {
      icon: <Facebook className="h-5 w-5" />,
      label: "Facebook",
      url: "#",
      color: "hover:text-blue-700"
    },
    {
      icon: <Instagram className="h-5 w-5" />,
      label: "Instagram",
      url: "#",
      color: "hover:text-pink-600"
    }
  ];

  const quickLinks = [
    { label: "About", href: "/" },
    { label: "Achievements", href: "/achievements" },
    { label: "Poetry Collection", href: "/poetry" },
    { label: "Contact", href: "/contact" }
  ];

  return (
    <footer className="bg-muted/50 border-t border-border" data-testid="footer-main">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand & Description */}
          <div className="lg:col-span-1 space-y-4" data-testid="div-footer-brand">
            <div className="text-2xl font-bold text-foreground">BSR</div>
            <p className="text-muted-foreground leading-relaxed">
              Assistant Vice President at Orix Leasing & Financial Services India Limited. 
              Dedicated to excellence in financial services and creative expression through poetry.
            </p>
            <div className="flex space-x-3">
              {socialLinks.map((social, index) => (
                <Button
                  key={index}
                  variant="ghost"
                  size="icon"
                  asChild
                  className={`hover-elevate transition-colors ${social.color}`}
                  data-testid={`button-footer-social-${social.label.toLowerCase()}`}
                >
                  <a href={social.url} target="_blank" rel="noopener noreferrer">
                    {social.icon}
                  </a>
                </Button>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4" data-testid="div-footer-links">
            <h3 className="text-lg font-semibold text-foreground">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a 
                    href={link.href}
                    className="text-muted-foreground hover:text-primary transition-colors"
                    data-testid={`link-footer-${link.label.toLowerCase()}`}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div className="space-y-4" data-testid="div-footer-contact">
            <h3 className="text-lg font-semibold text-foreground">Contact Information</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-primary flex-shrink-0" />
                <a 
                  href={`mailto:${contactInfo.email}`}
                  className="text-muted-foreground hover:text-primary transition-colors text-sm"
                  data-testid="link-footer-email"
                >
                  {contactInfo.email}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-primary flex-shrink-0" />
                <a 
                  href={`tel:${contactInfo.phone.replace(/\s/g, '')}`}
                  className="text-muted-foreground hover:text-primary transition-colors text-sm"
                  data-testid="link-footer-phone"
                >
                  {contactInfo.phone}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-primary flex-shrink-0" />
                <a 
                  href={`tel:${contactInfo.alternatePhone.replace(/\s/g, '')}`}
                  className="text-muted-foreground hover:text-primary transition-colors text-sm"
                  data-testid="link-footer-phone-alt"
                >
                  {contactInfo.alternatePhone}
                </a>
              </div>
            </div>
          </div>

          {/* Address */}
          <div className="space-y-4" data-testid="div-footer-address">
            <h3 className="text-lg font-semibold text-foreground">Address</h3>
            <div className="flex items-start gap-3">
              <MapPin className="h-4 w-4 text-primary flex-shrink-0 mt-1" />
              <div className="text-muted-foreground text-sm leading-relaxed">
                <p>{contactInfo.address.line1}</p>
                <p>{contactInfo.address.line2}</p>
                <p>{contactInfo.address.city}, {contactInfo.address.state}</p>
                <p>{contactInfo.address.pincode}</p>
                <p>{contactInfo.address.country}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3 pt-2">
              <Building2 className="h-4 w-4 text-primary flex-shrink-0" />
              <span className="text-muted-foreground text-sm font-medium">
                Assistant Vice President
              </span>
            </div>
          </div>
        </div>

        <Separator className="my-8" />

        {/* Bottom Section */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4" data-testid="div-footer-bottom">
          <p className="text-muted-foreground text-sm">
            © {new Date().getFullYear()} Bijender Singh Rawat. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            <button 
              className="hover:text-primary transition-colors"
              onClick={() => console.log('Privacy Policy clicked')}
              data-testid="button-privacy-policy"
            >
              Privacy Policy
            </button>
            <button 
              className="hover:text-primary transition-colors"
              onClick={() => console.log('Terms of Service clicked')}
              data-testid="button-terms-service"
            >
              Terms of Service
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}