import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Compass,
  Cpu,
  Globe2,
} from 'lucide-react';
import { ECU_CENTERS, GENERATED_IMAGES } from '../data/siteData';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SafeImage } from '../components/Artwork';

const EASE = [0.16, 1, 0.3, 1] as const;

const INTRO_CAPABILITIES = [
  {
    id: 'innovation',
    icon: Cpu,
    title: 'Technology Innovation',
    description:
      'Applied R&D, lab prototyping, and architecture validation turning emerging technologies into production-ready platforms.',
  },
  {
    id: 'domain',
    icon: Compass,
    title: 'Domain Expertise',
    description:
      'Dedicated specialty centers concentrating deep engineering knowledge across biometrics, retail systems, and mobile communications.',
  },
  {
    id: 'global-delivery',
    icon: Globe2,
    title: 'Global Delivery Capabilities',
    description:
      'Coordinated India–Japan and international software engineering supporting mission-critical deployments across global markets.',
  },
];

export const ExcellenceCenterUnit: React.FC = () => {
  return (
    <div className="bg-white text-slate-900 pt-[64px] lg:pt-[72px]">
      {/* 1. HERO SECTION */}
      <section className="relative w-full min-h-[460px] sm:min-h-[520px] flex items-center bg-[#06132E] overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <SafeImage
            src={GENERATED_IMAGES.excellenceLab}
            alt="NEC Excellence Center Unit research and demonstration theater"
            priority
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#06132E]/94 via-[#0B1F4D]/78 to-[#06132E]/35" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#06132E]/80 via-transparent to-[#06132E]/25" />
        </div>

        <div className="relative z-10 max-w-[1400px] mx-auto w-full px-5 sm:px-8 py-20">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="max-w-[740px]"
          >
            <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-blue-200 mb-4">
              Global Engineering &amp; R&amp;D
            </p>
            <h1 className="font-display text-[clamp(2.35rem,4.4vw,3.85rem)] font-bold leading-[1.06] tracking-[-0.025em] text-white mb-5">
              Excellence Center Unit
            </h1>
            <p className="text-[16px] sm:text-[18px] text-slate-200 leading-[1.68] max-w-[58ch] mb-8">
              Building a centre of technology and domain competencies driven by
              innovation across N-BEC, N-REC, NMEC, and SEI-ODC to support
              customers in India and around the world.
            </p>
            <div className="flex flex-wrap items-center gap-3.5">
              <Link
                to="/contact?subject=Excellence+Center+Unit+Inquiry"
                className="group inline-flex items-center gap-2.5 bg-[#0F62FE] hover:bg-[#0353E9] text-white text-[14px] font-semibold px-7 py-3.5 transition-colors"
              >
                <span>Connect With ECU</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
              <Link
                to="/"
                className="group inline-flex items-center gap-2 border border-white/45 hover:border-white bg-white/10 hover:bg-white/20 text-white text-[14px] font-semibold px-6 py-3.5 transition-colors backdrop-blur-sm"
              >
                <ArrowLeft
                  className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-1"
                  aria-hidden="true"
                />
                <span>Home</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          { label: 'Solutions & Services', to: '/solutions' },
          { label: 'Excellence Center Unit' },
        ]}
      />

      {/* 2. INTRODUCTION */}
      <section className="py-16 sm:py-20 lg:py-24 bg-white border-b border-[#DCE2EC]">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8">
          <div className="max-w-[780px] mb-12 lg:mb-14">
            <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#0F1E8E] mb-3">
              Introduction
            </p>
            <h2 className="font-display text-[clamp(1.9rem,3.1vw,2.7rem)] font-bold tracking-[-0.025em] leading-[1.14] text-[#0B1F4D] mb-5">
              Purpose &amp; Capabilities of the Excellence Center Unit
            </h2>
            <p className="text-[16px] text-slate-600 leading-[1.75]">
              The Excellence Center Unit brings together dedicated engineering
              centers that cultivate deep domain mastery, accelerate product
              innovation, and deliver scalable software and platform services
              for global enterprise programs.
            </p>
          </div>

          {/* Three core capability pillars */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-12">
            {INTRO_CAPABILITIES.map((cap, idx) => {
              const Icon = cap.icon;
              return (
                <motion.div
                  key={cap.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.08, ease: EASE }}
                  className="bg-[#F6F7F9] border border-[#DCE2EC] p-7"
                >
                  <div className="w-11 h-11 bg-[#0F1E8E]/10 text-[#0F1E8E] flex items-center justify-center mb-5">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-[20px] font-semibold text-[#0B1F4D] mb-2.5">
                    {cap.title}
                  </h3>
                  <p className="text-[14px] sm:text-[15px] text-slate-600 leading-[1.7]">
                    {cap.description}
                  </p>
                </motion.div>
              );
            })}
          </div>

          {/* Quick-jump navigation to the four individual centers */}
          <div className="border-t border-[#DCE2EC] pt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {ECU_CENTERS.map((unit) => (
              <a
                key={unit.id}
                href={`#${unit.id}`}
                className="group flex items-center justify-between gap-3 px-5 py-4 bg-white border border-[#DCE2EC] hover:border-[#0F1E8E] transition-colors"
              >
                <div className="min-w-0">
                  <p className="font-mono text-[11px] font-semibold text-[#0F62FE] mb-0.5">
                    {unit.code}
                  </p>
                  <p className="text-[14px] font-semibold text-[#0B1F4D] group-hover:text-[#0F1E8E] truncate transition-colors">
                    {unit.title}
                  </p>
                </div>
                <ArrowRight
                  className="w-4 h-4 text-slate-400 group-hover:text-[#0F1E8E] shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 3. VISION SECTION (with dedicated supporting image) */}
      <section className="py-16 sm:py-20 lg:py-24 bg-[#0B1F4D] text-white">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="lg:col-span-6"
          >
            <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-blue-200 mb-3">
              Our Vision
            </p>
            <h2 className="font-display text-[clamp(2rem,3.2vw,2.75rem)] font-bold leading-[1.15] text-white mb-6">
              Vision
            </h2>
            <p className="font-display text-[clamp(1.25rem,2vw,1.65rem)] font-medium leading-[1.45] text-blue-50 border-l-2 border-[#0F62FE] pl-5 mb-6">
              “By leveraging Indian development power, deliver NEC solutions and
              services to the global market, including India.”
            </p>
            <p className="text-[15px] text-slate-200 leading-[1.75] max-w-[54ch]">
              Through sustained investment in talent, reusable engineering
              foundations, and close collaboration across international teams,
              the Excellence Center Unit serves as a bridge connecting applied
              research to dependable real-world outcomes.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08, ease: EASE }}
            className="lg:col-span-6"
          >
            <div className="aspect-[16/10] w-full overflow-hidden border border-white/15 bg-[#06132E]">
              <SafeImage
                src={GENERATED_IMAGES.aboutCampus}
                alt="Modern engineering campus symbolizing global collaboration and innovation"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* 4. EXCELLENCE CENTERS: N-BEC, N-REC, NMEC, SEI-ODC */}
      <div className="divide-y divide-[#DCE2EC]">
        {ECU_CENTERS.map((unit, idx) => {
          const isEven = idx % 2 === 1;
          return (
            <section
              key={unit.id}
              id={unit.id}
              aria-labelledby={`center-heading-${unit.id}`}
              className={`py-16 sm:py-20 lg:py-24 scroll-mt-20 ${
                isEven ? 'bg-[#F6F7F9]' : 'bg-white'
              }`}
            >
              <div className="max-w-[1400px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.5, ease: EASE }}
                  className={`lg:col-span-6 ${isEven ? 'lg:order-2' : ''}`}
                >
                  <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.12em] text-[#0F62FE] mb-3">
                    {unit.code} · Excellence Center {String(idx + 1).padStart(2, '0')}
                  </p>
                  <h2
                    id={`center-heading-${unit.id}`}
                    className="font-display text-[clamp(1.7rem,2.7vw,2.35rem)] font-bold tracking-[-0.02em] leading-[1.18] text-[#0B1F4D] mb-3"
                  >
                    {unit.title}
                  </h2>
                  <p className="text-[15px] font-medium text-[#0F1E8E] mb-5">
                    {unit.tagline}
                  </p>
                  <p className="text-[15px] sm:text-[16px] text-slate-600 leading-[1.75] mb-7">
                    {unit.description}
                  </p>

                  <ul className="space-y-3 border-t border-[#DCE2EC] pt-6">
                    {unit.focusPoints.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-3 text-[14px] sm:text-[15px] text-slate-700 leading-relaxed"
                      >
                        <Check
                          className="w-4 h-4 text-[#0F62FE] shrink-0 mt-1"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.55, delay: 0.08, ease: EASE }}
                  className={`lg:col-span-6 ${isEven ? 'lg:order-1' : ''}`}
                >
                  <div className="group aspect-[16/11] w-full overflow-hidden border border-[#DCE2EC] bg-[#0B1F4D]">
                    <SafeImage
                      src={unit.image}
                      alt={unit.imageAlt}
                      className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                    />
                  </div>
                </motion.div>
              </div>
            </section>
          );
        })}
      </div>

      {/* 5. BOTTOM NAVIGATION CTA */}
      <section className="py-16 sm:py-20 bg-[#0B1F4D] text-white border-t border-white/10">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-[clamp(1.75rem,3vw,2.45rem)] font-bold leading-[1.15] mb-3">
              Collaborate With the Excellence Center Unit
            </h2>
            <p className="text-[15px] sm:text-[16px] text-slate-200 leading-relaxed">
              Connect with our N-BEC, N-REC, NMEC, and SEI-ODC teams to discuss
              co-creation, engineering collaboration, or executive briefings.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              to="/contact?subject=Excellence+Center+Unit+Collaboration"
              className="group inline-flex items-center gap-2.5 bg-[#0F62FE] hover:bg-[#0353E9] text-white text-[14px] font-semibold px-7 py-3.5 transition-colors whitespace-nowrap"
            >
              <span>Contact Us</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
            <Link
              to="/"
              className="group inline-flex items-center gap-2 border border-white/40 hover:border-white text-white text-[14px] font-semibold px-6 py-3.5 transition-colors whitespace-nowrap"
            >
              <ArrowLeft
                className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-1"
                aria-hidden="true"
              />
              <span>Back to Home</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
