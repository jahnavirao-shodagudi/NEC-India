import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import {
  GENERATED_IMAGES,
  PRODUCTS_CATALOG,
  ProductCatalogItem,
} from '../data/siteData';
import { PageHero } from '../components/PageHero';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SafeImage } from '../components/Artwork';

const EASE = [0.16, 1, 0.3, 1] as const;

type CategoryFilter = 'All' | ProductCatalogItem['category'];

const CATEGORIES: CategoryFilter[] = [
  'All',
  'AI & Analytics',
  'Biometrics & ID',
  'Retail Systems',
  'Network & Cloud',
  'Security & Privacy',
];

export const ProductsPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('All');

  const filteredProducts = useMemo(() => {
    if (selectedCategory === 'All') return PRODUCTS_CATALOG;
    return PRODUCTS_CATALOG.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <div className="pt-[64px] lg:pt-[72px] bg-white text-slate-900">
      <PageHero
        eyebrow="Products"
        title="Enterprise Platforms & Proven Technology Systems"
        subtitle="Purpose-built software and hardware foundations supporting urban safety, aviation Digital ID, smart manufacturing, global retail, mobile transport, and data privacy."
        image={GENERATED_IMAGES.solCloudFiber}
        imageAlt="High-density optical transport and enterprise computing systems"
      />

      <Breadcrumbs
        items={[{ label: 'Home', to: '/' }, { label: 'Products' }]}
      />

      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
          {/* Category Filter Tabs */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 border-b border-[#E5E9F0] mb-12">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`relative pb-3.5 text-[14px] font-medium transition-colors whitespace-nowrap ${
                    active
                      ? 'text-[#0F1E8E] font-semibold'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {category}
                  {active && (
                    <motion.span
                      layoutId="product-tab-underline"
                      className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#0F1E8E]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product, idx) => (
              <motion.article
                key={product.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.05, ease: EASE }}
                className="group border border-[#E2E6EE] bg-white flex flex-col"
              >
                <div className="aspect-[16/10] overflow-hidden bg-slate-100">
                  <SafeImage
                    src={product.image}
                    alt={product.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-7 flex flex-col flex-1">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#0F1E8E] mb-2">
                    {product.category}
                  </p>
                  <h2 className="font-display text-[21px] font-semibold text-slate-900 leading-snug mb-3">
                    {product.name}
                  </h2>
                  <p className="text-[14px] text-slate-600 leading-[1.65] mb-5">
                    {product.summary}
                  </p>
                  <ul className="space-y-2 mb-7 flex-1">
                    {product.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2.5 text-[13px] text-slate-700"
                      >
                        <Check className="w-4 h-4 text-[#0F1E8E] shrink-0 mt-0.5" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    to={product.relatedPath}
                    className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#0F1E8E] hover:text-[#0F62FE] pt-4 border-t border-[#E5E9F0] mt-auto transition-colors"
                  >
                    Learn More
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#F6F7F9] border-t border-[#E5E9F0]">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h2 className="font-display text-2xl font-semibold text-slate-900 mb-2">
              Need Architectural Specifications?
            </h2>
            <p className="text-[15px] text-slate-600 max-w-[54ch]">
              Speak with our solutions architects for deployment sizing,
              integration documentation, and live demonstration walkthroughs.
            </p>
          </div>
          <Link
            to="/contact?subject=Product%20Specification%20Request"
            className="inline-flex items-center gap-2 bg-[#0F1E8E] hover:bg-[#0B1564] text-white text-[14px] font-semibold px-7 py-3.5 transition-colors shrink-0"
          >
            Request Briefing
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
};
