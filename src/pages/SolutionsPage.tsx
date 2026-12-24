import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { GENERATED_IMAGES, SOLUTION_UNITS } from '../data/siteData';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { PageHero } from '../components/PageHero';
import { ExploreCard } from '../components/ExploreCard';

export const SolutionsPage: React.FC = () => {
  return (
    <div className="bg-white pt-[64px] lg:pt-[72px]">
      <PageHero
        eyebrow="Solutions & Services"
        title="Solutions & Services"
        subtitle="Nine specialized engineering, cloud, AI, telecom, privacy, and excellence center units built to modernize enterprise and public sector systems."
        image={GENERATED_IMAGES.heroDataCenter}
        imageAlt="Next-generation enterprise data center supporting NEC India solutions and services"
        compact
      />

      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          { label: 'Solutions & Services' },
        ]}
      />

      <section className="py-16 lg:py-24 bg-[#F4F6F9] border-b border-[#DCE2EC]">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
          <div className="max-w-3xl mb-12">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0B1F4D] mb-4">
              End-to-End Enterprise & Innovation Portfolio
            </h2>
            <p className="text-[15px] text-slate-600 leading-[1.7]">
              Select any capability below to explore its dedicated overview, engineering scope, and expected operational outcomes. Our specialized Excellence Center Unit anchors applied product innovation across biometrics, retail, mobile networks, and global delivery.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SOLUTION_UNITS.map((unit) => (
              <ExploreCard
                key={unit.id}
                to={unit.path}
                index={unit.index}
                eyebrow={unit.category}
                title={unit.title}
                description={unit.summary}
                image={unit.image}
                imageAlt={unit.imageAlt}
                imagePosition={unit.imagePosition}
                ctaLabel="Explore"
              />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl font-semibold text-[#0B1F4D] mb-2">
              Looking for sector-specific transformation?
            </h2>
            <p className="text-sm text-slate-600">
              Discover how these capabilities come together across Aviation, Smart Manufacturing, Intelligent Transport, Logistics, and Public Solutions.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/industries"
              className="inline-flex items-center gap-2 bg-[#0B1F4D] hover:bg-[#003594] text-white text-sm font-semibold px-6 py-3.5 transition-colors whitespace-nowrap"
            >
              Explore Industries
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 border border-[#DCE2EC] hover:border-[#0B1F4D] text-[#0B1F4D] text-sm font-medium px-6 py-3.5 transition-colors whitespace-nowrap"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
