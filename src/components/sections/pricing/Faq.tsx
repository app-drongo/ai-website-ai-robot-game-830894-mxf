'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ChevronDown, ChevronUp, MessageCircle } from 'lucide-react';
import { useState } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_FAQ = {
  title: 'Frequently Asked Questions',
  subtitle: 'Everything you need to know about our AI robot gaming platform',
  description:
    'Get answers to common questions about our pricing, features, and technical specifications.',
  contactText: 'Still have questions?',
  contactCta: 'Contact Support',
  contactHref: '/contact',
  faqs: [
    {
      id: '1',
      question: 'What AI technologies power your robot gaming platform?',
      answer:
        'Our platform leverages advanced machine learning algorithms, neural networks, and real-time decision engines. We use TensorFlow and PyTorch for model training, with custom reinforcement learning frameworks optimized for gaming scenarios.',
    },
    {
      id: '2',
      question: 'Can I integrate custom AI models with your platform?',
      answer:
        'Yes, our platform supports custom AI model integration through our comprehensive API. You can upload trained models, configure behavior parameters, and deploy them in real-time gaming environments with full version control.',
    },
    {
      id: '3',
      question: 'What programming languages are supported for robot development?',
      answer:
        'We support Python, C++, JavaScript, and Rust for robot programming. Our SDK provides libraries and frameworks for each language, with extensive documentation and code examples for rapid development.',
    },
    {
      id: '4',
      question: 'How does the real-time battle system handle latency?',
      answer:
        'Our distributed architecture uses edge computing and predictive algorithms to minimize latency. We maintain sub-20ms response times through optimized networking protocols and intelligent load balancing across global servers.',
    },
    {
      id: '5',
      question: 'What analytics and performance metrics are available?',
      answer:
        'Our analytics dashboard provides comprehensive metrics including AI decision accuracy, battle performance statistics, resource utilization, and detailed behavioral analysis. Export data via API for custom analysis workflows.',
    },
    {
      id: '6',
      question: 'Is there a free tier or trial period available?',
      answer:
        'Yes, we offer a 14-day free trial with full access to core features. The trial includes up to 5 AI robots, 100 battle simulations, and basic analytics. No credit card required to start.',
    },
  ],
} as const;

type FaqProps = Partial<typeof DEFAULT_FAQ>;

export default function Faq(props: FaqProps) {
  const config = { ...DEFAULT_FAQ, ...props };
  const navigate = useSmartNavigation();
  const [openItems, setOpenItems] = useState<Set<string>>(new Set());

  const toggleItem = (id: string) => {
    const newOpenItems = new Set(openItems);
    if (newOpenItems.has(id)) {
      newOpenItems.delete(id);
    } else {
      newOpenItems.add(id);
    }
    setOpenItems(newOpenItems);
  };

  const handleContactClick = () => {
    navigate(config.contactHref);
  };

  return (
    <section id="faq" className="bg-background text-foreground py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-xl text-muted-foreground mb-4">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            <span data-editable="description">{config.description}</span>
          </p>
        </div>

        {/* FAQ Items */}
        <div className="space-y-4 mb-16">
          {config.faqs.map((faq, idx) => {
            const isOpen = openItems.has(faq.id);
            return (
              <Card key={faq.id} className="bg-card text-card-foreground border-border">
                <CardContent className="p-0">
                  <button
                    onClick={() => toggleItem(faq.id)}
                    className="w-full p-6 text-left flex items-center justify-between hover:bg-accent hover:text-accent-foreground transition-colors"
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${faq.id}`}
                  >
                    <h3 className="text-lg font-semibold pr-4">
                      <span data-editable={`faqs[${idx}].question`}>{faq.question}</span>
                    </h3>
                    <div className="flex-shrink-0">
                      {isOpen ? (
                        <ChevronUp className="h-5 w-5 text-muted-foreground" />
                      ) : (
                        <ChevronDown className="h-5 w-5 text-muted-foreground" />
                      )}
                    </div>
                  </button>

                  {isOpen && (
                    <div id={`faq-answer-${faq.id}`} className="px-6 pb-6 pt-0">
                      <div className="text-muted-foreground leading-relaxed">
                        <span data-editable={`faqs[${idx}].answer`}>{faq.answer}</span>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Contact CTA */}
        <div className="text-center">
          <Card className="bg-muted text-muted-foreground border-border inline-block">
            <CardContent className="p-8">
              <div className="flex items-center justify-center mb-4">
                <MessageCircle className="h-8 w-8 text-primary mr-3" />
                <h3 className="text-xl font-semibold text-foreground">
                  <span data-editable="contactText">{config.contactText}</span>
                </h3>
              </div>
              <p className="text-muted-foreground mb-6 max-w-md">
                Our technical support team is here to help with any questions about implementation,
                integration, or platform capabilities.
              </p>
              <Button
                onClick={handleContactClick}
                className="bg-primary text-primary-foreground hover:bg-primary/90"
                data-editable-href="contactHref"
                data-href={config.contactHref}
              >
                <span data-editable="contactCta">{config.contactCta}</span>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
