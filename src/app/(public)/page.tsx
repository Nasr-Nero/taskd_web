import type { Metadata } from 'next';
import { BenefitsSection } from '@/components/home/BenefitsSection';
import { ChallengeBand } from '@/components/home/ChallengeBand';
import { CtaBanner } from '@/components/home/CtaBanner';
import { FeaturedSection } from '@/components/home/FeaturedSection';
import { HeroBanner } from '@/components/home/HeroBanner';
import { PartnersBar } from '@/components/home/PartnersBar';
import { Testimonials } from '@/components/home/Testimonials';

export const metadata: Metadata = { title: { absolute: 'TaskD – Déléguez vos tâches, restez productif' } };

export default function HomePage() {
  return (
    <div className="page-container space-y-20 md:space-y-24">
      <HeroBanner />
      <PartnersBar />
      <BenefitsSection />
      <CtaBanner />
      <FeaturedSection />
      <ChallengeBand />
      <Testimonials />
    </div>
  );
}