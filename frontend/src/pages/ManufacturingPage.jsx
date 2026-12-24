import React from 'react';
import { Link } from 'react-router-dom';
import {
  Layers,
  Scissors,
  Sparkles,
  CheckCircle2,
  Package,
  ArrowRight,
  MessageCircle,
} from 'lucide-react';
import { SEO } from '@/components/common/SEO';
import { SectionHeading } from '@/components/common/SectionHeading';
import { Reveal } from '@/components/common/Reveal';
import { Button } from '@/components/ui/button';
import { useSubtleParallax } from '@/hooks/useSubtleParallax';
import { getCustomisationWhatsAppUrl } from '@/utils/whatsapp';

const PROCESS_STEPS = [
  {
    step: '01',
    icon: Layers,
    title: 'Fabric Sourcing & GSM Verification',
    description:
      'We work with bio-washed combed cotton, spun poly-cotton, honeycomb pique, interlock knit and moisture-wicking polyester mesh verified for GSM weight and colour stability.',
  },
  {
    step: '02',
    icon: Scissors,
    title: 'Precision Pattern Grading & Cutting',
    description:
      'Standardised youth and adult size grading ensures uniform chest, shoulder and length measurements across hundreds or thousands of pieces.',
  },
  {
    step: '03',
    icon: Sparkles,
    title: 'Logo Embroidery, Printing & Sublimation',
    description:
      'In-house and partner customisation covering multi-head computerised embroidery, plastisol/HD screen printing, DTF transfers and vibrant full-panel sublimation.',
  },
  {
    step: '04',
    icon: CheckCircle2,
    title: 'Industrial Stitching & Seam Reinforcement',
    description:
      'Reinforced collar taping, double-needle hem stitching and bar-tacked plackets built for daily institutional, corporate and athletic use.',
  },
  {
    step: '05',
    icon: Package,
    title: 'Quality Inspection, Pressing & Bulk Dispatch',
    description:
      'Every garment undergoes thread trimming, steam pressing, size-wise polybag packing and master carton bundling for safe pan-India transport.',
  },
];

export function ManufacturingPage() {
  const [parallaxRef, parallaxOffset] = useSubtleParallax(10);

  return (
    <>
      <SEO
        title="Apparel Manufacturing Process & Custom Branding Facility"
        description="Discover MK Textiles' apparel manufacturing workflow in Nagpur — fabric GSM selection, industrial stitching, custom logo embroidery, sublimation printing and bulk quality control."
        canonicalPath="/manufacturing"
      />

      {/* Hero */}
      <section className="bg-gradient-to-r from-brand-magenta to-brand-magenta-dark py-10 sm:py-20 text-white">
        <div className="container max-w-4xl">
          <div
            className="animate-hero-up inline-flex items-center gap-2.5 sm:gap-3 mb-2.5 sm:mb-3"
            style={{ animationDelay: '30ms' }}
          >
            <span className="h-[2px] w-6 sm:w-8 bg-brand-orange rounded-full" />
            <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.16em] sm:tracking-[0.2em] text-brand-orange">
              Manufacturing Excellence
            </span>
          </div>
          <h1
            className="animate-hero-up text-2xl min-[390px]:text-[1.75rem] sm:text-5xl font-extrabold leading-tight"
            style={{ animationDelay: '100ms' }}
          >
            Precision Garment Manufacturing Built for Bulk Consistency
          </h1>
          <p
            className="animate-hero-up mt-3 sm:mt-4 text-[13.5px] sm:text-lg text-slate-300 leading-relaxed max-w-2xl"
            style={{ animationDelay: '190ms' }}
          >
            From raw knit selection to custom logo application and final inspection, our Nagpur
            production workflow is structured for repeatable wholesale quality.
          </p>
        </div>
      </section>

      {/* Workflow Steps */}
      <section className="py-10 sm:py-20 bg-white">
        <div className="container">
          <Reveal variant="fade-up">
            <SectionHeading
              eyebrow="Production Workflow"
              titlePrefix="How We Craft"
              titleHighlight="Your Apparel"
              subtitle="A disciplined 5-stage production pipeline ensuring durable seams, accurate sizing and sharp brand presentation."
            />
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PROCESS_STEPS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.step} variant="fade-up" delay={idx * 80} duration={640}>
                  <div className="group relative h-full rounded-2xl border border-slate-200/80 bg-white p-7 shadow-soft transition-all duration-300 ease-luxury hover:-translate-y-1 hover:shadow-elevated hover:border-brand-magenta/25">
                    <div className="flex items-center justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-magenta-light text-brand-magenta transition-all duration-300 group-hover:bg-brand-magenta group-hover:text-white group-hover:scale-105">
                        <Icon className="h-6 w-6" />
                      </div>
                      <span className="font-heading text-3xl font-extrabold text-slate-200 transition-colors duration-300 group-hover:text-brand-orange/35">
                        {item.step}
                      </span>
                    </div>
                    <h3 className="mt-5 text-lg font-bold text-brand-navy transition-colors duration-200 group-hover:text-brand-magenta">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Customisation Capabilities Highlight */}
      <section className="py-14 sm:py-20 bg-brand-surface">
        <div className="container">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-center">
            <Reveal variant="scale-in" className="lg:col-span-6">
              <div
                ref={parallaxRef}
                style={{ transform: `translate3d(0, ${parallaxOffset}px, 0)` }}
                className="group overflow-hidden rounded-2xl border-4 border-white shadow-card will-change-transform"
              >
                <img
                  src="/images/embroidery-detail.jpg"
                  alt="Multi-needle industrial embroidery and custom branding at MK Textiles"
                  loading="lazy"
                  className="w-full h-80 object-cover transition-transform duration-700 ease-luxury group-hover:scale-[1.03]"
                />
              </div>
            </Reveal>

            <Reveal variant="fade-up" delay={120} className="lg:col-span-6">
              <SectionHeading
                align="left"
                eyebrow="Custom Branding"
                titlePrefix="Tailored to Your"
                titleHighlight="Institution or Brand"
              />
              <ul className="mt-6 space-y-3 text-sm sm:text-base text-slate-700">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-brand-magenta shrink-0 mt-0.5" />
                  <span>
                    <strong>Computerised Embroidery:</strong> High-stitch-density chest crests,
                    school badges and sleeve monograms.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-brand-magenta shrink-0 mt-0.5" />
                  <span>
                    <strong>Screen &amp; Sublimation Printing:</strong> Vivid team jersey graphics,
                    player numbers, sponsor logos and corporate event prints.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-brand-magenta shrink-0 mt-0.5" />
                  <span>
                    <strong>Colour &amp; Trim Matching:</strong> Contrast collar tipping, piping,
                    rib cuffs and custom shade matching for bulk programmes.
                  </span>
                </li>
              </ul>

              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild size="lg">
                  <a
                    href={getCustomisationWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Discuss Custom Order</span>
                  </a>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link to="/products">
                    <span>Explore Product Range</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-1" />
                  </Link>
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
