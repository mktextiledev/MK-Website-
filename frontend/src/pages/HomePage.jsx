import React from 'react';
import { SEO } from '@/components/common/SEO';
import { HeroSection } from '@/components/home/HeroSection';
import { BusinessHighlights } from '@/components/home/BusinessHighlights';
import { CategoryShowcase } from '@/components/home/CategoryShowcase';
import { WhyChooseUs } from '@/components/home/WhyChooseUs';
import { CustomisationBanner } from '@/components/home/CustomisationBanner';
import { AboutPreviewSection } from '@/components/home/AboutPreviewSection';
import { HomeContactSection } from '@/components/home/HomeContactSection';

export function HomePage() {
  return (
    <>
      <SEO
        title="Apparel Manufacturer & Wholesale Supplier in Nagpur"
        description="MK Textiles manufactures and supplies wholesale polo t-shirts, round neck t-shirts, cricket jerseys, school uniforms and tracksuits in Nagpur, Maharashtra for schools, teams, businesses and institutions."
        canonicalPath="/"
      />
      <HeroSection />
      <BusinessHighlights />
      <CategoryShowcase />
      <WhyChooseUs />
      <CustomisationBanner />
      <AboutPreviewSection />
      <HomeContactSection />
    </>
  );
}
