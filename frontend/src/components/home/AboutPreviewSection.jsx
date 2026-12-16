import React from 'react';
import { Link } from 'react-router-dom';
import { Users, Layers, Handshake, ArrowRight } from 'lucide-react';
import { SectionHeading } from '@/components/common/SectionHeading';
import { Reveal } from '@/components/common/Reveal';

const PILLARS = [
  {
    icon: Users,
    label: 'Trusted Manufacturer',
  },
  {
    icon: Layers,
    label: 'Wide Product Range',
  },
  {
    icon: Handshake,
    label: 'Bulk & Institutional Supply',
  },
];

export function AboutPreviewSection() {
  return (
    <section className="py-10 sm:py-16 bg-white">
      <div className="container">
        <div className="grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-12 items-center">
          {/* Left Column: Company Introduction */}
          <Reveal variant="fade-up" delay={0} className="lg:col-span-4">
            <SectionHeading
              align="left"
              eyebrow="About Us"
              titlePrefix="About"
              titleHighlight="MK Textiles"
            />
            <p className="mt-4 text-sm sm:text-[15px] text-brand-navy/75 leading-relaxed">
              MK Textiles is a Nagpur-based manufacturer and wholesale supplier of high-quality
              apparel, including polo t-shirts, round neck t-shirts, cricket jerseys, school
              uniforms and tracksuits. With a focus on quality, customisation and timely delivery,
              we serve schools, sports teams, businesses and bulk buyers across India.
            </p>
            <Link
              to="/about"
              className="group mt-5 inline-flex items-center gap-2 text-sm font-bold text-brand-magenta hover:text-brand-magenta-dark transition-colors"
            >
              <span>Learn More About Our Manufacturing</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </Reveal>

          {/* Center Column: Thread Cones & Folded Fabric Stacks */}
          <Reveal variant="scale-in" delay={110} className="lg:col-span-4">
            <div className="group overflow-hidden rounded-2xl border border-slate-200/80 shadow-card">
              <img
                src="/images/about-threads.jpg"
                alt="Magenta and orange industrial textile thread cones beside folded cotton fabric stacks at MK Textiles"
                loading="lazy"
                className="h-56 w-full object-cover transition-transform duration-700 ease-luxury group-hover:scale-[1.04]"
              />
            </div>
          </Reveal>

          {/* Right Column: Blush-Tinted Trust Pillars Card */}
          <Reveal variant="fade-up" delay={210} className="lg:col-span-4">
            <div className="rounded-2xl bg-brand-magenta-light/90 border border-brand-magenta/10 p-6 sm:p-7">
              <div className="grid grid-cols-3 divide-x divide-brand-magenta/15 text-center">
                {PILLARS.map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <div
                      key={pillar.label}
                      className="group px-2 sm:px-3 flex flex-col items-center justify-center"
                    >
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-brand-magenta shadow-xs transition-all duration-300 ease-luxury group-hover:-translate-y-1 group-hover:bg-brand-magenta group-hover:text-white group-hover:shadow-sm">
                        <Icon className="h-5 w-5 stroke-[1.8]" />
                      </div>
                      <p className="mt-3 text-xs font-bold text-brand-navy leading-snug">
                        {pillar.label}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
