import React, { useState } from 'react';
import {
  Phone,
  Mail,
  Clock,
  MapPin,
  MessageCircle,
  Send,
  CheckCircle2,
} from 'lucide-react';
import { SEO } from '@/components/common/SEO';
import { SectionHeading } from '@/components/common/SectionHeading';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { BUSINESS_INFO } from '@/utils/constants';
import { getGeneralQuoteWhatsAppUrl, getWhatsAppUrl } from '@/utils/whatsapp';

export function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    organisation: '',
    phone: '',
    email: '',
    requirement: '',
    message: '',
  });
  const [error, setError] = useState('');
  const [submittedMessage, setSubmittedMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.phone.trim() || !formData.message.trim()) {
      setError('Please fill in your Name, Phone Number, and Enquiry Details.');
      return;
    }

    const formattedText = [
      `Hello MK Textiles, I would like to make a wholesale enquiry:`,
      `• Name: ${formData.name.trim()}`,
      formData.organisation.trim() ? `• Organisation: ${formData.organisation.trim()}` : null,
      `• Phone: ${formData.phone.trim()}`,
      formData.email.trim() ? `• Email: ${formData.email.trim()}` : null,
      formData.requirement.trim() ? `• Product Interest: ${formData.requirement.trim()}` : null,
      `• Requirement: ${formData.message.trim()}`,
    ]
      .filter(Boolean)
      .join('\n');

    setSubmittedMessage(formattedText);
  };

  return (
    <>
      <SEO
        title="Contact Us – Wholesale Apparel Enquiries in Nagpur"
        description="Contact MK Textiles at Plot No. 35 Laxmi Nagar, Wardhaman Nagar, Pardi, Nagpur (Phone: 08048060834, Email: mktextilesnagpur@gmail.com) for bulk apparel orders and custom quotations."
        canonicalPath="/contact"
      />

      {/* Header Banner */}
      <section className="bg-gradient-to-r from-brand-magenta to-brand-magenta-dark py-10 sm:py-18 text-white">
        <div className="container max-w-4xl">
          <div
            className="animate-hero-up inline-flex items-center gap-2.5 sm:gap-3 mb-2.5 sm:mb-3"
            style={{ animationDelay: '30ms' }}
          >
            <span className="h-[2px] w-6 sm:w-8 bg-brand-orange rounded-full" />
            <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.16em] sm:tracking-[0.2em] text-brand-orange">
              Contact MK Textiles
            </span>
          </div>
          <h1
            className="animate-hero-up text-2xl min-[390px]:text-[1.75rem] sm:text-5xl font-extrabold leading-tight"
            style={{ animationDelay: '100ms' }}
          >
            Let&apos;s Discuss Your Bulk Apparel Requirement
          </h1>
          <p
            className="animate-hero-up mt-2.5 sm:mt-3 text-[13.5px] sm:text-lg text-slate-300 leading-relaxed max-w-2xl"
            style={{ animationDelay: '180ms' }}
          >
            Reach out via phone, WhatsApp, email or visit our Nagpur manufacturing facility for
            samples and wholesale quotations.
          </p>
        </div>
      </section>

      {/* Contact Cards + Enquiry Form */}
      <section className="py-9 sm:py-18 bg-brand-surface">
        <div className="container">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Fixed Static Business Information */}
            <div className="lg:col-span-5 space-y-5">
              <div className="rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-7 shadow-soft space-y-6">
                <SectionHeading
                  align="left"
                  eyebrow="Direct Channels"
                  titlePrefix="Business"
                  titleHighlight="Information"
                />

                {/* Click-to-call */}
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-magenta-light text-brand-magenta">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="text-sm font-bold text-brand-navy">Phone (Click to Call)</h2>
                    <a
                      href={BUSINESS_INFO.phoneTel}
                      className="mt-0.5 block text-lg font-extrabold text-brand-magenta hover:underline"
                    >
                      {BUSINESS_INFO.phoneDisplay}
                    </a>
                    <p className="text-xs text-slate-500">{BUSINESS_INFO.phoneNote}</p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-magenta-light text-brand-magenta">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="text-sm font-bold text-brand-navy">Email</h2>
                    <a
                      href={BUSINESS_INFO.emailHref}
                      className="mt-0.5 block text-sm font-semibold text-slate-700 hover:text-brand-magenta break-all"
                    >
                      {BUSINESS_INFO.email}
                    </a>
                  </div>
                </div>

                {/* Business Hours */}
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-magenta-light text-brand-magenta">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="text-sm font-bold text-brand-navy">Business Hours</h2>
                    <p className="mt-0.5 text-sm font-semibold text-slate-700">
                      {BUSINESS_INFO.hoursDays}
                    </p>
                    <p className="text-sm text-slate-600">{BUSINESS_INFO.hoursTime}</p>
                  </div>
                </div>

                {/* Address */}
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-magenta-light text-brand-magenta">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="text-sm font-bold text-brand-navy">Manufacturing Address</h2>
                    <p className="mt-0.5 text-sm text-slate-600 leading-relaxed">
                      {BUSINESS_INFO.address}
                    </p>
                  </div>
                </div>

                <div className="pt-2">
                  <Button asChild variant="whatsapp" size="lg" className="w-full">
                    <a
                      href={getGeneralQuoteWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageCircle className="h-5 w-5" />
                      <span>Instant WhatsApp Enquiry</span>
                    </a>
                  </Button>
                </div>
              </div>
            </div>

            {/* Simple Contact Enquiry Form */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-soft">
                <SectionHeading
                  align="left"
                  eyebrow="Send an Enquiry"
                  titlePrefix="Request a Wholesale"
                  titleHighlight="Quotation"
                  subtitle="Fill in your requirement details below to send your enquiry directly to our wholesale desk."
                />

                {submittedMessage ? (
                  <div className="animate-toast-in mt-6 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-6 space-y-4">
                    <div className="flex items-center gap-3 text-emerald-800">
                      <CheckCircle2 className="h-6 w-6 text-emerald-600 shrink-0" />
                      <h3 className="text-lg font-bold">
                        Your Enquiry Summary is Ready to Send!
                      </h3>
                    </div>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      Choose your preferred channel below to transmit your enquiry immediately to
                      the MK Textiles team:
                    </p>
                    <div className="flex flex-col sm:flex-row gap-3 pt-1">
                      <Button asChild variant="whatsapp" className="flex-1">
                        <a
                          href={getWhatsAppUrl(submittedMessage)}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <MessageCircle className="h-4 w-4" />
                          <span>Send via WhatsApp</span>
                        </a>
                      </Button>
                      <Button asChild variant="navy" className="flex-1">
                        <a
                          href={`mailto:${BUSINESS_INFO.email}?subject=${encodeURIComponent(
                            `Wholesale Enquiry from ${formData.name}`
                          )}&body=${encodeURIComponent(submittedMessage)}`}
                        >
                          <Mail className="h-4 w-4" />
                          <span>Send via Email</span>
                        </a>
                      </Button>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedMessage('');
                        setFormData({
                          name: '',
                          organisation: '',
                          phone: '',
                          email: '',
                          requirement: '',
                          message: '',
                        });
                      }}
                      className="text-xs font-semibold text-slate-500 hover:text-brand-navy underline"
                    >
                      Submit another enquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
                    {error && (
                      <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
                        {error}
                      </div>
                    )}

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div className="space-y-1.5">
                        <Label htmlFor="contact-name">
                          Full Name <span className="text-brand-magenta">*</span>
                        </Label>
                        <Input
                          id="contact-name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Your name"
                          required
                        />
                      </div>

                      <div className="space-y-1.5">
                        <Label htmlFor="contact-org">School / Company / Team Name</Label>
                        <Input
                          id="contact-org"
                          name="organisation"
                          value={formData.organisation}
                          onChange={handleChange}
                          placeholder="e.g. Apex International School"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div className="space-y-1.5">
                        <Label htmlFor="contact-phone">
                          Phone / WhatsApp Number <span className="text-brand-magenta">*</span>
                        </Label>
                        <Input
                          id="contact-phone"
                          name="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="e.g. 9876543210"
                          required
                        />
                      </div>

                      <div className="space-y-1.5">
                        <Label htmlFor="contact-email">Email Address</Label>
                        <Input
                          id="contact-email"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="you@example.com"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <Label htmlFor="contact-req">Product Category of Interest</Label>
                      <Input
                        id="contact-req"
                        name="requirement"
                        value={formData.requirement}
                        onChange={handleChange}
                        placeholder="e.g. Custom Polo T-shirts, School Uniforms, Cricket Jerseys"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <Label htmlFor="contact-message">
                        Requirement &amp; Estimated Quantity{' '}
                        <span className="text-brand-magenta">*</span>
                      </Label>
                      <Textarea
                        id="contact-message"
                        name="message"
                        rows={4}
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Share approximate quantity, preferred fabric/colours, and logo customisation details..."
                        required
                      />
                    </div>

                    <Button type="submit" size="lg" className="w-full sm:w-auto px-8">
                      <Send className="h-4 w-4" />
                      <span>Prepare Wholesale Enquiry</span>
                    </Button>
                  </form>
                )}
              </div>
            </div>
          </div>

          {/* Google Maps Integration */}
          <div className="mt-10 overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-soft">
            <iframe
              title="MK Textiles Nagpur Facility Map"
              src={BUSINESS_INFO.mapEmbedUrl}
              className="h-[380px] w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </section>
    </>
  );
}
