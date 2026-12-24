import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, BookOpen, FileText, Newspaper, Trophy } from 'lucide-react';
import {
  GENERATED_IMAGES,
  RESOURCES_LIBRARY,
  ResourceItem,
} from '../data/siteData';
import { PageHero } from '../components/PageHero';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SafeImage } from '../components/Artwork';
import { ModalContent } from '../components/Overlays';

interface ResourcesPageProps {
  onOpenModal: (content: ModalContent) => void;
}

const EASE = [0.16, 1, 0.3, 1] as const;

type ResourceFilter = 'All' | ResourceItem['type'];
const RESOURCE_TYPES: ResourceFilter[] = [
  'All',
  'Whitepaper',
  'Solution Brief',
  'Brochure',
  'Case Guide',
];

const HUB_LINKS = [
  {
    title: 'Blog',
    description:
      'Editorial perspectives featuring NEC Mi-Eye AI video analytics and urban innovation.',
    to: '/blog',
    icon: BookOpen,
  },
  {
    title: 'Case Studies',
    description:
      'Quantified demonstration outcomes across Smart Manufacturing, Aviation, and Transit.',
    to: '/case-studies',
    icon: Trophy,
  },
  {
    title: 'Information',
    description:
      'Latest company announcements, events, and technical updates from India hubs.',
    to: '/information',
    icon: Newspaper,
  },
  {
    title: 'Press Releases',
    description:
      'Full archive of demonstration press releases filterable by year and topic.',
    to: '/press-releases',
    icon: FileText,
  },
];

export const ResourcesPage: React.FC<ResourcesPageProps> = ({
  onOpenModal,
}) => {
  const [selectedType, setSelectedType] = useState<ResourceFilter>('All');

  const filteredResources = useMemo(() => {
    if (selectedType === 'All') return RESOURCES_LIBRARY;
    return RESOURCES_LIBRARY.filter((r) => r.type === selectedType);
  }, [selectedType]);

  return (
    <div className="pt-[64px] lg:pt-[72px] bg-white text-slate-900">
      <PageHero
        eyebrow="Resources"
        title="Knowledge Hub, Technical Briefs & Publications"
        subtitle="Explore whitepapers, solution briefs, executive brochures, featured blog articles, case studies, and company press releases."
        image={GENERATED_IMAGES.solDigitalBusiness}
        imageAlt="Technology consultants reviewing enterprise architecture documentation"
      />

      <Breadcrumbs
        items={[{ label: 'Home', to: '/' }, { label: 'Resources' }]}
      />

      {/* Quick Links Hub */}
      <section className="py-16 sm:py-20 bg-[#F6F7F9] border-b border-[#E5E9F0]">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
          <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#0F1E8E] mb-6">
            Explore Resource Channels
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {HUB_LINKS.map((hub) => {
              const Icon = hub.icon;
              return (
                <Link
                  key={hub.to}
                  to={hub.to}
                  className="group bg-white border border-[#E2E6EE] hover:border-[#0F1E8E]/45 p-7 flex flex-col transition-colors"
                >
                  <Icon
                    className="w-5 h-5 text-[#0F1E8E] mb-5"
                    strokeWidth={1.7}
                  />
                  <h2 className="font-display text-[19px] font-semibold text-slate-900 group-hover:text-[#0F1E8E] mb-2 transition-colors">
                    {hub.title}
                  </h2>
                  <p className="text-[14px] text-slate-600 leading-relaxed mb-5 flex-1">
                    {hub.description}
                  </p>
                  <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#0F1E8E]">
                    Open
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Library Grid */}
      <section className="py-20 sm:py-24 bg-white">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#0F1E8E] mb-2">
                Demonstration Library
              </p>
              <h2 className="font-display text-[clamp(1.75rem,2.6vw,2.25rem)] font-semibold text-slate-900">
                Brochures, Briefs & Whitepapers
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-5 border-b border-[#E5E9F0] md:border-b-0">
              {RESOURCE_TYPES.map((type) => {
                const active = selectedType === type;
                return (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setSelectedType(type)}
                    className={`relative pb-2 text-[14px] font-medium transition-colors whitespace-nowrap ${
                      active
                        ? 'text-[#0F1E8E] font-semibold border-b-2 border-[#0F1E8E]'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {type}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredResources.map((item, idx) => (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: idx * 0.05, ease: EASE }}
                className="group border border-[#E2E6EE] bg-white flex flex-col"
              >
                <div className="aspect-[16/10] overflow-hidden bg-slate-100">
                  <SafeImage
                    src={item.image}
                    alt={item.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#0F1E8E] mb-2">
                    {item.type} · {item.topic}
                  </p>
                  <h3 className="font-display text-[19px] font-semibold text-slate-900 leading-snug mb-2.5">
                    {item.title}
                  </h3>
                  <p className="text-[14px] text-slate-600 leading-relaxed mb-5 flex-1">
                    {item.summary}
                  </p>
                  <div className="pt-4 border-t border-[#E5E9F0] flex items-center justify-between gap-4 mt-auto">
                    <span className="text-[12px] text-slate-500 truncate">
                      {item.meta}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        onOpenModal({
                          kind: 'resource',
                          data: {
                            title: item.title,
                            meta: item.meta,
                            summary: item.summary,
                          },
                        })
                      }
                      className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#0F1E8E] hover:text-[#0F62FE] whitespace-nowrap shrink-0"
                    >
                      View Brief
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
