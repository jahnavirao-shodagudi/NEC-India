import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Clock, Search, X } from 'lucide-react';
import {
  BlogCategory,
  GENERATED_IMAGES,
  NEWS_ARTICLES,
} from '../data/siteData';
import { PageHero } from '../components/PageHero';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SafeImage } from '../components/Artwork';

const EASE = [0.16, 1, 0.3, 1] as const;

type BlogFilter = 'All' | BlogCategory;
const CATEGORIES: BlogFilter[] = [
  'All',
  'Artificial Intelligence',
  'Digital Transformation',
  'Smart Cities',
  'Manufacturing',
  'Biometrics',
  'Technology Innovation',
];

const INITIAL_VISIBLE = 6;

export const BlogPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<BlogFilter>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE);

  const featuredStories = useMemo(
    () => NEWS_ARTICLES.filter((a) => a.featured).slice(0, 3),
    []
  );

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return NEWS_ARTICLES.filter((article) => {
      const matchesCat =
        selectedCategory === 'All' || article.category === selectedCategory;
      const matchesSearch =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q) ||
        article.author.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const visibleArticles = filteredArticles.slice(0, visibleCount);
  const hasMore = visibleArticles.length < filteredArticles.length;

  const handleCategoryChange = (cat: BlogFilter) => {
    setSelectedCategory(cat);
    setVisibleCount(INITIAL_VISIBLE);
  };

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setVisibleCount(INITIAL_VISIBLE);
  };

  const [leadStory, ...secondaryFeatured] = featuredStories;

  return (
    <div className="pt-[64px] lg:pt-[72px] bg-white text-slate-900">
      <PageHero
        eyebrow="INSIGHTS & PERSPECTIVES"
        title="Blog"
        subtitle="Editorial perspectives exploring Artificial Intelligence, Digital Transformation, Smart Cities, Smart Manufacturing, Biometrics, and enterprise technology innovation."
        image={GENERATED_IMAGES.heroEnterpriseSkyline}
        imageAlt="Modern urban skyline illuminated at blue hour representing technology innovation"
        compact
      />

      <Breadcrumbs
        items={[{ label: 'Home', to: '/' }, { label: 'Blog' }]}
      />

      {/* Featured Stories */}
      {leadStory && (
        <section className="py-16 sm:py-20 bg-[#F5F7FA] border-b border-[#E2E6EE]">
          <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#0F1E8E] mb-2">
                  Editorial Picks
                </p>
                <h2 className="font-display text-[clamp(1.75rem,2.6vw,2.35rem)] font-bold text-slate-900">
                  Featured Stories
                </h2>
              </div>
              <p className="text-[12px] text-slate-500">
                Sample editorial articles created for demonstration purposes.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7">
              {/* Lead Featured */}
              <motion.article
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: EASE }}
                className="group lg:col-span-7 bg-white border border-[#E2E6EE] flex flex-col overflow-hidden"
              >
                <Link
                  to={`/blog/${leadStory.slug}`}
                  className="block aspect-[16/10] overflow-hidden bg-slate-100"
                >
                  <SafeImage
                    src={leadStory.image}
                    alt={leadStory.imageAlt}
                    priority
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </Link>
                <div className="p-7 sm:p-9 flex flex-col flex-1">
                  <div className="flex flex-wrap items-center gap-2.5 text-[12px] text-slate-500 mb-3">
                    <span className="font-semibold uppercase tracking-[0.06em] text-[#0F1E8E]">
                      {leadStory.category}
                    </span>
                    <span>·</span>
                    <time className="font-mono tabular-nums">
                      {leadStory.date}
                    </time>
                    <span>·</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {leadStory.readTime}
                    </span>
                  </div>
                  <h3 className="font-display text-[clamp(1.45rem,2.3vw,1.95rem)] font-bold text-slate-900 group-hover:text-[#0F1E8E] leading-[1.2] mb-3 transition-colors">
                    <Link to={`/blog/${leadStory.slug}`}>{leadStory.title}</Link>
                  </h3>
                  <p className="text-[15px] text-slate-600 leading-[1.68] mb-6 flex-1">
                    {leadStory.excerpt}
                  </p>
                  <Link
                    to={`/blog/${leadStory.slug}`}
                    className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#0F1E8E] hover:text-[#0F62FE] mt-auto transition-colors"
                  >
                    Read More
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </motion.article>

              {/* Secondary Featured */}
              <div className="lg:col-span-5 grid grid-cols-1 gap-7">
                {secondaryFeatured.map((story, idx) => (
                  <motion.article
                    key={story.id}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.45,
                      delay: (idx + 1) * 0.08,
                      ease: EASE,
                    }}
                    className="group bg-white border border-[#E2E6EE] flex flex-col overflow-hidden"
                  >
                    <Link
                      to={`/blog/${story.slug}`}
                      className="block aspect-[16/8] overflow-hidden bg-slate-100"
                    >
                      <SafeImage
                        src={story.image}
                        alt={story.imageAlt}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </Link>
                    <div className="p-6 flex flex-col flex-1">
                      <div className="flex items-center gap-2 text-[12px] text-slate-500 mb-2">
                        <span className="font-semibold uppercase tracking-[0.06em] text-[#0F1E8E]">
                          {story.category}
                        </span>
                        <span>·</span>
                        <time className="font-mono tabular-nums">
                          {story.date}
                        </time>
                      </div>
                      <h3 className="font-display text-[19px] font-bold text-slate-900 group-hover:text-[#0F1E8E] leading-snug mb-2 transition-colors">
                        <Link to={`/blog/${story.slug}`}>{story.title}</Link>
                      </h3>
                      <p className="text-[14px] text-slate-600 leading-relaxed line-clamp-2 mb-4 flex-1">
                        {story.excerpt}
                      </p>
                      <Link
                        to={`/blog/${story.slug}`}
                        className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#0F1E8E] hover:text-[#0F62FE] mt-auto transition-colors"
                      >
                        Read More
                        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </motion.article>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Latest Articles: Search + Category Filters + Grid + Load More */}
      <section className="py-18 sm:py-24 bg-white">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#0F1E8E] mb-2">
                All Publications
              </p>
              <h2 className="font-display text-[clamp(1.75rem,2.6vw,2.35rem)] font-bold text-slate-900">
                Latest Articles
              </h2>
            </div>

            {/* Search Input */}
            <div className="relative w-full lg:w-[360px]">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => handleSearchChange(e.target.value)}
                placeholder="Search articles, topics, or authors..."
                aria-label="Search blog articles"
                className="w-full h-11 pl-10 pr-9 border border-[#DCE2EC] focus:border-[#0F1E8E] focus:outline-none text-[14px] text-slate-900 placeholder:text-slate-400 bg-white transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => handleSearchChange('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 border-b border-[#E2E6EE] mb-12">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => handleCategoryChange(category)}
                  className={`relative pb-3.5 text-[14px] font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'text-[#0F1E8E] font-semibold'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {category}
                  {active && (
                    <motion.span
                      layoutId="blog-category-underline"
                      className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#0F1E8E]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {filteredArticles.length === 0 ? (
            <div className="py-16 text-center border border-[#E2E6EE] bg-[#F5F7FA]">
              <p className="text-[16px] font-semibold text-slate-900 mb-2">
                No articles match your current filter.
              </p>
              <p className="text-[14px] text-slate-600 mb-5">
                Try clearing your search query or selecting All categories.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All');
                  setSearchQuery('');
                  setVisibleCount(INITIAL_VISIBLE);
                }}
                className="bg-[#0F1E8E] hover:bg-[#0B1564] text-white text-[14px] font-semibold px-6 py-2.5 transition-colors cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {visibleArticles.map((article, idx) => (
                  <motion.article
                    key={article.id}
                    layout
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.35,
                      delay: (idx % 3) * 0.05,
                      ease: EASE,
                    }}
                    className="group border border-[#E2E6EE] bg-white flex flex-col overflow-hidden"
                  >
                    <Link
                      to={`/blog/${article.slug}`}
                      className="block aspect-[16/10] overflow-hidden bg-slate-100"
                    >
                      <SafeImage
                        src={article.image}
                        alt={article.imageAlt}
                        className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 ${
                          article.imagePosition || 'object-center'
                        }`}
                      />
                    </Link>
                    <div className="p-6 flex flex-col flex-1">
                      <div className="flex flex-wrap items-center gap-2 text-[12px] text-slate-500 mb-3">
                        <span className="font-semibold uppercase tracking-[0.06em] text-[#0F1E8E]">
                          {article.category}
                        </span>
                        <span>·</span>
                        <time className="font-mono tabular-nums">
                          {article.date}
                        </time>
                      </div>
                      <h3 className="font-display text-[19px] font-bold text-slate-900 group-hover:text-[#0F1E8E] leading-snug mb-3 transition-colors">
                        <Link to={`/blog/${article.slug}`}>
                          {article.title}
                        </Link>
                      </h3>
                      <p className="text-[14px] text-slate-600 leading-[1.65] mb-6 flex-1">
                        {article.excerpt}
                      </p>
                      <Link
                        to={`/blog/${article.slug}`}
                        className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#0F1E8E] hover:text-[#0F62FE] pt-4 border-t border-[#E2E6EE] mt-auto transition-colors"
                      >
                        Read More
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </motion.article>
                ))}
              </div>

              {hasMore && (
                <div className="mt-12 text-center">
                  <button
                    type="button"
                    onClick={() =>
                      setVisibleCount((prev) => prev + INITIAL_VISIBLE)
                    }
                    className="inline-flex items-center gap-2 border border-[#0F1E8E] text-[#0F1E8E] hover:bg-[#0F1E8E] hover:text-white text-[14px] font-semibold px-8 py-3.5 transition-colors cursor-pointer"
                  >
                    Load More Articles
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </>
          )}

          <p className="mt-12 text-[12px] text-slate-500">
            Notice: All blog entries displayed above are sample technology
            articles provided for demonstration purposes and do not represent
            official corporate claims.
          </p>
        </div>
      </section>
    </div>
  );
};
