import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Globe2,
  Mail,
  Quote,
  TrendingUp,
  Users,
} from 'lucide-react';
import { GENERATED_IMAGES } from '../data/siteData';
import { SafeImage } from '../components/Artwork';

const LEADERSHIP_PRIORITIES = [
  {
    id: 'sustainable-growth',
    icon: TrendingUp,
    title: 'Sustainable Growth',
    description:
      'Aligning India operations with the NEC Group global strategy across digital transformation, smart cities, public safety, and AI-driven technologies.',
  },
  {
    id: 'indo-japan',
    icon: Globe2,
    title: 'Strengthening Indo-Japan Ties',
    description:
      'Deepening strategic collaboration between Japan and India by adapting global engineering expertise to local market needs.',
  },
  {
    id: 'capabilities-workforce',
    icon: Users,
    title: 'Capabilities & Workforce Development',
    description:
      'Building organizational agility, engineering depth, and long-term talent development across teams serving domestic and global customers.',
  },
];

const REGIONAL_MARKETS = [
  'Philippines',
  'Vietnam',
  'Bangladesh',
  'Sri Lanka',
  'Indonesia',
  'Thailand',
];

export const PressRelease20260428: React.FC = () => {
  const navigate = useNavigate();

  const handleBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate('/');
    }
  };

  return (
    <div className="bg-white text-slate-900 pt-[64px] lg:pt-[72px]">
      {/* Breadcrumb Navigation: Home > Press Releases > Article */}
      <nav
        aria-label="Breadcrumb"
        className="w-full bg-[#F6F7F9] border-b border-[#E5E9F0]"
      >
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 py-3.5">
          <ol className="flex flex-wrap items-center gap-2 text-[13px] text-slate-600">
            <li>
              <Link
                to="/"
                className="hover:text-[#0F1E8E] transition-colors font-medium"
              >
                Home
              </Link>
            </li>
            <li aria-hidden="true" className="text-slate-400">
              &gt;
            </li>
            <li>
              <Link
                to="/press-releases"
                className="hover:text-[#0F1E8E] transition-colors font-medium"
              >
                Press Releases
              </Link>
            </li>
            <li aria-hidden="true" className="text-slate-400">
              &gt;
            </li>
            <li aria-current="page" className="text-[#0B1F4D] font-semibold">
              Article
            </li>
          </ol>
        </div>
      </nav>

      {/* Main Press Release Container */}
      <article className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-[880px] mx-auto px-5 sm:px-8">
          {/* Top Back Action */}
          <div className="mb-8">
            <button
              type="button"
              onClick={handleBack}
              className="group inline-flex items-center gap-2 text-[14px] font-semibold text-[#0F1E8E] hover:text-[#0F62FE] transition-colors"
            >
              <ArrowLeft
                className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-1"
                aria-hidden="true"
              />
              <span>Back</span>
            </button>
          </div>

          {/* Article Header */}
          <header className="pb-8 border-b-2 border-[#0F1E8E] mb-10">
            <div className="flex flex-wrap items-center gap-4 mb-5">
              <span className="inline-block text-[12px] font-semibold uppercase tracking-[0.12em] text-[#0F1E8E]">
                Press Release
              </span>
              <span className="h-3.5 w-px bg-slate-300" aria-hidden="true" />
              <time
                dateTime="2026-04-27"
                className="font-mono text-[13px] font-medium text-slate-600 tabular-nums"
              >
                April 27, 2026
              </time>
            </div>

            <h1 className="font-display text-[clamp(1.9rem,3.6vw,2.95rem)] font-bold leading-[1.16] tracking-[-0.02em] text-[#0B1F4D]">
              NEC Corporation India Appoints Ichiro Kurihara as President and CEO to Lead Its Next Phase of Growth
            </h1>
          </header>

          {/* Supporting Visual */}
          <figure className="mb-10 sm:mb-12">
            <div className="aspect-[16/9] w-full overflow-hidden bg-slate-100 border border-[#DCE2EC]">
              <SafeImage
                src={GENERATED_IMAGES.aboutCampus}
                alt="Modern corporate campus representing NEC Corporation India leadership and growth"
                priority
                className="w-full h-full object-cover"
              />
            </div>
            <figcaption className="mt-2.5 text-[12px] text-slate-500">
              Illustrative corporate campus image (official executive portrait from the external NEC site is restricted from automated access). Reference: NEC Corporation India announcement, April 27, 2026.
            </figcaption>
          </figure>

          {/* Lead & Body Paragraphs */}
          <div className="space-y-6 text-[16px] sm:text-[17px] text-slate-700 leading-[1.82]">
            <p className="text-[18px] sm:text-[19px] font-medium text-slate-900 leading-[1.7]">
              <strong>New Delhi, India — April 27, 2026:</strong> NEC Corporation India Pvt. Ltd. has appointed <strong>Ichiro Kurihara</strong> as its President and Chief Executive Officer (CEO), effective April 2026, to guide the company through its next phase of strategic growth in India.
            </p>

            <p>
              In this leadership role, Kurihara assumes responsibility for NEC Corporation India’s strategic leadership, corporate governance, government and enterprise relationships, and day-to-day business operations across the country.
            </p>

            <p>
              A veteran NEC executive with close to three decades of career experience at NEC Corporation, Kurihara brings extensive regional leadership across fast-evolving Asian markets. Prior to leading NEC Corporation India, he served as President of NEC Thailand, where he focused on strengthening local operations and organizational agility.
            </p>

            <p>
              Throughout his career, Kurihara has driven business expansion and market presence across key Asian economies, reinforcing the value of pairing NEC’s global technology strengths with localized execution for enterprise and public sector customers.
            </p>
          </div>

          {/* Regional Career Footprint */}
          <section className="my-10 bg-[#F6F7F9] border border-[#DCE2EC] p-6 sm:p-7">
            <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#0F1E8E] mb-2">
              Career Experience Across Asia
            </p>
            <p className="text-[14px] sm:text-[15px] text-slate-600 leading-relaxed mb-4">
              Nearly three decades of business leadership and market development across key regional economies:
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {REGIONAL_MARKETS.map((market) => (
                <div
                  key={market}
                  className="bg-white border border-[#DCE2EC] px-4 py-2.5 text-[14px] font-semibold text-[#0B1F4D]"
                >
                  {market}
                </div>
              ))}
            </div>
          </section>

          {/* Leadership Quotation Block */}
          <section className="my-12">
            <blockquote className="bg-[#0B1F4D] text-white border-l-4 border-[#0F62FE] p-7 sm:p-10">
              <Quote
                className="w-7 h-7 text-blue-300/70 mb-4"
                aria-hidden="true"
              />
              <p className="font-display text-[clamp(1.15rem,2vw,1.45rem)] font-medium leading-[1.6] text-white mb-6">
                “I am pleased to take on this role at NEC India, a market that is both complex and full of opportunities. My experience across Asia has reinforced the importance of adapting global expertise to local needs, especially in rapidly evolving economies. Today, India is at an inflection point, with strong digital ambitions and a clear focus on infrastructure and innovation. I look forward to collaborating with our teams, customers, and partners to strengthen NEC’s contributions and support India’s continued progress.”
              </p>
              <footer className="border-t border-white/15 pt-4">
                <p className="font-display text-[16px] font-semibold text-white">
                  Ichiro Kurihara
                </p>
                <p className="text-[13px] text-blue-200 mt-0.5">
                  President and CEO, NEC Corporation India
                </p>
              </footer>
            </blockquote>
          </section>

          {/* Strategic Priorities */}
          <section className="my-12 pt-10 border-t border-[#DCE2EC]">
            <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#0F1E8E] mb-2">
              Strategic Focus
            </p>
            <h2 className="font-display text-[clamp(1.45rem,2.4vw,1.9rem)] font-bold text-[#0B1F4D] mb-6">
              Leadership Priorities in India
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {LEADERSHIP_PRIORITIES.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.id}
                    className="bg-[#F6F7F9] border border-[#DCE2EC] p-6"
                  >
                    <div className="w-10 h-10 bg-[#0F1E8E]/10 text-[#0F1E8E] flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-[17px] font-semibold text-[#0B1F4D] mb-2">
                      {item.title}
                    </h3>
                    <p className="text-[14px] text-slate-600 leading-[1.68]">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>

          {/* About NEC Corporation India */}
          <section className="my-12 pt-10 border-t border-[#DCE2EC]">
            <div className="bg-white border border-[#DCE2EC] p-6 sm:p-8">
              <div className="flex items-center gap-3 mb-3">
                <Building2 className="w-5 h-5 text-[#0F1E8E]" aria-hidden="true" />
                <h2 className="font-display text-[20px] font-bold text-[#0B1F4D]">
                  About NEC Corporation India
                </h2>
              </div>
              <p className="text-[15px] text-slate-600 leading-[1.75]">
                NEC Corporation India Pvt. Ltd. is a wholly owned subsidiary of NEC Corporation. Operating across key sectors including digital transformation, public safety, smart cities, biometrics, telecom engineering, and enterprise technology, NEC Corporation India partners with government bodies and enterprise organizations to deliver resilient, innovative infrastructure and solutions for India and global markets.
              </p>
            </div>
          </section>

          {/* Official Press Contact Information */}
          <section className="my-12 pt-10 border-t border-[#DCE2EC]">
            <div className="bg-[#F6F7F9] border border-[#DCE2EC] border-t-2 border-t-[#0F1E8E] p-7 sm:p-9">
              <div className="flex items-center gap-3 mb-3">
                <Mail className="w-5 h-5 text-[#0F1E8E]" aria-hidden="true" />
                <h2 className="font-display text-[20px] font-bold text-[#0B1F4D]">
                  Press Contact
                </h2>
              </div>
              <p className="text-[15px] text-slate-600 leading-[1.7] mb-5">
                For media inquiries regarding this appointment, please reach out to:
              </p>
              <div className="space-y-1.5 text-[15px] text-slate-800">
                <p className="font-semibold text-[#0B1F4D]">Arvind Saxena</p>
                <p className="text-slate-600">NEC Corporation India Pvt. Ltd.</p>
                <p>
                  <a
                    href="mailto:arvind.saxena@india.nec.com"
                    className="font-medium text-[#0F1E8E] hover:text-[#0F62FE] underline underline-offset-4 transition-colors"
                  >
                    arvind.saxena@india.nec.com
                  </a>
                </p>
              </div>
            </div>
          </section>

          {/* Bottom Navigation */}
          <div className="pt-8 border-t border-[#DCE2EC] flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={handleBack}
              className="group inline-flex items-center gap-2 border border-[#0F1E8E] text-[#0F1E8E] hover:bg-[#0F1E8E] hover:text-white text-[14px] font-semibold px-6 py-3 transition-colors"
            >
              <ArrowLeft
                className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-1"
                aria-hidden="true"
              />
              <span>Back</span>
            </button>

            <Link
              to="/press-releases"
              className="group inline-flex items-center gap-2 text-[14px] font-semibold text-[#0F1E8E] hover:text-[#0F62FE] transition-colors"
            >
              <span>All Press Releases</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </article>
    </div>
  );
};
