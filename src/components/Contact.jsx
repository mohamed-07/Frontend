import React, { useState, useCallback } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
} from 'lucide-react';
import SectionHeader from './SectionHeader';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

const Contact = ({ contact = {} }) => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copiedField, setCopiedField] = useState(null);

  const handleChange = useCallback((e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
    setErrorMsg('');
  }, []);

  const handleCopy = async (value, field) => {
    if (!value || !navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Clipboard access may be blocked in non-HTTPS contexts
    }
  };

  const handleSendTelegram = (e) => {
    e.preventDefault();
    setErrorMsg('');

    const name = formData.name.trim();
    const email = formData.email.trim();
    const message = formData.message.trim().slice(0, 1000);

    if (!name || !email || !message) {
      setErrorMsg('Please complete all required fields before sending.');
      return;
    }

    if (!contact.phone) {
      setErrorMsg('Contact phone is not configured. Please use email instead.');
      return;
    }

    setIsSubmitting(true);

    const text = `New Consultation Request From My Website:\nName: ${name}\nEmail: ${email}\nMessage: ${message}`;
    window.open(
      `https://t.me/${contact.phone}?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer'
    );

    setFormData({ name: '', email: '', message: '' });
    setSubmitted(true);
    setIsSubmitting(false);

    setTimeout(() => {
      setSubmitted(false);
    }, 5000);
  };

  return (
    <section id="contact" className="py-20 sm:py-24 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeader
          index="06"
          label="Get in Touch"
          title="Contact"
          description="Available for civil engineering consulting, site supervision, and structural project collaboration."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Direct contact channels */}
          <div className="lg:col-span-5 space-y-4">
            <Card>
              <CardContent className="p-0 divide-y divide-border">
                {contact.address && (
                  <div className="flex items-start gap-3.5 p-5">
                    <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-accent text-accent-foreground">
                      <MapPin className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                        Location
                      </p>
                      <p className="text-sm font-medium text-foreground mt-0.5 leading-relaxed">
                        {contact.address}
                      </p>
                    </div>
                  </div>
                )}

                {contact.email && (
                  <div className="flex items-start justify-between gap-3 p-5">
                    <div className="flex items-start gap-3.5 min-w-0">
                      <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-accent text-accent-foreground">
                        <Mail className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                          Email
                        </p>
                        <a
                          href={`mailto:${contact.email}`}
                          className="text-sm font-medium text-primary hover:underline break-all mt-0.5 inline-block"
                        >
                          {contact.email}
                        </a>
                      </div>
                    </div>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() => handleCopy(contact.email, 'email')}
                      aria-label="Copy email address"
                      className="h-8 w-8 shrink-0 text-muted-foreground hover:text-foreground"
                    >
                      {copiedField === 'email' ? (
                        <Check className="h-3.5 w-3.5 text-emerald-600" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                    </Button>
                  </div>
                )}

                {contact.phone && (
                  <div className="flex items-start justify-between gap-3 p-5">
                    <div className="flex items-start gap-3.5 min-w-0">
                      <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-accent text-accent-foreground">
                        <Phone className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                          Phone / Telegram
                        </p>
                        <a
                          href={`tel:${contact.phone}`}
                          className="font-mono text-sm font-medium text-foreground hover:text-primary transition-colors mt-0.5 inline-block"
                        >
                          {contact.phone}
                        </a>
                      </div>
                    </div>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() => handleCopy(contact.phone, 'phone')}
                      aria-label="Copy phone number"
                      className="h-8 w-8 shrink-0 text-muted-foreground hover:text-foreground"
                    >
                      {copiedField === 'phone' ? (
                        <Check className="h-3.5 w-3.5 text-emerald-600" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Consultation form */}
          <div className="lg:col-span-7">
            <Card>
              <CardContent className="p-6 sm:p-8">
                <form onSubmit={handleSendTelegram} noValidate className="space-y-5">
                  {submitted && (
                    <div
                      role="status"
                      className="flex items-center gap-2.5 rounded-md border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm font-medium text-emerald-700 dark:text-emerald-400"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Your request has been prepared in Telegram.</span>
                    </div>
                  )}

                  {errorMsg && (
                    <div
                      role="alert"
                      className="flex items-center gap-2.5 rounded-md border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm font-medium text-destructive"
                    >
                      <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label
                        htmlFor="name"
                        className="font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground"
                      >
                        Full Name
                      </label>
                      <Input
                        id="name"
                        name="name"
                        type="text"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Your name"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="email"
                        className="font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground"
                      >
                        Email Address
                      </label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="you@company.com"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="message"
                      className="font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground"
                    >
                      Project Details
                    </label>
                    <Textarea
                      id="message"
                      name="message"
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Describe your project scope, location, or inquiry..."
                      required
                      className="resize-none"
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-1">
                    <p className="text-xs text-muted-foreground">
                      Opens Telegram with your pre-filled consultation message.
                    </p>
                    <Button
                      type="submit"
                      size="lg"
                      disabled={isSubmitting}
                      className="gap-2 w-full sm:w-auto"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>{isSubmitting ? 'Sending...' : 'Send via Telegram'}</span>
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
