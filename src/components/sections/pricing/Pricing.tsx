'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Check, Zap, Shield, Cpu } from 'lucide-react';
import { useState } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_PRICING = {
  title: 'Choose Your AI Robot Gaming Plan',
  subtitle:
    'Scale your robot army with our flexible pricing tiers designed for developers and gaming studios',
  billingToggle: 'Monthly',
  plans: [
    {
      name: 'Starter',
      price: '$29',
      period: '/month',
      description: 'Perfect for indie developers and small projects',
      features: [
        'Up to 5 AI robots',
        'Basic neural networks',
        'Community support',
        'Standard battle arena',
        'API access',
      ],
      ctaText: 'Start Building',
      ctaHref: '/signup/starter',
      popular: false,
      icon: 'Zap',
    },
    {
      name: 'Professional',
      price: '$99',
      period: '/month',
      description: 'Advanced features for serious game developers',
      features: [
        'Up to 50 AI robots',
        'Advanced neural networks',
        'Priority support',
        'Custom battle arenas',
        'Full API access',
        'Real-time analytics',
        'Team collaboration',
      ],
      ctaText: 'Go Professional',
      ctaHref: '/signup/professional',
      popular: true,
      icon: 'Cpu',
    },
    {
      name: 'Enterprise',
      price: '$299',
      period: '/month',
      description: 'Complete solution for gaming studios and enterprises',
      features: [
        'Unlimited AI robots',
        'Custom AI models',
        '24/7 dedicated support',
        'White-label solution',
        'Advanced analytics',
        'Custom integrations',
        'SLA guarantee',
      ],
      ctaText: 'Contact Sales',
      ctaHref: '/contact/enterprise',
      popular: false,
      icon: 'Shield',
    },
  ],
  faqTitle: 'Frequently Asked Questions',
  faqs: [
    {
      question: 'How does the AI robot training work?',
      answer:
        'Our platform uses advanced machine learning algorithms to train your robots through reinforcement learning. Robots learn from battles, improving their strategies and combat effectiveness over time.',
    },
    {
      question: 'Can I customize the neural networks?',
      answer:
        "Yes, Professional and Enterprise plans allow full customization of neural network architectures. You can modify layers, activation functions, and training parameters to optimize your robots' performance.",
    },
    {
      question: 'What programming languages are supported?',
      answer:
        'Our API supports Python, JavaScript, C++, and Rust. We provide comprehensive SDKs and documentation for seamless integration with your existing development workflow.',
    },
  ],
} as const;

type PricingProps = Partial<typeof DEFAULT_PRICING>;

export default function Pricing(props: PricingProps) {
  const config = { ...DEFAULT_PRICING, ...props };
  const navigate = useSmartNavigation();
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Zap':
        return <Zap className="h-6 w-6" />;
      case 'Cpu':
        return <Cpu className="h-6 w-6" />;
      case 'Shield':
        return <Shield className="h-6 w-6" />;
      default:
        return <Zap className="h-6 w-6" />;
    }
  };

  const handlePlanSelect = (href: string) => {
    navigate(href);
  };

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <section id="pricing" className="bg-background text-foreground py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            <span data-editable="title">{config.title}</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
        </div>

        {/* Pricing Plans */}
        <div className="grid gap-8 lg:grid-cols-3 mb-20">
          {config.plans.map((plan, idx) => (
            <Card
              key={idx}
              className={`relative ${plan.popular ? 'border-primary shadow-lg scale-105' : 'border-border'} bg-card text-card-foreground`}
            >
              {plan.popular && (
                <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-primary text-primary-foreground">
                  Most Popular
                </Badge>
              )}

              <CardHeader className="text-center pb-8">
                <div className="flex justify-center mb-4 text-primary">{getIcon(plan.icon)}</div>
                <CardTitle className="text-2xl font-bold">
                  <span data-editable={`plans[${idx}].name`}>{plan.name}</span>
                </CardTitle>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-4xl font-bold" data-editable={`plans[${idx}].price`}>
                    {plan.price}
                  </span>
                  <span className="text-muted-foreground" data-editable={`plans[${idx}].period`}>
                    {plan.period}
                  </span>
                </div>
                <p className="text-muted-foreground mt-2">
                  <span data-editable={`plans[${idx}].description`}>{plan.description}</span>
                </p>
              </CardHeader>

              <CardContent className="space-y-6">
                <ul className="space-y-3">
                  {plan.features.map((feature, featureIdx) => (
                    <li key={featureIdx} className="flex items-center gap-3">
                      <Check className="h-5 w-5 text-primary flex-shrink-0" />
                      <span data-editable={`plans[${idx}].features[${featureIdx}]`}>{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  className={`w-full ${plan.popular ? 'bg-primary text-primary-foreground hover:bg-primary/90' : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'}`}
                  onClick={() => handlePlanSelect(plan.ctaHref)}
                  data-editable-href={`plans[${idx}].ctaHref`}
                  data-href={plan.ctaHref}
                >
                  <span data-editable={`plans[${idx}].ctaText`}>{plan.ctaText}</span>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* FAQ Section */}
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">
            <span data-editable="faqTitle">{config.faqTitle}</span>
          </h2>

          <div className="space-y-4">
            {config.faqs.map((faq, idx) => (
              <Card key={idx} className="bg-card text-card-foreground">
                <CardHeader
                  className="cursor-pointer hover:bg-accent hover:text-accent-foreground transition-colors"
                  onClick={() => toggleFaq(idx)}
                >
                  <CardTitle className="text-lg font-semibold flex justify-between items-center">
                    <span data-editable={`faqs[${idx}].question`}>{faq.question}</span>
                    <span className="text-2xl">{openFaq === idx ? '−' : '+'}</span>
                  </CardTitle>
                </CardHeader>

                {openFaq === idx && (
                  <CardContent className="pt-0">
                    <p className="text-muted-foreground leading-relaxed">
                      <span data-editable={`faqs[${idx}].answer`}>{faq.answer}</span>
                    </p>
                  </CardContent>
                )}
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
