'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  ArrowRight,
  Shield,
  BarChart3,
  Circleee,
  Play,
  CheckCircle,
  TrendingUp,
  Users,
  Zap,
} from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';
import { useState } from 'react';

const DEFAULT_HERO = {
  headline: 'Transform Your Financial Future with Next-Generation Technology',
  subheadline:
    'Empowering businesses and investors with cutting-edge fintech solutions that deliver unprecedented growth, security, and financial intelligence.',
  description:
    'Join thousands of forward-thinking companies who trust our platform to streamline operations, maximize returns, and unlock new opportunities in the digital economy.',
  primaryCtaText: 'Start Free Trial',
  primaryCtaHref: '/signup',
  secondaryCtaText: 'Watch Demo',
  secondaryCtaHref: '/demo',
  features: ['Enterprise-grade security', 'Real-time analytics', '24/7 support'],
  trustBadge: 'Trusted by 10,000+ companies',
  statsLabel: 'Active Users',
  statsValue: '2.5M+',
  videoThumbnail:
    'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=450&fit=crop&crop=center',
  videoAlt: 'Fintech platform demo video',
} as const;

type HeroProps = Partial<typeof DEFAULT_HERO>;

export default function Hero(props: HeroProps) {
  const config = { ...DEFAULT_HERO, ...props };
  const navigate = useSmartNavigation();
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);

  const handlePrimaryClick = () => {
    navigate(config.primaryCtaHref);
  };

  const handleSecondaryClick = () => {
    navigate(config.secondaryCtaHref);
  };

  const handleVideoClick = () => {
    setIsVideoPlaying(true);
    navigate(config.secondaryCtaHref);
  };

  const featureIcons = [Shield, BarChart3, HeadphonesIcon];

  return (
    <section id="hero" className="bg-background text-foreground py-20 lg:py-32 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:gap-20 lg:grid-cols-2 items-center">
          {/* Content Column */}
          <div className="space-y-8">
            {/* Trust Badge */}
            <div className="flex items-center gap-2">
              <Badge
                variant="secondary"
                className="bg-primary/10 text-primary border-primary/20 hover:bg-primary/20 transition-colors"
              >
                <Users className="w-3 h-3 mr-1" />
                <span data-editable="trustBadge">{config.trustBadge}</span>
              </Badge>
              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                <TrendingUp className="w-4 h-4 text-primary" />
                <span data-editable="statsValue">{config.statsValue}</span>
                <span data-editable="statsLabel">{config.statsLabel}</span>
              </div>
            </div>

            {/* Headlines */}
            <div className="space-y-6">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight tracking-tight">
                <span data-editable="headline">{config.headline}</span>
              </h1>

              <p className="text-xl sm:text-2xl text-muted-foreground leading-relaxed">
                <span data-editable="subheadline">{config.subheadline}</span>
              </p>

              <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl">
                <span data-editable="description">{config.description}</span>
              </p>
            </div>

            {/* Features List */}
            <div className="grid gap-4 sm:grid-cols-3">
              {config.features.map((feature, idx) => {
                const IconComponent = featureIcons[idx] || CheckCircle;
                return (
                  <div
                    key={idx}
                    className="flex items-center gap-3 p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
                  >
                    <div className="flex-shrink-0 w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                      <IconComponent className="w-4 h-4 text-primary" />
                    </div>
                    <span className="text-sm font-medium" data-editable={`features[${idx}]`}>
                      {feature}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button
                size="lg"
                onClick={handlePrimaryClick}
                data-editable-href="primaryCtaHref"
                data-href={config.primaryCtaHref}
                className="bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-200 shadow-lg hover:shadow-xl group"
              >
                <Zap className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform" />
                <span data-editable="primaryCtaText">{config.primaryCtaText}</span>
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>

              <Button
                variant="outline"
                size="lg"
                onClick={handleSecondaryClick}
                data-editable-href="secondaryCtaHref"
                data-href={config.secondaryCtaHref}
                className="border-border hover:bg-accent hover:text-accent-foreground transition-all duration-200 group"
              >
                <Play className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform" />
                <span data-editable="secondaryCtaText">{config.secondaryCtaText}</span>
              </Button>
            </div>
          </div>

          {/* Visual Column */}
          <div className="relative">
            <Card className="bg-card border-border shadow-2xl hover:shadow-3xl transition-all duration-300 overflow-hidden">
              <CardContent className="p-0">
                <div className="relative group cursor-pointer" onClick={handleVideoClick}>
                  <div className="aspect-video bg-gradient-to-br from-primary/20 via-accent/10 to-secondary/20 flex items-center justify-center relative overflow-hidden">
                    {/* Placeholder for video thumbnail */}
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/5" />

                    {/* Play Button Overlay */}
                    <div className="relative z-10 w-20 h-20 bg-primary/90 rounded-full flex items-center justify-center group-hover:bg-primary group-hover:scale-110 transition-all duration-300 shadow-lg">
                      <Play className="w-8 h-8 text-primary-foreground ml-1" />
                    </div>

                    {/* Decorative Elements */}
                    <div className="absolute top-4 left-4 w-3 h-3 bg-primary rounded-full animate-pulse" />
                    <div className="absolute top-8 right-8 w-2 h-2 bg-accent rounded-full animate-pulse delay-300" />
                    <div className="absolute bottom-6 left-8 w-4 h-4 bg-secondary rounded-full animate-pulse delay-700" />
                  </div>

                  {/* Video metadata overlay */}
                  <div className="absolute bottom-4 left-4 right-4 bg-background/95 backdrop-blur-sm rounded-lg p-3 border border-border">
                    <div className="flex items-center justify-between">
                      <div className="text-sm font-medium text-foreground">Platform Demo</div>
                      <div className="text-xs text-muted-foreground">3:42</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Floating Stats Card */}
            <Card className="absolute -bottom-6 -left-6 bg-card border-border shadow-xl p-4 hidden sm:block">
              <CardContent className="p-0">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <BarChart3 className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-foreground">Growth Rate</div>
                    <div className="text-lg font-bold text-primary">+127%</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
