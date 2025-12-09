'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Bot, Zap, Shield, Cpu, Gamepad2, Trophy, ArrowRight } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_FEATURES = {
  title: 'AI-Powered Robot Gaming Features',
  subtitle: 'Advanced capabilities that give your robots the competitive edge in battle',
  ctaText: 'Start Building',
  ctaHref: '/signup',
  features: [
    {
      icon: 'Bot',
      title: 'Neural Network AI',
      description:
        'Advanced machine learning algorithms that adapt and evolve combat strategies in real-time',
      badge: 'Core AI',
    },
    {
      icon: 'Zap',
      title: 'Lightning-Fast Processing',
      description:
        'Sub-millisecond decision making with optimized neural pathways for competitive advantage',
      badge: 'Performance',
    },
    {
      icon: 'Shield',
      title: 'Defensive Matrix',
      description:
        'Predictive threat analysis and automated defensive maneuvers to protect your robot',
      badge: 'Defense',
    },
    {
      icon: 'Cpu',
      title: 'Multi-Core Processing',
      description:
        'Parallel processing capabilities for complex battle scenarios and strategic planning',
      badge: 'Hardware',
    },
    {
      icon: 'Gamepad2',
      title: 'Intuitive Controls',
      description:
        'Seamless integration between AI automation and manual override for hybrid gameplay',
      badge: 'Interface',
    },
    {
      icon: 'Trophy',
      title: 'Victory Analytics',
      description:
        "Comprehensive battle analysis and performance metrics to optimize your robot's capabilities",
      badge: 'Analytics',
    },
  ],
} as const;

type FeaturesProps = Partial<typeof DEFAULT_FEATURES>;

export default function Features(props: FeaturesProps) {
  const config = { ...DEFAULT_FEATURES, ...props };
  const navigate = useSmartNavigation();

  const getIcon = (iconName: string) => {
    const icons = {
      Bot: Bot,
      Zap: Zap,
      Shield: Shield,
      Cpu: Cpu,
      Gamepad2: Gamepad2,
      Trophy: Trophy,
    };
    const IconComponent = icons[iconName as keyof typeof icons] || Bot;
    return <IconComponent className="h-8 w-8" />;
  };

  const handleCTAClick = () => {
    navigate(config.ctaHref);
  };

  return (
    <section id="features" className="bg-background text-foreground py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 mb-16">
          {config.features.map((feature, idx) => (
            <Card
              key={idx}
              className="bg-card text-card-foreground border-border hover:bg-accent/5 transition-colors duration-300"
            >
              <CardContent className="p-8">
                <div className="flex items-start gap-4 mb-4">
                  <div className="bg-primary text-primary-foreground p-3 rounded-lg">
                    {getIcon(feature.icon)}
                  </div>
                  <Badge variant="secondary" className="bg-secondary text-secondary-foreground">
                    <span data-editable={`features[${idx}].badge`}>{feature.badge}</span>
                  </Badge>
                </div>

                <h3 className="text-xl font-semibold mb-3">
                  <span data-editable={`features[${idx}].title`}>{feature.title}</span>
                </h3>

                <p className="text-muted-foreground leading-relaxed">
                  <span data-editable={`features[${idx}].description`}>{feature.description}</span>
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <div className="bg-primary text-primary-foreground rounded-2xl p-12 max-w-4xl mx-auto">
            <h3 className="text-2xl sm:text-3xl font-bold mb-4">Ready to Dominate the Arena?</h3>
            <p className="text-lg text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
              Join thousands of developers building the next generation of AI-powered combat robots
            </p>
            <Button
              size="lg"
              onClick={handleCTAClick}
              data-editable-href="ctaHref"
              data-href={config.ctaHref}
              className="bg-background text-foreground hover:bg-background/90 text-lg px-8 py-6"
            >
              <span data-editable="ctaText">{config.ctaText}</span>
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
