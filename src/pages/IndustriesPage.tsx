import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { GENERATED_IMAGES, INDUSTRY_SECTORS } from '../data/siteData';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { PageHero } from '../components/PageHero';
import { ExploreCard } from '../components/ExploreCard';

export const IndustriesPage: React.FC = () => {
  return (
    <div className="bg-white pt-[64px] lg:pt-[72px]">
      <PageHero
        eyebrow="Industries"
        title="Industries"
        subtitle="Combining global technology heritage with deep domain expertise across six vital enterprise, mobility, manufacturing, and public infrastructure sectors."
        image={GENERATED_IMAGES.heroEnterpriseSkyline}
        imageAlt="Connected urban infrastructure and skyline representing industries served by NEC India"
        compact
      />

      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          { label: 'Industries' },
        ]}
      />

      <section className="py-16 lg:py-24 bg-[#F4F6F9] border-b border-[#DCE2EC]">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
          <div className="max-w-3xl mb-12">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0B1F4D] mb-4">
              Domain-Driven Innovation Across Six Core Sectors
            </h2>
            <p className="text-[15px] text-slate-600 leading-[1.7]">
              Each industry practice integrates specialized hardware, software, analytics, and operational support tailored to regulatory, safety, and throughput expectations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {INDUSTRY_SECTORS.map((ind) => (
              <ExploreCard
                key={ind.id}
                to={ind.path}
                title={ind.title}
                description={ind.summary}
                image={ind.image}
                imageAlt={ind.imageAlt}
                imagePosition={ind.imagePosition}
                ctaLabel={`Explore ${ind.shortTitle}`}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl font-semibold text-[#0B1F4D] mb-2">
              Need assistance? Talk to our sector experts.
            </h2>
            <p className="text-sm text-slate-600">
              Schedule a tailored architecture discussion covering your industry roadmap.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-[#0F62FE] hover:bg-[#0353E9] text-white text-sm font-semibold px-7 py-3.5 transition-colors whitespace-nowrap"
          >
            Contact Us
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
};
