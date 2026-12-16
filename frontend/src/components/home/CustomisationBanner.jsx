import React from 'react';
import { PenTool, ArrowRight } from 'lucide-react';
import { Reveal } from '@/components/common/Reveal';
import { getCustomisationWhatsAppUrl } from '@/utils/whatsapp';

export function CustomisationBanner() {
  return (
    <section className="py-8 sm:py-14 bg-white">
      <div className="container">
        <Reveal variant="scale-in" duration={720}>
          <div className="group/banner relative overflow-hidden rounded-2xl sm:rounded-3xl bg-brand-magenta shadow-elevated">
            {/* Authentic Woven Textile Photography Backdrop with subtle hover drift */}
            <img
              src="/images/cat-customised-tshirts.jpg"
              alt="Draped magenta textile fabric and hanging customised polo t-shirts"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover object-right opacity-30 mix-blend-luminosity transition-transform duration-1000 ease-luxury group-hover/banner:scale-[1.03]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-brand-navy/85 via-brand-magenta/92 to-brand-orange/90"
            />

            <div className="relative z-10 grid grid-cols-1 gap-5 sm:gap-6 px-5 py-6 sm:px-10 sm:py-9 lg:grid-cols-12 items-center">
              {/* Left Hanging Custom Polos Rack Photograph */}
              <div className="lg:col-span-3">
                <div className="overflow-hidden rounded-xl sm:rounded-2xl border-2 border-white/30 bg-white/10 shadow-lg max-w-[240px] sm:max-w-xs mx-auto lg:mx-0">
                  <img
                    src="/images/cat-customised-tshirts.jpg"
                    alt="Customised polo t-shirts in navy, white, orange and magenta on hanging rack"
                    loading="lazy"
                    className="aspect-[16/10] sm:aspect-[4/3] w-full object-cover transition-transform duration-700 ease-luxury group-hover/banner:scale-[1.03]"
                  />
                </div>
              </div>

              {/* Center Heading & Description */}
              <div className="lg:col-span-6 text-white text-center lg:text-left">
                <h2 className="text-xl min-[390px]:text-2xl sm:text-3xl font-extrabold leading-tight text-white">
                  Your Brand. Your Design. Our Craft.
                </h2>
                <p className="mt-2 sm:mt-2.5 text-[13.5px] sm:text-base text-white/90 leading-relaxed max-w-xl mx-auto lg:mx-0">
                  Get customised t-shirts, jerseys, uniforms and tracksuits with your logo, colours
                  and branding.
                </p>
              </div>

              {/* Right CTA Button */}
              <div className="lg:col-span-3 flex justify-center lg:justify-end">
                <a
                  href={getCustomisationWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/cta inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 sm:px-6 sm:py-3.5 text-xs sm:text-sm font-bold text-brand-navy shadow-md transition-all duration-200 ease-luxury hover:-translate-y-0.5 hover:bg-brand-surface hover:shadow-xl active:scale-[0.98]"
                >
                  <PenTool className="h-4 w-4 text-brand-magenta transition-transform duration-200 group-hover/cta:-rotate-6" />
                  <span>Get Customised Quote</span>
                  <ArrowRight className="h-4 w-4 text-brand-magenta transition-transform duration-200 group-hover/cta:translate-x-1" />
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
