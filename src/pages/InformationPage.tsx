import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import {
  ANNOUNCEMENTS,
  AnnouncementItem,
  GENERATED_IMAGES,
} from '../data/siteData';
import { PageHero } from '../components/PageHero';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ModalContent } from '../components/Overlays';

interface InformationPageProps {
  onOpenModal: (content: ModalContent) => void;
}

type InfoFilter = 'All' | AnnouncementItem['category'];
const FILTERS: InfoFilter[] = ['All', 'Announcement', 'Press Release', 'Event'];

export const InformationPage: React.FC<InformationPageProps> = ({
  onOpenModal,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<InfoFilter>('All');

  const items = useMemo(() => {
    if (selectedCategory === 'All') return ANNOUNCEMENTS;
    return ANNOUNCEMENTS.filter((a) => a.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <div className="pt-[64px] lg:pt-[72px] bg-white text-slate-900">
      <PageHero
        eyebrow="Resources · Information"
        title="Latest Information & Corporate Updates"
        subtitle="Stay informed with recent demonstration announcements, executive events, engineering milestones, and press notices."
        image={GENERATED_IMAGES.heroGlobalNetwork}
        imageAlt="Modern corporate glass headquarters symbolizing enterprise communication"
        compact
        actions={
          <Link
            to="/press-releases"
            className="inline-flex items-center gap-2 bg-white text-[#0B1F4D] hover:bg-blue-50 text-[14px] font-semibold px-6 py-3 transition-colors"
          >
            All Press Releases
            <ArrowRight className="w-4 h-4" />
          </Link>
        }
      />

      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          { label: 'Resources', to: '/resources' },
          { label: 'Information' },
        ]}
      />

      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-[#E5E9F0] pb-4 mb-8">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              {FILTERS.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`text-[14px] font-medium transition-colors pb-1 border-b-2 ${
                      active
                        ? 'text-[#0F1E8E] font-semibold border-[#0F1E8E]'
                        : 'text-slate-600 border-transparent hover:text-slate-900'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <Link
              to="/press-releases"
              className="group inline-flex items-center gap-2 text-[14px] font-semibold text-[#0F1E8E] hover:text-[#0F62FE]"
            >
              Browse Press Releases Archive
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="divide-y divide-[#E5E9F0] border-t-2 border-[#0F1E8E]">
            {items.map((item) => {
              const inner = (
                <>
                  <div className="md:col-span-3 flex flex-col gap-1">
                    <time className="font-mono text-[13px] text-slate-500 tabular-nums">
                      {item.date}
                    </time>
                    <span className="text-[12px] font-semibold text-[#0F1E8E] uppercase tracking-[0.06em]">
                      {item.category}
                    </span>
                  </div>
                  <div className="md:col-span-8">
                    <h2 className="font-display text-[19px] font-semibold text-slate-900 group-hover:text-[#0F1E8E] leading-snug mb-2 transition-colors">
                      {item.title}
                    </h2>
                    <p className="text-[14px] text-slate-600 leading-relaxed">
                      {item.summary}
                    </p>
                  </div>
                  <div className="md:col-span-1 flex md:justify-end pt-1">
                    <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#0F1E8E] transition-transform group-hover:translate-x-1" />
                  </div>
                </>
              );

              if (item.path) {
                return (
                  <Link
                    key={item.id}
                    to={item.path}
                    className="group w-full text-left py-7 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-start hover:bg-[#F8FAFC] px-4 -mx-4 transition-colors"
                  >
                    {inner}
                  </Link>
                );
              }

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() =>
                    onOpenModal({ kind: 'announcement', data: item })
                  }
                  className="group w-full text-left py-7 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-start hover:bg-[#F8FAFC] px-4 -mx-4 transition-colors"
                >
                  {inner}
                </button>
              );
            })}
          </div>

          <p className="mt-12 text-[12px] text-slate-500">
            Demonstration notice: All announcements, events, and press releases
            are illustrative showcase records stored locally.
          </p>
        </div>
      </section>
    </div>
  );
};
