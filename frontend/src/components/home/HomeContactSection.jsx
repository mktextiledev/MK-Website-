import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, MessageCircle, ExternalLink } from 'lucide-react';
import { SectionHeading } from '@/components/common/SectionHeading';
import { Reveal } from '@/components/common/Reveal';
import { Button } from '@/components/ui/button';
import { BUSINESS_INFO } from '@/utils/constants';
import { getGeneralQuoteWhatsAppUrl } from '@/utils/whatsapp';

export function HomeContactSection() {
  return (
    <section className="py-10 sm:py-16 bg-brand-surface">
      <div className="container">
        <div className="grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-12 items-stretch">
          {/* Contact Details Card */}
          <Reveal
            variant="fade-up"
            delay={0}
            className="lg:col-span-5 rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-8 shadow-soft flex flex-col justify-between"
          >
            <div>
              <SectionHeading
                align="left"
                eyebrow="Visit Our Unit"
                titlePrefix="Connect With"
                titleHighlight="MK Textiles"
                subtitle="Visit our manufacturing facility in Nagpur or reach out directly for bulk apparel samples and wholesale quotations."
              />

              <div className="mt-6 space-y-4 text-sm">
                <div className="flex items-start gap-3.5">
                  <MapPin className="h-5 w-5 text-brand-magenta shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-brand-navy">Manufacturing &amp; Office Address</p>
                    <p className="mt-0.5 text-slate-600 leading-relaxed">{BUSINESS_INFO.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="h-5 w-5 text-brand-magenta shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-brand-navy">Phone</p>
                    <a
                      href={BUSINESS_INFO.phoneTel}
                      className="mt-0.5 inline-block font-semibold text-brand-magenta hover:underline"
                    >
                      {BUSINESS_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail className="h-5 w-5 text-brand-magenta shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-brand-navy">Email</p>
                    <a
                      href={BUSINESS_INFO.emailHref}
                      className="mt-0.5 inline-block text-slate-600 hover:text-brand-magenta transition-colors break-all"
                    >
                      {BUSINESS_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="h-5 w-5 text-brand-magenta shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-brand-navy">Business Hours</p>
                    <p className="mt-0.5 text-slate-600">
                      {BUSINESS_INFO.hoursDays} ({BUSINESS_INFO.hoursTime})
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 sm:mt-7 pt-4 sm:pt-5 border-t border-slate-100 grid grid-cols-2 sm:flex sm:flex-wrap gap-2.5 sm:gap-3">
              <Button asChild variant="whatsapp" className="w-full sm:flex-1 px-3 sm:px-5 text-xs sm:text-sm">
                <a
                  href={getGeneralQuoteWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" />
                  <span>WhatsApp Enquiry</span>
                </a>
              </Button>
              <Button asChild variant="outline" className="w-full sm:flex-1 px-3 sm:px-5 text-xs sm:text-sm">
                <Link to="/contact">
                  <span>Enquiry Form</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                </Link>
              </Button>
            </div>
          </Reveal>

          {/* Google Maps Embed */}
          <Reveal
            variant="scale-in"
            delay={120}
            className="lg:col-span-7 overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-soft min-h-[260px] sm:min-h-[340px]"
          >
            <iframe
              title="MK Textiles Nagpur Location Map"
              src={BUSINESS_INFO.mapEmbedUrl}
              className="h-full min-h-[260px] sm:min-h-[340px] w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
