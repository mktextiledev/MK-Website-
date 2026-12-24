import React from 'react';
import { Link } from 'react-router-dom';
import {
  Factory,
  ShieldCheck,
  Scissors,
  Truck,
  GraduationCap,
  Trophy,
  Building2,
  ArrowRight,
  MessageCircle,
} from 'lucide-react';
import { SEO } from '@/components/common/SEO';
import { SectionHeading } from '@/components/common/SectionHeading';
import { Reveal } from '@/components/common/Reveal';
import { Button } from '@/components/ui/button';
import { getGeneralQuoteWhatsAppUrl } from '@/utils/whatsapp';

const CAPABILITIES = [
  {
    icon: Factory,
    title: 'In-House Manufacturing Capabilities',
    description:
      'Equipped with modern industrial lockstitch, overlock, flatlock and precision cutting stations at our Nagpur facility for consistent bulk output.',
  },
  {
    icon: ShieldCheck,
    title: 'Uncompromising Product Quality',
    description:
      'Carefully sourced combed cotton, honeycomb pique, poly-cotton blends and breathable micro-mesh polyester tested for GSM accuracy, colour fastness and shrinkage control.',
  },
  {
    icon: Scissors,
    title: 'End-to-End Customisation',
    description:
      'Multi-head computerised logo embroidery, high-definition screen printing, full-garment sublimation, custom collar tipping and institutional branding.',
  },
  {
    icon: Truck,
    title: 'Reliable Wholesale Supply',
    description:
      'Structured production scheduling, size-graded packaging and dependable dispatch timelines serving wholesalers, distributors and direct institutional buyers across India.',
  },
];

const CUSTOMER_SEGMENTS = [
  {
    icon: GraduationCap,
    title: 'Schools, Colleges & Educational Institutions',
    description:
      'Durable everyday school uniforms, house polo t-shirts, winter tracksuits and PT sportswear engineered to withstand frequent washing and daily wear.',
  },
  {
    icon: Trophy,
    title: 'Sports Teams, Academies & Clubs',
    description:
      'Breathable cricket jerseys, team kits, training tees and coordinated athletic tracksuits customised with team colours, player names and crest branding.',
  },
  {
    icon: Building2,
    title: 'Corporate Businesses, Events & Bulk Buyers',
    description:
      'Smart corporate staff polo uniforms, promotional round neck t-shirts, industrial workwear tees and wholesale dealer assortments.',
  },
];

export function AboutPage() {
  return (
    <>
      <SEO
        title="About Us – Textile Manufacturer & Wholesale Apparel Supplier"
        description="Learn about MK Textiles in Nagpur, Maharashtra — our apparel manufacturing background, quality standards, custom branding capabilities and wholesale supply for schools, teams and businesses."
        canonicalPath="/about"
      />

      {/* Page Hero Banner */}
      <section className="bg-gradient-to-r from-brand-magenta to-brand-magenta-dark py-10 sm:py-20 text-white relative overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-15 bg-[radial-gradient(circle_at_80%_20%,#B80D50,transparent_50%)]"
        />
        <div className="container relative z-10 max-w-4xl">
          <div
            className="animate-hero-up inline-flex items-center gap-2.5 sm:gap-3 mb-2.5 sm:mb-3"
            style={{ animationDelay: '30ms' }}
          >
            <span className="h-[2px] w-6 sm:w-8 bg-brand-orange rounded-full" />
            <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.16em] sm:tracking-[0.2em] text-brand-orange">
              About MK Textiles
            </span>
          </div>
          <h1
            className="animate-hero-up text-2xl min-[390px]:text-[1.75rem] sm:text-5xl font-extrabold leading-tight"
            style={{ animationDelay: '100ms' }}
          >
            Trusted Apparel Manufacturing &amp; Wholesale Supply from Nagpur
          </h1>
          <p
            className="animate-hero-up mt-3 sm:mt-4 text-[13.5px] sm:text-lg text-slate-300 leading-relaxed max-w-2xl"
            style={{ animationDelay: '190ms' }}
          >
            Combining skilled garment craftsmanship, durable fabrics and scalable bulk production
            for institutions, sports teams, corporates and wholesale partners across India.
          </p>
        </div>
      </section>

      {/* Company Introduction & Business Background */}
      <section className="py-10 sm:py-20 bg-white">
        <div className="container">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6">
              <SectionHeading
                align="left"
                eyebrow="Our Story & Background"
                titlePrefix="Built on Craftsmanship,"
                titleHighlight="Scale & Reliability"
              />
              <div className="mt-5 space-y-4 text-sm sm:text-base text-slate-600 leading-relaxed">
                <p>
                  <strong className="text-brand-navy">MK Textiles</strong>, located at Wardhaman
                  Nagar, Pardi in Nagpur, Maharashtra, is a dedicated garment manufacturer and
                  wholesale apparel supplier focused on delivering dependable, well-constructed
                  clothing at competitive factory-direct wholesale terms.
                </p>
                <p>
                  Founded with a clear commitment to bridge the gap between high-grade fabric
                  selection and consistent bulk tailoring, our unit manufactures an extensive core
                  catalog spanning{' '}
                  <strong className="text-brand-navy">
                    polo t-shirts, round neck t-shirts, cricket jerseys, school uniforms and track
                    suits
                  </strong>
                  .
                </p>
                <p>
                  Every batch produced at MK Textiles goes through structured pattern grading,
                  precision seam construction and multi-point finishing checks so that repeat bulk
                  orders maintain identical sizing, shade consistency and stitch strength.
                </p>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              <div className="col-span-2 overflow-hidden rounded-2xl border border-slate-100 shadow-card">
                <img
                  src="/images/workers-stitching.jpg"
                  alt="Garment workers stitching apparel at MK Textiles manufacturing facility in Nagpur"
                  loading="lazy"
                  className="h-64 sm:h-72 w-full object-cover"
                />
              </div>
              <div className="overflow-hidden rounded-2xl border border-slate-100 shadow-soft">
                <img
                  src="/images/about-threads.jpg"
                  alt="Industrial thread cones and folded cotton fabric stacks at MK Textiles"
                  loading="lazy"
                  className="h-44 w-full object-cover"
                />
              </div>
              <div className="overflow-hidden rounded-2xl border border-slate-100 shadow-soft">
                <img
                  src="/images/factory-floor.jpg"
                  alt="MK Textiles production lines and cotton fabric inventory"
                  loading="lazy"
                  className="h-44 w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Manufacturing Capabilities, Product Quality, Customisation & Wholesale Supply */}
      <section className="py-14 sm:py-20 bg-brand-surface">
        <div className="container">
          <SectionHeading
            eyebrow="What Sets Us Apart"
            titlePrefix="Manufacturing, Quality &"
            titleHighlight="Customisation"
            subtitle="From raw fabric inspection to branded packaging, every stage is managed with commercial accountability."
          />

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {CAPABILITIES.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} variant="fade-up" delay={idx * 85}>
                  <div className="group h-full rounded-2xl border border-slate-200/80 bg-white p-7 shadow-soft transition-all duration-300 ease-luxury hover:-translate-y-1 hover:shadow-elevated hover:border-brand-magenta/25">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-magenta-light text-brand-magenta transition-all duration-300 group-hover:bg-brand-magenta group-hover:text-white group-hover:scale-105">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="mt-5 text-xl font-bold text-brand-navy transition-colors duration-200 group-hover:text-brand-magenta">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Who We Serve */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="container">
          <SectionHeading
            eyebrow="Who We Serve"
            titlePrefix="Apparel Solutions for"
            titleHighlight="Every Sector"
            subtitle="Tailored bulk supply programmes for institutions, sports organisations and corporate enterprises."
          />

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {CUSTOMER_SEGMENTS.map((seg, idx) => {
              const Icon = seg.icon;
              return (
                <Reveal key={seg.title} variant="fade-up" delay={idx * 90}>
                  <div className="group h-full rounded-2xl border border-slate-200/80 bg-white p-7 shadow-soft flex flex-col transition-all duration-300 ease-luxury hover:-translate-y-1 hover:shadow-elevated hover:border-brand-orange/30">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-orange-light text-brand-orange transition-all duration-300 group-hover:bg-brand-orange group-hover:text-white group-hover:scale-105">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="mt-5 text-lg font-bold text-brand-navy transition-colors duration-200 group-hover:text-brand-magenta">
                      {seg.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-slate-600 leading-relaxed flex-1">
                      {seg.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>

          {/* Bottom CTA Box */}
          <div className="mt-14 rounded-3xl bg-gradient-to-r from-brand-magenta to-brand-magenta-dark p-8 sm:p-10 text-white flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl font-extrabold">
                Looking for a Reliable Bulk Apparel Manufacturing Partner?
              </h3>
              <p className="mt-2 text-sm sm:text-base text-slate-300 max-w-2xl">
                Explore our product catalog or connect directly with our Nagpur wholesale desk for
                fabric specifications and bulk quotations.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Button asChild size="lg">
                <Link to="/products">
                  <span>Browse Products</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="whatsapp" size="lg">
                <a
                  href={getGeneralQuoteWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Request Quote</span>
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
