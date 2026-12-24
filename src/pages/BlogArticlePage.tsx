import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, CheckCircle2, Clock, User } from 'lucide-react';
import { NEWS_ARTICLES } from '../data/siteData';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SafeImage } from '../components/Artwork';

const EASE = [0.16, 1, 0.3, 1] as const;

export const BlogArticlePage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const article = NEWS_ARTICLES.find((a) => a.slug === slug);

  if (!article) {
    return (
      <div className="pt-[64px] lg:pt-[72px] bg-white min-h-[70vh] flex items-center">
        <div className="max-w-[780px] mx-auto px-5 sm:px-8 py-24">
          <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#0F1E8E] mb-3">
            Article Not Found
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            We couldn’t find that article.
          </h1>
          <p className="text-[15px] text-slate-600 mb-8">
            The requested blog article may have moved or is no longer available.
          </p>
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 bg-[#0F1E8E] hover:bg-[#0B1564] text-white text-[14px] font-semibold px-6 py-3 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Return to Blog
          </Link>
        </div>
      </div>
    );
  }

  const relatedArticles = NEWS_ARTICLES.filter((a) => a.id !== article.id)
    .sort((a, b) =>
      a.category === article.category
        ? -1
        : b.category === article.category
        ? 1
        : 0
    )
    .slice(0, 3);

  return (
    <div className="pt-[64px] lg:pt-[72px] bg-white text-slate-900">
      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          { label: 'Blog', to: '/blog' },
          { label: article.title },
        ]}
      />

      <article className="py-12 sm:py-16">
        <div className="max-w-[920px] mx-auto px-5 sm:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE }}
          >
            <div className="flex flex-wrap items-center gap-3 text-[12px] text-slate-500 mb-5">
              <span className="font-semibold uppercase tracking-[0.12em] text-[#0F1E8E]">
                {article.category}
              </span>
              <span>·</span>
              <time className="font-mono tabular-nums">{article.date}</time>
              <span>·</span>
              <span className="inline-flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {article.readTime}
              </span>
              <span>·</span>
              <span className="inline-flex items-center gap-1">
                <User className="w-3.5 h-3.5" />
                {article.author}
              </span>
            </div>

            <h1 className="font-display text-[clamp(2rem,3.8vw,3.1rem)] font-bold leading-[1.12] tracking-[-0.025em] text-slate-900 mb-6">
              {article.title}
            </h1>

            <p className="text-[18px] text-slate-600 leading-[1.65] mb-10">
              {article.excerpt}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: EASE }}
            className="aspect-[16/9] overflow-hidden bg-slate-100 mb-12"
          >
            <SafeImage
              src={article.image}
              alt={article.imageAlt}
              priority
              className="w-full h-full object-cover"
            />
          </motion.div>

          <div className="space-y-6 text-[16px] text-slate-700 leading-[1.82]">
            {article.content.map((paragraph, idx) => (
              <p
                key={idx}
                className={
                  idx === 0
                    ? 'text-[13px] italic text-slate-600 bg-[#F5F7FA] border border-[#E2E6EE] px-5 py-3.5 leading-relaxed'
                    : ''
                }
              >
                {paragraph}
              </p>
            ))}
          </div>

          {/* Key Takeaways */}
          <div className="mt-12 p-7 sm:p-9 bg-[#F5F7FA] border-t-2 border-[#0F1E8E]">
            <h2 className="font-display text-[20px] font-bold text-slate-900 mb-5">
              Key Takeaways
            </h2>
            <ul className="space-y-3.5">
              {article.keyTakeaways.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 text-[15px] text-slate-800 leading-relaxed"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#0F1E8E] shrink-0 mt-0.5" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-12 pt-8 border-t border-[#E2E6EE] flex flex-wrap items-center justify-between gap-4">
            <Link
              to="/blog"
              className="group inline-flex items-center gap-2 text-[14px] font-semibold text-[#0F1E8E] hover:text-[#0F62FE] transition-colors"
            >
              <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
              Back to All Articles
            </Link>
            <Link
              to="/contact?subject=Editorial%20or%20Topic%20Inquiry"
              className="inline-flex items-center gap-2 bg-[#0F1E8E] hover:bg-[#0B1564] text-white text-[14px] font-semibold px-6 py-3 transition-colors"
            >
              Contact Our Team
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </article>

      {/* Related Articles */}
      <section className="py-16 sm:py-20 bg-[#F5F7FA] border-t border-[#E2E6EE]">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
          <h2 className="font-display text-[clamp(1.5rem,2.4vw,2rem)] font-bold text-slate-900 mb-8">
            Related Articles
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {relatedArticles.map((item) => (
              <article
                key={item.id}
                className="group bg-white border border-[#E2E6EE] flex flex-col overflow-hidden"
              >
                <Link
                  to={`/blog/${item.slug}`}
                  className="block aspect-[16/10] overflow-hidden bg-slate-100"
                >
                  <SafeImage
                    src={item.image}
                    alt={item.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </Link>
                <div className="p-6 flex flex-col flex-1">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#0F1E8E] mb-2">
                    {item.category} · {item.date}
                  </p>
                  <h3 className="font-display text-[18px] font-bold text-slate-900 group-hover:text-[#0F1E8E] leading-snug mb-3 transition-colors">
                    <Link to={`/blog/${item.slug}`}>{item.title}</Link>
                  </h3>
                  <Link
                    to={`/blog/${item.slug}`}
                    className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#0F1E8E] mt-auto pt-3"
                  >
                    Read More
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
