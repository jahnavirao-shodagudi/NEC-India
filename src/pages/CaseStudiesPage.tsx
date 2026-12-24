import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, MapPin } from 'lucide-react';
import { CASE_STUDIES, GENERATED_IMAGES } from '../data/siteData';
import { PageHero } from '../components/PageHero';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SafeImage } from '../components/Artwork';

const EASE = [0.16, 1, 0.3, 1] as const;

export const CaseStudiesPage: React.FC = () => {
  const industries = useMemo(
    () => ['All', ...Array.from(new Set(CASE_STUDIES.map((c) => c.industry)))],
    []
  );
  const [selectedIndustry, setSelectedIndustry] = useState<string>('All');

  const filteredStudies = useMemo(() => {
    if (selectedIndustry === 'All') return CASE_STUDIES;
    return CASE_STUDIES.filter((c) => c.industry === selectedIndustry);
  }, [selectedIndustry]);

  return (
    <div className="pt-[64px] lg:pt-[72px] bg-white text-slate-900">
      <PageHero
        eyebrow="Resources · Case Studies"
        title="Enterprise Outcomes Across Critical Industries"
        subtitle="Explore illustrative deployment outcomes across Smart Manufacturing, Aviation Digital ID, and Intelligent Urban Transit."
        image={GENERATED_IMAGES.solSmartManufacturing}
        imageAlt="Automated industrial assembly facility representing quantified customer outcomes"
        compact
      />

      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          { label: 'Resources', to: '/resources' },
          { label: 'Case Studies' },
        ]}
      />

      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 border-b border-[#E5E9F0] mb-12">
            {industries.map((industry) => {
              const active = selectedIndustry === industry;
              return (
                <button
                  key={industry}
                  type="button"
                  onClick={() => setSelectedIndustry(industry)}
                  className={`relative pb-3.5 text-[14px] font-medium transition-colors whitespace-nowrap ${
                    active
                      ? 'text-[#0F1E8E] font-semibold'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {industry}
                  {active && (
                    <motion.span
                      layoutId="case-tab-underline"
                      className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#0F1E8E]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className="space-y-12">
            {filteredStudies.map((study, idx) => (
              <motion.article
                key={study.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: EASE }}
                className="grid grid-cols-1 lg:grid-cols-12 border border-[#E2E6EE] bg-white overflow-hidden"
              >
                <div className="lg:col-span-5 relative aspect-[16/10] lg:aspect-auto lg:min-h-[380px] overflow-hidden bg-slate-100">
                  <SafeImage
                    src={study.image}
                    alt={study.imageAlt}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="lg:col-span-7 p-8 sm:p-11 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-3 text-[12px] text-slate-500 mb-3">
                      <span className="font-semibold text-[#0F1E8E] uppercase tracking-[0.06em]">
                        {study.industry}
                      </span>
                      <span>·</span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5" />
                        {study.location}
                      </span>
                    </div>

                    <h2 className="font-display text-[clamp(1.45rem,2.3vw,1.95rem)] font-semibold text-slate-900 leading-snug mb-3">
                      {study.title}
                    </h2>

                    <p className="font-display text-[19px] font-semibold text-[#0F1E8E] mb-6">
                      Key Result: {study.outcome}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
                      <div>
                        <h3 className="text-[12px] font-semibold uppercase tracking-[0.08em] text-slate-500 mb-2">
                          Challenge
                        </h3>
                        <p className="text-[14px] text-slate-600 leading-[1.65]">
                          {study.challenge}
                        </p>
                      </div>
                      <div>
                        <h3 className="text-[12px] font-semibold uppercase tracking-[0.08em] text-slate-500 mb-2">
                          Approach
                        </h3>
                        <p className="text-[14px] text-slate-600 leading-[1.65]">
                          {study.approach}
                        </p>
                      </div>
                    </div>

                    <ul className="space-y-2 mb-7">
                      {study.results.map((result) => (
                        <li
                          key={result}
                          className="flex items-start gap-2.5 text-[14px] text-slate-800"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#0F1E8E] shrink-0 mt-0.5" />
                          <span>{result}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-5 border-t border-[#E5E9F0] flex flex-wrap items-center justify-between gap-4">
                    <Link
                      to={study.targetPath}
                      className="group inline-flex items-center gap-2 text-[14px] font-semibold text-[#0F1E8E] hover:text-[#0F62FE] transition-colors"
                    >
                      Explore Related Sector
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                    <Link
                      to={`/contact?subject=${encodeURIComponent(
                        `Case Study Briefing: ${study.industry}`
                      )}`}
                      className="text-[13px] font-medium text-slate-600 hover:text-slate-900 underline underline-offset-4"
                    >
                      Request Architecture Briefing
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          <p className="mt-12 text-[12px] text-slate-500">
            Demonstration notice: Metrics and case summaries shown above are
            illustrative frontend showcase content.
          </p>
        </div>
      </section>
    </div>
  );
};
