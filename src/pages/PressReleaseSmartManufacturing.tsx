import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  Building2,
  Cpu,
  Info,
  Layers,
  Mail,
  TrendingUp,
} from 'lucide-react';
import { GENERATED_IMAGES } from '../data/siteData';
import { SafeImage } from '../components/Artwork';

const PRACTICE_PILLARS = [
  {
    id: 'ot-it-integration',
    icon: Layers,
    title: 'Connected Machines & IT/OT Integration',
    description:
      'Bridging physical shop-floor equipment with enterprise IT systems—including ERP environments such as SAP S/4 HANA—to enable vertical and horizontal data integration across plants.',
  },
  {
    id: 'predictive-quality',
    icon: Activity,
    title: 'Predictive Maintenance & Quality Control',
    description:
      'Applying machine learning and operational analytics to track equipment health, monitor overall equipment effectiveness, anticipate maintenance needs, and reduce scrap and unplanned downtime.',
  },
  {
    id: 'intelligent-automation',
    icon: Cpu,
    title: 'Data-Driven Automation & AI Platform',
    description:
      'Combining computer vision, video analytics, and automated workflows to replace reactive inspection and manual reconciliation with proactive floor-to-management visibility.',
  },
  {
    id: 'productivity-sustainability',
    icon: TrendingUp,
    title: 'Productivity & Sustainable Operations',
    description:
      'Empowering production and engineering teams with real-time monitoring and visualization to improve throughput, optimize resource usage, and support sustainable manufacturing hubs.',
  },
];

export const PressReleaseSmartManufacturing: React.FC = () => {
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

      {/* Main Article Container */}
      <article className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-[920px] mx-auto px-5 sm:px-8">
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

          {/* Editorial Notice */}
          <div
            role="note"
            className="mb-8 bg-[#F4F6F9] border border-[#DCE2EC] border-l-4 border-l-[#0F62FE] px-5 py-4 flex items-start gap-3"
          >
            <Info
              className="w-4 h-4 text-[#0F62FE] shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <p className="text-[13px] text-slate-600 leading-relaxed">
              <strong className="text-slate-800">Illustrative article notice:</strong>{' '}
              This page provides structured overview content for this website’s demonstration Smart Manufacturing headline, grounded in publicly described NEC India Industry 4.0 and Industrial AI capabilities. It is not an official NEC Corporation India press-release filing, and no unverified publication date, statistics, customer names, or executive quotes are presented.
            </p>
          </div>

          {/* Article Header */}
          <header className="pb-8 border-b-2 border-[#0F1E8E] mb-10">
            <div className="flex flex-wrap items-center gap-4 mb-5">
              <span className="inline-block text-[12px] font-semibold uppercase tracking-[0.12em] text-[#0F1E8E]">
                Press Release · Illustrative Overview
              </span>
            </div>

            <h1 className="font-display text-[clamp(1.9rem,3.6vw,2.95rem)] font-bold leading-[1.16] tracking-[-0.02em] text-[#0B1F4D]">
              NEC India Strengthens Smart Manufacturing Portfolio With Integrated Industrial AI Practices
            </h1>
          </header>

          {/* Hero Visual */}
          <figure className="mb-10 sm:mb-12">
            <div className="aspect-[16/9] w-full overflow-hidden bg-slate-100 border border-[#DCE2EC]">
              <SafeImage
                src={GENERATED_IMAGES.mfgHeroWide}
                alt="Modern Industry 4.0 smart manufacturing factory floor with connected robotics"
                priority
                className="w-full h-full object-cover"
              />
            </div>
            <figcaption className="mt-2.5 text-[12px] text-slate-500">
              Illustrative smart manufacturing visual showcasing connected industrial operations and robotic production environments.
            </figcaption>
          </figure>

          {/* Introduction */}
          <section className="space-y-6 text-[16px] sm:text-[17px] text-slate-700 leading-[1.82] mb-12">
            <p className="text-[18px] sm:text-[19px] font-medium text-slate-900 leading-[1.7]">
              As discrete and process manufacturers accelerate modernization under Industry 4.0, NEC India’s Smart Manufacturing portfolio emphasizes integrating Industrial AI practices directly into core production, quality, and enterprise planning operations.
            </p>
            <p>
              By aligning operational technology (OT) on the factory floor with enterprise IT systems, manufacturers gain clearer visibility into machine performance, material flow, and production yields—moving beyond isolated pilots toward cohesive, data-driven manufacturing environments.
            </p>
          </section>

          {/* Core Industrial AI Pillars */}
          <section className="my-12 pt-10 border-t border-[#DCE2EC]">
            <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#0F1E8E] mb-2">
              Integrated Capabilities
            </p>
            <h2 className="font-display text-[clamp(1.45rem,2.5vw,2rem)] font-bold text-[#0B1F4D] mb-7">
              Key Pillars of Integrated Industrial AI
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {PRACTICE_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.id}
                    className="bg-[#F6F7F9] border border-[#DCE2EC] p-6 sm:p-7"
                  >
                    <div className="w-10 h-10 bg-[#0F1E8E]/10 text-[#0F1E8E] flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-[18px] font-semibold text-[#0B1F4D] mb-2.5">
                      {pillar.title}
                    </h3>
                    <p className="text-[14px] sm:text-[15px] text-slate-600 leading-[1.72]">
                      {pillar.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Supporting Visual Gallery */}
          <section className="my-12 pt-10 border-t border-[#DCE2EC]">
            <h2 className="font-display text-[clamp(1.45rem,2.4vw,1.9rem)] font-bold text-[#0B1F4D] mb-5">
              From Shop-Floor Telemetry to Enterprise Decisions
            </h2>
            <p className="text-[15px] sm:text-[16px] text-slate-600 leading-[1.78] mb-7">
              Integrating Industrial AI with everyday manufacturing workflows helps plant managers and operations teams identify anomalies earlier, streamline maintenance schedules, monitor line efficiency remotely, and link production outcomes directly with enterprise resource planning.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <figure className="border border-[#DCE2EC] bg-white overflow-hidden">
                <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100">
                  <SafeImage
                    src={GENERATED_IMAGES.solSmartManufacturing}
                    alt="Automated manufacturing line instrumented for predictive maintenance and quality tracking"
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="p-4 text-[13px] text-slate-600 leading-relaxed">
                  Connected automation supporting equipment monitoring, quality inspection, and responsive production control.
                </figcaption>
              </figure>

              <figure className="border border-[#DCE2EC] bg-white overflow-hidden">
                <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100">
                  <SafeImage
                    src={GENERATED_IMAGES.solAiNeural}
                    alt="Engineering team analyzing applied AI analytics dashboards"
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="p-4 text-[13px] text-slate-600 leading-relaxed">
                  Applied AI analytics and real-time dashboards converting operational telemetry into actionable plant insights.
                </figcaption>
              </figure>
            </div>
          </section>

          {/* Related Internal Portfolio Link */}
          <section className="my-12 bg-[#0B1F4D] text-white p-7 sm:p-9 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="max-w-xl">
              <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-blue-200 mb-2">
                Related Sector Page
              </p>
              <h2 className="font-display text-[22px] font-bold text-white mb-2">
                Explore Smart Manufacturing Solutions
              </h2>
              <p className="text-[14px] text-slate-200 leading-relaxed">
                View detailed ERP, Industrial IoT, OT/IT integration, and Industry 4.0 service blocks inside our dedicated Smart Manufacturing section.
              </p>
            </div>
            <Link
              to="/industries/smart-manufacturing"
              className="group inline-flex items-center gap-2.5 bg-white text-[#0B1F4D] hover:bg-blue-50 text-[14px] font-semibold px-6 py-3.5 transition-colors whitespace-nowrap shrink-0"
            >
              <span>View Smart Manufacturing</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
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
                NEC Corporation India Pvt. Ltd. is a wholly owned subsidiary of NEC Corporation. Operating across enterprise technology, smart manufacturing, digital transformation, public safety, smart cities, biometrics, and telecom engineering, NEC Corporation India supports domestic and global customers with resilient digital infrastructure and engineering services.
              </p>
            </div>
          </section>

          {/* Press Contact */}
          <section className="my-12 pt-10 border-t border-[#DCE2EC]">
            <div className="bg-[#F6F7F9] border border-[#DCE2EC] border-t-2 border-t-[#0F1E8E] p-7 sm:p-9">
              <div className="flex items-center gap-3 mb-3">
                <Mail className="w-5 h-5 text-[#0F1E8E]" aria-hidden="true" />
                <h2 className="font-display text-[20px] font-bold text-[#0B1F4D]">
                  Press Contact
                </h2>
              </div>
              <p className="text-[15px] text-slate-600 leading-[1.7] mb-5">
                For media or Smart Manufacturing portfolio inquiries, please contact:
              </p>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                <div className="space-y-1 text-[15px] text-slate-800">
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
                <Link
                  to="/contact?subject=Smart+Manufacturing+AI+Inquiry"
                  className="group inline-flex items-center gap-2 border border-[#0F1E8E] text-[#0F1E8E] hover:bg-[#0F1E8E] hover:text-white text-[14px] font-semibold px-6 py-3 transition-colors whitespace-nowrap self-start sm:self-auto"
                >
                  <span>Contact Form</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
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
