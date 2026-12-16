import React from 'react';
import { Factory, Layers, PackageCheck, Shirt } from 'lucide-react';
import { Reveal } from '@/components/common/Reveal';

const HIGHLIGHTS = [
  {
    icon: Factory,
    title: 'Manufacturer & Supplier',
    description: 'Direct from our manufacturing unit',
  },
  {
    icon: Layers,
    title: 'Quality Fabric',
    description: 'Durable, comfortable & long-lasting',
  },
  {
    icon: PackageCheck,
    title: 'Bulk Orders',
    description: 'Reliable supply for schools, teams & businesses',
  },
  {
    icon: Shirt,
    title: 'Customisation Available',
    description: 'Your logo, colours & designs as per requirement',
  },
];

export function BusinessHighlights() {
  return (
    <section aria-label="Business Highlights" className="relative z-20 -mt-8 sm:-mt-12 pb-4 sm:pb-6">
      <div className="container">
        <Reveal
          variant="fade-up"
          duration={700}
          className="rounded-2xl border border-slate-100 bg-white px-4 py-4 shadow-card sm:px-8 sm:py-6"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-slate-200/80">
            {HIGHLIGHTS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal
                  key={item.title}
                  variant="fade-up"
                  delay={idx * 80}
                  duration={600}
                  className={`group flex items-start gap-4 ${
                    idx > 0 ? 'lg:pl-7' : ''
                  } ${idx < HIGHLIGHTS.length - 1 ? 'lg:pr-6' : ''}`}
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-magenta-light text-brand-magenta transition-all duration-300 ease-luxury group-hover:bg-brand-magenta group-hover:text-white group-hover:scale-105 group-hover:shadow-sm">
                    <Icon className="h-6 w-6 stroke-[1.75]" />
                  </div>
                  <div>
                    <h2 className="text-base font-bold text-brand-navy leading-snug transition-colors duration-200 group-hover:text-brand-magenta">
                      {item.title}
                    </h2>
                    <p className="mt-1 text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
