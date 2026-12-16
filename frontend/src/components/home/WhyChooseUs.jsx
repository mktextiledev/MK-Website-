import React from 'react';
import { Award, Palette, Layers, Truck } from 'lucide-react';
import { SectionHeading } from '@/components/common/SectionHeading';
import { Reveal } from '@/components/common/Reveal';
import { useSubtleParallax } from '@/hooks/useSubtleParallax';

const STRENGTHS = [
  {
    icon: Award,
    title: 'Quality Materials',
    description: 'Premium fabrics for comfort, strength and long life',
  },
  {
    icon: Palette,
    title: 'Custom Designs',
    description: 'Tailored colours, logos and styles for your brand or institution',
  },
  {
    icon: Layers,
    title: 'Bulk Production',
    description: 'Large-scale manufacturing with consistent quality',
  },
  {
    icon: Truck,
    title: 'Reliable Delivery',
    description: 'On-time dispatch and pan-India supply support',
  },
];

export function WhyChooseUs() {
  const [parallaxRef, parallaxOffset] = useSubtleParallax(12);

  return (
    <section className="py-10 sm:py-18 bg-brand-surface overflow-hidden">
      <div className="container">
        <div className="grid grid-cols-1 gap-10 sm:gap-12 lg:grid-cols-12 items-center">
          {/* Left Manufacturing & Workers Stitching Collage (mobile-safe bounds, desktop sm:/lg: UNCHANGED) */}
          <Reveal
            variant="scale-in"
            duration={750}
            className="lg:col-span-5 relative pt-2 pl-2 pb-7 pr-3 sm:pt-0 sm:pl-0 sm:pb-10 sm:pr-8"
          >
            <div ref={parallaxRef} className="relative">
              {/* Decorative Orange Accent Block Top-Left */}
              <div
                aria-hidden="true"
                className="absolute -top-2 -left-2 sm:-top-3 sm:-left-3 h-20 w-20 sm:h-28 sm:w-28 rounded-2xl bg-brand-orange transition-transform duration-500"
              />

              {/* Main Garment Workers Stitching Photograph */}
              <div className="group relative z-10 overflow-hidden rounded-2xl border-4 border-white shadow-card">
                <img
                  src="/images/workers-stitching.jpg"
                  alt="Skilled tailors stitching garments on industrial sewing machines at MK Textiles Nagpur"
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-luxury group-hover:scale-[1.03]"
                />
              </div>

              {/* Overlapping Embroidery Machine Inset Bottom-Right */}
              <div
                style={{ transform: `translate3d(0, ${-parallaxOffset}px, 0)` }}
                className="group absolute -bottom-6 -right-2 sm:-bottom-10 sm:-right-8 z-20 w-36 min-[390px]:w-40 sm:w-52 overflow-hidden rounded-2xl border-4 border-white bg-white shadow-elevated will-change-transform transition-shadow duration-300 hover:shadow-2xl"
              >
                <img
                  src="/images/embroidery-detail.jpg"
                  alt="Industrial custom logo embroidery machine stitching navy pique fabric"
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-500 ease-luxury group-hover:scale-[1.04]"
                />
              </div>
            </div>
          </Reveal>

          {/* Right Strength Cards */}
          <div className="lg:col-span-7">
            <Reveal variant="fade-up">
              <SectionHeading
                align="left"
                eyebrow="Our Strength"
                titlePrefix="Why Choose"
                titleHighlight="MK Textiles?"
                subtitle="A trusted name in apparel manufacturing and wholesale supply, combining quality, scale and customisation to meet diverse requirements."
              />
            </Reveal>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {STRENGTHS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <Reveal
                    key={item.title}
                    variant="fade-up"
                    delay={100 + idx * 85}
                    duration={620}
                  >
                    <div className="group flex h-full items-start gap-4 rounded-2xl border border-slate-200/75 bg-white p-5 shadow-soft transition-all duration-300 ease-luxury hover:-translate-y-1 hover:shadow-card hover:border-brand-orange/30">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-orange-light text-brand-orange transition-all duration-300 ease-luxury group-hover:bg-brand-orange group-hover:text-white group-hover:scale-105">
                        <Icon className="h-5 w-5 stroke-[2]" />
                      </div>
                      <div>
                        <h3 className="text-base font-bold text-brand-navy transition-colors duration-200 group-hover:text-brand-magenta">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-xs sm:text-sm text-brand-navy/70 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
