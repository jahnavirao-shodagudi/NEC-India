import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { INDUSTRY_SECTORS } from '../data/siteData';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { PageHero } from '../components/PageHero';
import { NotFoundPage } from './NotFoundPage';

export const IndustryDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const sector = INDUSTRY_SECTORS.find(
    (s) => s.path === `/industries/${slug}` || s.slug === slug
  );

  if (!sector) return <NotFoundPage />;

  const others = INDUSTRY_SECTORS.filter((s) => s.id !== sector.id).slice(0, 3);

  return (
    <div className="bg-white pt-[64px] lg:pt-[72px]">
      <PageHero
        eyebrow="Industries"
        title={sector.title}
        subtitle={sector.subtitle}
        image={sector.image}
        imageAlt={sector.imageAlt}
        imagePosition={sector.imagePosition}
        actions={
          <Link
            to={`/contact?subject=${encodeURIComponent(`Industry Inquiry: ${sector.title}`)}`}
            className="inline-flex items-center gap-2 bg-[#0F62FE] hover:bg-[#0353E9] text-white text-sm font-semibold px-6 py-3.5 transition-colors"
          >
            Contact Sector Team
            <ArrowRight className="w-4 h-4" />
          </Link>
        }
      />

      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          { label: 'Industries', to: '/industries' },
          { label: sector.title },
        ]}
      />

      <section className="py-16 lg:py-24 border-b border-[#DCE2EC]">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-5">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0B1F4D]">
              Transforming {sector.title}
            </h2>
            {sector.overview.map((p, idx) => (
              <p key={idx} className="text-[16px] text-slate-600 leading-[1.72]">
                {p}
              </p>
            ))}

            <div className="pt-6">
              <h3 className="font-display text-xl font-semibold text-[#0B1F4D] mb-4">
                Key Focus Areas
              </h3>
              <ul className="space-y-3">
                {sector.focusAreas.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-[15px] text-slate-700">
                    <Check className="w-4 h-4 text-[#0F62FE] shrink-0 mt-1" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-[#F4F6F9] border border-[#DCE2EC] p-7 sm:p-8 space-y-6">
              <h3 className="font-display text-xl font-semibold text-[#0B1F4D]">
                Operational Outcomes
              </h3>
              <ul className="space-y-3">
                {sector.outcomes.map((o) => (
                  <li key={o} className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed">
                    <Check className="w-4 h-4 text-[#0F62FE] shrink-0 mt-0.5" />
                    <span>{o}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-5 border-t border-[#DCE2EC] space-y-3">
                <Link
                  to={`/contact?subject=${encodeURIComponent(`Industry Inquiry: ${sector.title}`)}`}
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#0B1F4D] hover:bg-[#003594] text-white text-sm font-semibold px-6 py-3.5 transition-colors"
                >
                  Talk to Our Experts
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/industries"
                  className="w-full inline-flex items-center justify-center gap-2 border border-[#DCE2EC] bg-white hover:border-[#0B1F4D] text-[#0B1F4D] text-sm font-medium px-6 py-3 transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                  All Industries
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#F4F6F9]">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
          <h2 className="font-display text-xl font-semibold text-[#0B1F4D] mb-6">
            Explore Other Industries
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {others.map((o) => (
              <Link
                key={o.id}
                to={o.path}
                className="group bg-white border border-[#DCE2EC] hover:border-[#0B1F4D]/45 p-6 transition-colors flex flex-col justify-between"
              >
                <div>
                  <h3 className="font-display text-lg font-semibold text-[#0B1F4D] group-hover:text-[#0F62FE] transition-colors mb-2">
                    {o.title}
                  </h3>
                  <p className="text-sm text-slate-600 line-clamp-2">{o.summary}</p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B1F4D] group-hover:text-[#0F62FE]">
                  Explore <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
