'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Mail, Phone, MapPin, Send, MessageSquare, Clock } from 'lucide-react';
import { useState } from 'react';

const DEFAULT_CONTACT = {
  title: 'Contact Our AI Robot Gaming Team',
  subtitle:
    'Ready to revolutionize your gaming experience? Get in touch with our technical experts.',
  formTitle: 'Send us a Message',
  formSubtitle: 'Our team will respond within 24 hours',
  contactMethods: [
    {
      icon: 'Mail',
      title: 'Email Support',
      value: 'support@airobotgaming.com',
      description: 'Technical inquiries and support',
    },
    {
      icon: 'Phone',
      title: 'Phone Support',
      value: '+1 (555) 123-4567',
      description: 'Mon-Fri, 9AM-6PM PST',
    },
    {
      icon: 'MapPin',
      title: 'Headquarters',
      value: 'San Francisco, CA',
      description: 'Silicon Valley Tech Hub',
    },
  ],
  formFields: {
    nameLabel: 'Full Name',
    namePlaceholder: 'Enter your full name',
    emailLabel: 'Email Address',
    emailPlaceholder: 'your.email@company.com',
    companyLabel: 'Company',
    companyPlaceholder: 'Your company name',
    messageLabel: 'Message',
    messagePlaceholder: 'Tell us about your AI robot gaming project requirements...',
    submitText: 'Send Message',
    submitIcon: 'Send',
  },
  responseTime: 'We typically respond within 24 hours',
  privacyNote: 'Your information is secure and will never be shared with third parties.',
} as const;

type ContactProps = Partial<typeof DEFAULT_CONTACT>;

export default function Contact(props: ContactProps) {
  const config = { ...DEFAULT_CONTACT, ...props };
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Reset form
    setFormData({ name: '', email: '', company: '', message: '' });
    setIsSubmitting(false);
  };

  const getIcon = (iconName: string) => {
    const icons = {
      Mail: Mail,
      Phone: Phone,
      MapPin: MapPin,
      Send: Send,
      MessageSquare: MessageSquare,
      Clock: Clock,
    };
    const IconComponent = icons[iconName as keyof typeof icons] || Mail;
    return <IconComponent className="h-6 w-6" />;
  };

  return (
    <section id="contact" className="bg-background text-foreground py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            <span data-editable="title">{config.title}</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
        </div>

        <div className="grid gap-12 lg:grid-cols-2">
          {/* Contact Methods */}
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                <MessageSquare className="h-7 w-7 text-primary" />
                Get in Touch
              </h2>
              <div className="space-y-6">
                {config.contactMethods.map((method, idx) => (
                  <Card
                    key={idx}
                    className="bg-card text-card-foreground border-border hover:bg-accent/50 transition-colors"
                  >
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <div className="bg-primary text-primary-foreground p-3 rounded-lg">
                          {getIcon(method.icon)}
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-lg mb-1">
                            <span data-editable={`contactMethods[${idx}].title`}>
                              {method.title}
                            </span>
                          </h3>
                          <p className="text-primary font-medium mb-2">
                            <span data-editable={`contactMethods[${idx}].value`}>
                              {method.value}
                            </span>
                          </p>
                          <p className="text-muted-foreground">
                            <span data-editable={`contactMethods[${idx}].description`}>
                              {method.description}
                            </span>
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Response Time */}
              <div className="mt-8 p-4 bg-accent text-accent-foreground rounded-lg">
                <div className="flex items-center gap-3">
                  <Clock className="h-5 w-5 text-primary" />
                  <span className="font-medium">
                    <span data-editable="responseTime">{config.responseTime}</span>
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <Card className="bg-card text-card-foreground border-border">
              <CardContent className="p-8">
                <div className="mb-6">
                  <h2 className="text-2xl font-bold mb-2">
                    <span data-editable="formTitle">{config.formTitle}</span>
                  </h2>
                  <p className="text-muted-foreground">
                    <span data-editable="formSubtitle">{config.formSubtitle}</span>
                  </p>
                </div>

                <form
                  onSubmit={handleSubmit}
                  className="space-y-6"
                  data-form-id="6937fc9eed1ac92ec98d3554"
                >
                  <div className="grid gap-6 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="name">
                        <span data-editable="formFields.nameLabel">
                          {config.formFields.nameLabel}
                        </span>
                      </Label>
                      <Input
                        id="name"
                        type="text"
                        value={formData.name}
                        onChange={e => handleInputChange('name', e.target.value)}
                        placeholder={config.formFields.namePlaceholder}
                        required
                        className="bg-background border-border"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">
                        <span data-editable="formFields.emailLabel">
                          {config.formFields.emailLabel}
                        </span>
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={e => handleInputChange('email', e.target.value)}
                        placeholder={config.formFields.emailPlaceholder}
                        required
                        className="bg-background border-border"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="company">
                      <span data-editable="formFields.companyLabel">
                        {config.formFields.companyLabel}
                      </span>
                    </Label>
                    <Input
                      id="company"
                      type="text"
                      value={formData.company}
                      onChange={e => handleInputChange('company', e.target.value)}
                      placeholder={config.formFields.companyPlaceholder}
                      className="bg-background border-border"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">
                      <span data-editable="formFields.messageLabel">
                        {config.formFields.messageLabel}
                      </span>
                    </Label>
                    <Textarea
                      id="message"
                      value={formData.message}
                      onChange={e => handleInputChange('message', e.target.value)}
                      placeholder={config.formFields.messagePlaceholder}
                      rows={5}
                      required
                      className="bg-background border-border resize-none"
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <div className="flex items-center gap-2">
                        <div className="h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
                        Sending...
                      </div>
                    ) : (
                      <div className="flex items-center gap-2">
                        {getIcon(config.formFields.submitIcon)}
                        <span data-editable="formFields.submitText">
                          {config.formFields.submitText}
                        </span>
                      </div>
                    )}
                  </Button>
                </form>

                <p className="text-sm text-muted-foreground mt-6 text-center">
                  <span data-editable="privacyNote">{config.privacyNote}</span>
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
