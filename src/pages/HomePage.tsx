import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import {
  ANNOUNCEMENTS,
  CASE_STUDIES,
  GENERATED_IMAGES,
  HERO_PANELS,
  NEWS_ARTICLES,
} from '../data/siteData';
import { SafeImage } from '../components/Artwork';
import { HomeOverviewSections } from '../components/HomeOverviewSections';
import { ModalContent } from '../components/Overlays';

interface HomePageProps {
  onOpenModal: (content: ModalContent) => void;
}

const EASE = [0.16, 1, 0.3, 1] as const;

const SLIDE_VARIANTS = {
  enter: (direction: number) => ({
    x: direction > 0 ? '6%' : '-6%',
    opacity: 0,
  }),
  center: {
    x: '0%',
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction > 0 ? '-6%' : '6%',
    opacity: 0,
  }),
};

export const HomePage: React.FC<HomePageProps> = ({ onOpenModal }) => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);
  const ecuBannerRef = useRef<HTMLElement>(null);

  const slideCount = HERO_PANELS.length;
  const currentSlide = HERO_PANELS[activeSlide];

  const goToSlide = useCallback(
    (index: number) => {
      if (index === activeSlide) return;
      setDirection(index > activeSlide ? 1 : -1);
      setActiveSlide(index);
    },
    [activeSlide]
  );

  const handleNext = useCallback(() => {
    setDirection(1);
    setActiveSlide((prev) => (prev + 1) % slideCount);
  }, [slideCount]);

  const handlePrev = useCallback(() => {
    setDirection(-1);
    setActiveSlide((prev) => (prev - 1 + slideCount) % slideCount);
  }, [slideCount]);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setDirection(1);
      setActiveSlide((prev) => (prev + 1) % slideCount);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [isPaused, activeSlide, slideCount]);

  const { scrollYProgress: ecuProgress } = useScroll({
    target: ecuBannerRef,
    offset: ['start end', 'end start'],
  });
  const ecuImageY = useTransform(ecuProgress, [0, 1], ['-8%', '8%']);

  const featuredBlog =
    NEWS_ARTICLES.find((a) => a.featured) || NEWS_ARTICLES[0];
  const featuredCaseStudy = CASE_STUDIES[0];

  return (
    <div className="pt-[64px] lg:pt-[72px] bg-white text-slate-900 overflow-x-clip">
      {/* 1. HERO: Full-Width Single-Image Promotional Carousel */}
      <section
        aria-label="Featured highlights carousel"
        aria-roledescription="carousel"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocus={() => setIsPaused(true)}
        onBlur={() => setIsPaused(false)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') handleNext();
          if (e.key === 'ArrowLeft') handlePrev();
        }}
        className="relative w-full h-[500px] sm:h-[560px] lg:h-[calc(100svh-72px)] lg:min-h-[560px] lg:max-h-[780px] overflow-hidden bg-[#06132E] select-none"
      >
        {/* Full-bleed Background Image Carousel Layer (never intercepts clicks) */}
        <AnimatePresence initial={false} custom={direction} mode="sync">
          <motion.div
            key={`img-${currentSlide.id}`}
            custom={direction}
            variants={SLIDE_VARIANTS}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.65, ease: EASE }}
            className="absolute inset-0 w-full h-full pointer-events-none"
          >
            <motion.div
              initial={{ scale: 1.07 }}
              animate={{ scale: 1 }}
              transition={{ duration: 6.2, ease: 'easeOut' }}
              className="absolute inset-0"
            >
              <SafeImage
                src={currentSlide.image}
                alt={currentSlide.imageAlt}
                priority
                className={`w-full h-full object-cover ${
                  currentSlide.id === 'streamlining'
                    ? 'object-[60%_38%] brightness-100 saturate-100'
                    : 'brightness-[0.97] saturate-100'
                }`}
              />
            </motion.div>

            {/* Minimal natural readability scrim (no blue wash on Streamlining) */}
            {currentSlide.id === 'streamlining' ? (
              <>
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-slate-950/12 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-r from-slate-950/48 via-slate-950/10 to-transparent" />
              </>
            ) : (
              <>
                <div className="absolute inset-0 bg-[#0A1F68]/[0.10]" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#06132E]/68 via-[#06132E]/16 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-r from-[#06132E]/56 via-[#06132E]/12 to-transparent" />
              </>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Interactive Lower-Left Slide Content (always on top & clickable) */}
        <div
          aria-roledescription="slide"
          aria-label={`Slide ${activeSlide + 1} of ${slideCount}: ${currentSlide.heading}`}
          className="relative z-20 max-w-[1440px] mx-auto h-full px-6 sm:px-12 lg:px-20 pb-16 sm:pb-20 lg:pb-24 flex items-end pointer-events-none"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={`copy-${currentSlide.id}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25, ease: EASE }}
              className="max-w-[680px] pointer-events-auto"
            >
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.35, delay: 0.04, ease: EASE }}
                className="text-[11px] sm:text-[12px] font-semibold uppercase tracking-[0.2em] text-blue-200 mb-3"
              >
                {currentSlide.eyebrow}
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.1, ease: EASE }}
                className="font-display text-[clamp(2.5rem,5.2vw,4.5rem)] font-bold leading-[1.04] tracking-[-0.025em] text-white mb-4"
              >
                {currentSlide.heading}
              </motion.h1>

              {currentSlide.description && (
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.18, ease: EASE }}
                  className="text-[15px] sm:text-[17px] font-medium text-white/90 leading-[1.58] max-w-[54ch] mb-7"
                >
                  {currentSlide.description}
                </motion.p>
              )}

              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.24, ease: EASE }}
              >
                <Link
                  to={currentSlide.to}
                  className="group relative z-30 inline-flex items-center gap-2.5 bg-white text-[#0F1E8E] hover:bg-[#0F1E8E] hover:text-white border border-white text-[14px] font-semibold tracking-[0.01em] px-7 py-3.5 transition-colors duration-200 cursor-pointer"
                >
                  <span>{currentSlide.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Previous / Next Arrow Controls */}
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous slide"
          className="absolute left-3 sm:left-5 lg:left-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 inline-flex items-center justify-center bg-[#06132E]/45 hover:bg-[#0F1E8E] text-white border border-white/25 hover:border-white/60 backdrop-blur-sm transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" strokeWidth={1.8} />
        </button>

        <button
          type="button"
          onClick={handleNext}
          aria-label="Next slide"
          className="absolute right-3 sm:right-5 lg:right-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 inline-flex items-center justify-center bg-[#06132E]/45 hover:bg-[#0F1E8E] text-white border border-white/25 hover:border-white/60 backdrop-blur-sm transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
        >
          <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" strokeWidth={1.8} />
        </button>

        {/* Bottom-Right Slide Indicator Dots */}
        <div
          className="absolute right-6 sm:right-12 lg:right-20 bottom-7 sm:bottom-9 z-20 flex items-center gap-2.5"
          role="tablist"
          aria-label="Choose hero slide"
        >
          {HERO_PANELS.map((slide, index) => {
            const isActive = index === activeSlide;
            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Go to slide ${index + 1}: ${slide.heading}`}
                onClick={() => goToSlide(index)}
                className="group p-1.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
              >
                <span
                  className={`block h-[6px] rounded-full transition-all duration-300 ${
                    isActive
                      ? 'w-8 bg-white'
                      : 'w-[6px] bg-white/45 group-hover:bg-white/80'
                  }`}
                />
              </button>
            );
          })}
        </div>
      </section>

      {/* 2–4. STATIC VERTICAL OVERVIEW: Solutions -> Industries -> Products */}
      <HomeOverviewSections />

      {/* 5. EXCELLENCE CENTER UNIT WIDE PARALLAX BANNER */}
      <section
        ref={ecuBannerRef}
        className="relative w-full min-h-[460px] sm:min-h-[520px] flex items-center overflow-hidden bg-[#06132E]"
      >
        <motion.div
          style={{ y: ecuImageY }}
          className="absolute inset-x-0 -top-[12%] -bottom-[12%] pointer-events-none"
        >
          <SafeImage
            src={GENERATED_IMAGES.excellenceLab}
            alt="NEC Excellence Center Unit demonstration theater with senior engineers"
            className="w-full h-full object-cover"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#06132E]/92 via-[#06132E]/72 to-[#06132E]/28" />

        <div className="relative z-10 max-w-[1400px] mx-auto w-full px-5 sm:px-8 py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: EASE }}
            className="max-w-[620px]"
          >
            <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-blue-200 mb-3">
              Global Engineering & R&D
            </p>
            <h2 className="font-display text-[clamp(2.1rem,3.6vw,3.15rem)] font-semibold tracking-[-0.025em] leading-[1.1] text-white mb-5">
              Excellence Center Unit
            </h2>
            <p className="text-[17px] text-slate-200 leading-[1.68] mb-8 max-w-[50ch]">
              Building a centre of technology and domain competencies driven by
              innovation across N-BEC, N-REC, NMEC, and SEI-ODC.
            </p>
            <Link
              to="/solutions/excellence-center-unit"
              className="group inline-flex items-center gap-3 bg-white text-[#0B1F4D] hover:bg-blue-50 text-[14px] font-semibold px-7 py-3.5 transition-colors"
            >
              Explore
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* 6. PICK UP: Blog & Case Studies */}
      <section className="py-20 sm:py-24 lg:py-28 bg-white border-b border-[#E5E9F0]">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8">
          <div className="mb-10">
            <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#0F1E8E] mb-2">
              Featured Editorial
            </p>
            <h2 className="font-display text-[clamp(1.75rem,2.6vw,2.25rem)] font-semibold tracking-[-0.02em] text-slate-900 uppercase">
              Pick Up
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Blog block */}
            <motion.article
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, ease: EASE }}
              className="group relative min-h-[380px] sm:min-h-[420px] flex flex-col justify-end overflow-hidden bg-[#06132E]"
            >
              <SafeImage
                src={featuredBlog.image}
                alt={featuredBlog.imageAlt}
                className="w-full h-full object-cover absolute inset-0 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#06132E]/92 via-[#06132E]/45 to-transparent" />
              <div className="relative z-10 p-7 sm:p-10">
                <p className="text-[12px] font-semibold uppercase tracking-[0.1em] text-blue-200 mb-2.5">
                  Blog · {featuredBlog.date}
                </p>
                <h3 className="font-display text-[clamp(1.4rem,2.2vw,1.85rem)] font-semibold leading-[1.24] text-white mb-3 max-w-[34ch]">
                  {featuredBlog.title}
                </h3>
                <p className="text-[14px] text-slate-200 leading-relaxed mb-6 max-w-[46ch] line-clamp-2">
                  {featuredBlog.excerpt}
                </p>
                <Link
                  to="/blog"
                  className="inline-flex items-center gap-2 text-[14px] font-semibold text-white border-b border-white/60 pb-1 group-hover:border-white transition-colors"
                >
                  Read More
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </motion.article>

            {/* Case Studies block */}
            <motion.article
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.08, ease: EASE }}
              className="group relative min-h-[380px] sm:min-h-[420px] flex flex-col justify-end overflow-hidden bg-[#06132E]"
            >
              <SafeImage
                src={featuredCaseStudy.image}
                alt={featuredCaseStudy.imageAlt}
                className="w-full h-full object-cover absolute inset-0 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#06132E]/92 via-[#06132E]/45 to-transparent" />
              <div className="relative z-10 p-7 sm:p-10">
                <p className="text-[12px] font-semibold uppercase tracking-[0.1em] text-blue-200 mb-2.5">
                  Case Studies · {featuredCaseStudy.industry}
                </p>
                <h3 className="font-display text-[clamp(1.4rem,2.2vw,1.85rem)] font-semibold leading-[1.24] text-white mb-3 max-w-[34ch]">
                  {featuredCaseStudy.title}
                </h3>
                <p className="text-[14px] text-slate-200 leading-relaxed mb-6 max-w-[46ch] line-clamp-2">
                  {featuredCaseStudy.summary}
                </p>
                <Link
                  to="/case-studies"
                  className="inline-flex items-center gap-2 text-[14px] font-semibold text-white border-b border-white/60 pb-1 group-hover:border-white transition-colors"
                >
                  Read More
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </motion.article>
          </div>
        </div>
      </section>

      {/* 7. INFORMATION SECTION */}
      <section className="py-20 sm:py-24 bg-[#F6F7F9]">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#0F1E8E] mb-2">
                Updates & Announcements
              </p>
              <h2 className="font-display text-[clamp(1.75rem,2.6vw,2.25rem)] font-semibold tracking-[-0.02em] text-slate-900 uppercase">
                Information
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-6">
              <Link
                to="/information"
                className="group inline-flex items-center gap-2 text-[14px] font-semibold text-slate-900 hover:text-[#0F1E8E] transition-colors"
              >
                Latest Information
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                to="/press-releases"
                className="group inline-flex items-center gap-2 text-[14px] font-semibold text-[#0F1E8E] hover:text-[#0F62FE] transition-colors"
              >
                All Press Releases
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          <div className="bg-white border-t-2 border-[#0F1E8E] divide-y divide-[#E5E9F0]">
            {ANNOUNCEMENTS.slice(0, 4).map((item) => {
              const inner = (
                <>
                  <div className="md:col-span-3 flex items-center gap-4 text-[13px]">
                    <time className="font-mono text-slate-500 tabular-nums whitespace-nowrap">
                      {item.date}
                    </time>
                    <span className="font-medium text-[#0F1E8E] whitespace-nowrap">
                      {item.category}
                    </span>
                  </div>
                  <p className="md:col-span-8 text-[15px] sm:text-[16px] font-medium text-slate-900 group-hover:text-[#0F1E8E] leading-snug transition-colors">
                    {item.title}
                  </p>
                  <div className="md:col-span-1 flex md:justify-end">
                    <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#0F1E8E] transition-transform group-hover:translate-x-1" />
                  </div>
                </>
              );

              if (item.path) {
                return (
                  <Link
                    key={item.id}
                    to={item.path}
                    className="group w-full text-left px-6 py-6 sm:px-8 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-center hover:bg-[#F8FAFC] transition-colors"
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
                  className="group w-full text-left px-6 py-6 sm:px-8 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-center hover:bg-[#F8FAFC] transition-colors"
                >
                  {inner}
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
