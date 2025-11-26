'use client';

import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Circleee, Mail, Phone, MapPin } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_FOOTER = {
  companyName: 'FinTech Solutions',
  tagline:
    'Revolutionizing financial services through intelligent technology and seamless innovation',
  description:
    'Empowering businesses and individuals with cutting-edge financial technology solutions for a smarter, more connected future.',

  // Contact Information
  email: 'contact@fintechsolutions.com',
  phone: '+1 (555) 123-4567',
  address: '123 Financial District, New York, NY 10004',

  // Navigation Links
  productLinks: [
    { label: 'Digital Banking', href: '/products/banking' },
    { label: 'Payment Solutions', href: '/products/payments' },
    { label: 'Investment Platform', href: '/products/investments' },
  ],

  companyLinks: [
    { label: 'About Us', href: '/about' },
    { label: 'Careers', href: '/careers' },
    { label: 'Press', href: '/press' },
  ],

  supportLinks: [
    { label: 'Help Center', href: '/support' },
    { label: 'API Documentation', href: '/docs' },
    { label: 'Security', href: '/security' },
  ],

  legalLinks: [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Service', href: '/terms' },
    { label: 'Compliance', href: '/compliance' },
  ],

  // Social Media
  linkedinUrl: 'https://linkedin.com/company/fintechsolutions',

  // Copyright
  copyrightText: '© 2024 FinTech Solutions. All rights reserved.',
  regulatoryText: 'Licensed and regulated by financial authorities. Member FDIC.',
} as const;

type FooterProps = Partial<typeof DEFAULT_FOOTER>;

export default function Footer(props: FooterProps) {
  const config = { ...DEFAULT_FOOTER, ...props };
  const navigate = useSmartNavigation();

  const handleLinkClick = (href: string) => {
    navigate(href);
  };

  const handleSocialClick = (url: string) => {
    if (typeof window !== 'undefined') {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <section id="footer" className="bg-card text-card-foreground border-t border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-12 lg:py-16">
          <div className="grid gap-8 lg:grid-cols-12">
            {/* Company Info */}
            <div className="lg:col-span-4">
              <div className="space-y-4">
                <h2 className="text-2xl font-bold text-primary">
                  <span data-editable="companyName">{config.companyName}</span>
                </h2>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  <span data-editable="tagline">{config.tagline}</span>
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  <span data-editable="description">{config.description}</span>
                </p>

                {/* Contact Info */}
                <div className="space-y-2 pt-4">
                  <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <Mail className="h-4 w-4 text-primary" />
                    <span data-editable="email">{config.email}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <Phone className="h-4 w-4 text-primary" />
                    <span data-editable="phone">{config.phone}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <MapPin className="h-4 w-4 text-primary" />
                    <span data-editable="address">{config.address}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Navigation Links */}
            <div className="lg:col-span-8">
              <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                {/* Products */}
                <div>
                  <h3 className="font-semibold text-foreground mb-4">Products</h3>
                  <ul className="space-y-3">
                    {config.productLinks.map((link, idx) => (
                      <li key={idx}>
                        <Button
                          variant="ghost"
                          className="h-auto p-0 text-sm text-muted-foreground hover:text-primary justify-start"
                          onClick={() => handleLinkClick(link.href)}
                          data-editable-href={`productLinks[${idx}].href`}
                          data-href={link.href}
                        >
                          <span data-editable={`productLinks[${idx}].label`}>{link.label}</span>
                        </Button>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Company */}
                <div>
                  <h3 className="font-semibold text-foreground mb-4">Company</h3>
                  <ul className="space-y-3">
                    {config.companyLinks.map((link, idx) => (
                      <li key={idx}>
                        <Button
                          variant="ghost"
                          className="h-auto p-0 text-sm text-muted-foreground hover:text-primary justify-start"
                          onClick={() => handleLinkClick(link.href)}
                          data-editable-href={`companyLinks[${idx}].href`}
                          data-href={link.href}
                        >
                          <span data-editable={`companyLinks[${idx}].label`}>{link.label}</span>
                        </Button>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Support */}
                <div>
                  <h3 className="font-semibold text-foreground mb-4">Support</h3>
                  <ul className="space-y-3">
                    {config.supportLinks.map((link, idx) => (
                      <li key={idx}>
                        <Button
                          variant="ghost"
                          className="h-auto p-0 text-sm text-muted-foreground hover:text-primary justify-start"
                          onClick={() => handleLinkClick(link.href)}
                          data-editable-href={`supportLinks[${idx}].href`}
                          data-href={link.href}
                        >
                          <span data-editable={`supportLinks[${idx}].label`}>{link.label}</span>
                        </Button>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Legal */}
                <div>
                  <h3 className="font-semibold text-foreground mb-4">Legal</h3>
                  <ul className="space-y-3">
                    {config.legalLinks.map((link, idx) => (
                      <li key={idx}>
                        <Button
                          variant="ghost"
                          className="h-auto p-0 text-sm text-muted-foreground hover:text-primary justify-start"
                          onClick={() => handleLinkClick(link.href)}
                          data-editable-href={`legalLinks[${idx}].href`}
                          data-href={link.href}
                        >
                          <span data-editable={`legalLinks[${idx}].label`}>{link.label}</span>
                        </Button>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        <Separator className="bg-border" />

        {/* Bottom Footer */}
        <div className="py-6">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="flex flex-col sm:flex-row items-center gap-4 text-sm text-muted-foreground">
              <span data-editable="copyrightText">{config.copyrightText}</span>
              <span className="hidden sm:inline">•</span>
              <span data-editable="regulatoryText">{config.regulatoryText}</span>
            </div>

            {/* Social Media */}
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="sm"
                className="h-9 w-9 p-0 text-muted-foreground hover:text-primary hover:bg-accent"
                onClick={() => handleSocialClick(config.linkedinUrl)}
                data-editable-href="linkedinUrl"
                data-href={config.linkedinUrl}
                aria-label="Follow us on LinkedIn"
              >
                <Circleee className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
