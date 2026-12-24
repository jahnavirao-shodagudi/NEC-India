import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ANNOUNCEMENTS, GENERATED_IMAGES } from '../data/siteData';
import { PageHero } from '../components/PageHero';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ModalContent } from '../components/Overlays';

interface PressReleasesPageProps {
  onOpenModal: (content: ModalContent) => void;
}

export const PressReleasesPage: React.FC<PressReleasesPageProps> = ({
  onOpenModal,
}) => {
  const pressReleases = useMemo(
    () => ANNOUNCEMENTS.filter((a) => a.category === 'Press Release'),
    []
  );
  const years = useMemo(
    () => ['All Years', ...Array.from(new Set(pressReleases.map((r) => r.year)))],
    [pressReleases]
  );
  const [selectedYear, setSelectedYear] = useState('All Years');
  const [includeAllTypes, setIncludeAllTypes] = useState(false);

  const visibleItems = useMemo(() => {
    const source = includeAllTypes ? ANNOUNCEMENTS : pressReleases;
    if (selectedYear === 'All Years') return source;
    return source.filter((item) => item.year === selectedYear);
  }, [includeAllTypes, pressReleases, selectedYear]);

  return (
    <div className="pt-[64px] lg:pt-[72px] bg-white text-slate-900">
      <PageHero
        eyebrow="Resources · Press Releases"
        title="Press Releases Archive"
        subtitle="Official demonstration media releases covering Smart Manufacturing, Biometrics, Mobile Networks, and Aviation Digital ID."
        image={GENERATED_IMAGES.aboutCampus}
        imageAlt="NEC India glass corporate campus architecture"
        compact
      />

      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          { label: 'Resources', to: '/resources' },
          { label: 'Press Releases' },
        ]}
      />

      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E5E9F0] pb-4 mb-8">
            <div className="flex flex-wrap items-center gap-5">
              {years.map((year) => (
                <button
                  key={year}
                  type="button"
                  onClick={() => setSelectedYear(year)}
                  className={`text-[14px] font-medium pb-1 border-b-2 transition-colors ${
                    selectedYear === year
                      ? 'text-[#0F1E8E] font-semibold border-[#0F1E8E]'
                      : 'text-slate-600 border-transparent hover:text-slate-900'
                  }`}
                >
                  {year}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setIncludeAllTypes((prev) => !prev)}
              className="text-[13px] font-medium text-[#0F1E8E] hover:text-[#0F62FE] underline underline-offset-4 self-start sm:self-auto"
            >
              {includeAllTypes
                ? 'Show Press Releases Only'
                : 'Include Announcements & Events'}
            </button>
          </div>

          <div className="divide-y divide-[#E5E9F0] border-t-2 border-[#0F1E8E]">
            {visibleItems.map((release) => {
              const inner = (
                <>
                  <div className="md:col-span-3 flex flex-col gap-1">
                    <time className="font-mono text-[13px] text-slate-500 tabular-nums">
                      {release.date}
                    </time>
                    <span className="text-[12px] font-semibold text-[#0F1E8E] uppercase tracking-[0.06em]">
                      {release.category}
                    </span>
                  </div>
                  <div className="md:col-span-8">
                    <h2 className="font-display text-[19px] font-semibold text-slate-900 group-hover:text-[#0F1E8E] leading-snug mb-2 transition-colors">
                      {release.title}
                    </h2>
                    <p className="text-[14px] text-slate-600 leading-relaxed">
                      {release.summary}
                    </p>
                  </div>
                  <div className="md:col-span-1 flex md:justify-end pt-1">
                    <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#0F1E8E] transition-transform group-hover:translate-x-1" />
                  </div>
                </>
              );

              if (release.path) {
                return (
                  <Link
                    key={release.id}
                    to={release.path}
                    className="group w-full text-left py-7 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-start hover:bg-[#F8FAFC] px-4 -mx-4 transition-colors"
                  >
                    {inner}
                  </Link>
                );
              }

              return (
                <button
                  key={release.id}
                  type="button"
                  onClick={() =>
                    onOpenModal({ kind: 'announcement', data: release })
                  }
                  className="group w-full text-left py-7 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-start hover:bg-[#F8FAFC] px-4 -mx-4 transition-colors"
                >
                  {inner}
                </button>
              );
            })}
          </div>

          <div className="mt-14 pt-8 border-t border-[#E5E9F0] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-[12px] text-slate-500 max-w-[60ch]">
              Demonstration notice: Press releases listed here are illustrative
              content for this frontend showcase and not official corporate
              filings.
            </p>
            <Link
              to="/contact?subject=Media%20Inquiry"
              className="group inline-flex items-center gap-2 text-[14px] font-semibold text-[#0F1E8E] hover:text-[#0F62FE] shrink-0"
            >
              Media Contact
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
