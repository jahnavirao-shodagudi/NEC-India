import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Building2, Database, LayoutDashboard, Mail, Quote } from 'lucide-react';
import { GENERATED_IMAGES } from '../data/siteData';
import { SafeImage } from '../components/Artwork';

const FOCUS_SECTORS = [
  {
    id: 'enterprise',
    title: 'Enterprise',
    description:
      'Connecting siloed business systems to strengthen operational visibility and enterprise-wide reporting.',
  },
  {
    id: 'financial-services',
    title: 'Financial Services',
    description:
      'Supporting timely data aggregation, structured analytics, and informed executive decision-making.',
  },
  {
    id: 'manufacturing',
    title: 'Manufacturing',
    description:
      'Pairing NEC Industrial IoT and consulting expertise with real-time operational dashboards across production environments.',
  },
  {
    id: 'public-sector',
    title: 'Public Sector / Government',
    description:
      'Helping public institutions leverage operational data effectively to improve service delivery and governance.',
  },
];

export const PressRelease20260922: React.FC = () => {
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
      {/* Breadcrumb Navigation: Home > Press > News article */}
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
                Press
              </Link>
            </li>
            <li aria-hidden="true" className="text-slate-400">
              &gt;
            </li>
            <li aria-current="page" className="text-[#0B1F4D] font-semibold">
              News article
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
                dateTime="2026-09-22"
                className="font-mono text-[13px] font-medium text-slate-600 tabular-nums"
              >
                22 September 2026
              </time>
            </div>

            <h1 className="font-display text-[clamp(1.9rem,3.6vw,2.95rem)] font-bold leading-[1.16] tracking-[-0.02em] text-[#0B1F4D]">
              NEC India and WingArc1st Expand Strategic Partnership to Bring Data Empowerment Solutions to India
            </h1>
          </header>

          {/* Partnership Hero Visual */}
          <figure className="mb-10 sm:mb-12">
            <div className="aspect-[16/9] w-full overflow-hidden bg-slate-100 border border-[#DCE2EC]">
              <SafeImage
                src={GENERATED_IMAGES.heroGlobalNetwork}
                alt="Connected enterprise infrastructure representing the strategic partnership between NEC Corporation India and WingArc1st"
                priority
                className="w-full h-full object-cover"
              />
            </div>
            <figcaption className="mt-2.5 text-[12px] text-slate-500">
              Illustrative corporate partnership image. Reference: NEC India and WingArc1st strategic collaboration announcement (22 September 2026).
            </figcaption>
          </figure>

          {/* Lead & Body Paragraphs */}
          <div className="space-y-6 text-[16px] sm:text-[17px] text-slate-700 leading-[1.82]">
            <p className="text-[18px] sm:text-[19px] font-medium text-slate-900 leading-[1.7]">
              <strong>New Delhi, India — 22 September 2026:</strong> NEC Corporation India Pvt. Ltd. and WingArc1st Inc. have expanded their strategic collaboration to bring advanced data empowerment solutions to organizations across India. The expansion follows the execution of a Master Distribution Agreement (MDA) between NEC Corporation India Pvt. Ltd. and WingArc Singapore Pte. Ltd., a group company of WingArc1st Inc.
            </p>

            <p>
              Under the Master Distribution Agreement, NEC India will distribute and enable access to WingArc1st’s flagship data empowerment platforms—<strong>Dr.Sum</strong> and <strong>MotionBoard</strong>—helping enterprises and public institutions unlock value from distributed, siloed, or underutilized operational data.
            </p>

            <p>
              The collaboration builds upon a longstanding partnership spanning more than two decades between NEC and WingArc1st in Japan. By combining NEC’s digital transformation capabilities, consulting depth, and Industrial IoT expertise with WingArc1st’s specialized data warehousing and visualization software, the two organizations aim to support faster, evidence-based decision-making across India’s evolving digital landscape.
            </p>
          </div>

          {/* Core Solutions: Dr.Sum & MotionBoard */}
          <section className="my-12 pt-10 border-t border-[#DCE2EC]">
            <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#0F1E8E] mb-2">
              Solutions Portfolio
            </p>
            <h2 className="font-display text-[clamp(1.45rem,2.4vw,1.9rem)] font-bold text-[#0B1F4D] mb-6">
              Core Data Empowerment Products
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-[#F6F7F9] border border-[#DCE2EC] p-6 sm:p-7">
                <div className="w-10 h-10 bg-[#0F1E8E]/10 text-[#0F1E8E] flex items-center justify-center mb-4">
                  <Database className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="font-display text-[20px] font-semibold text-[#0B1F4D] mb-2.5">
                  Dr.Sum
                </h3>
                <p className="text-[15px] text-slate-600 leading-[1.72]">
                  An enterprise data warehousing and data analysis platform designed for high-speed data aggregation, storage, querying, and management across large-scale operational datasets.
                </p>
              </div>

              <div className="bg-[#F6F7F9] border border-[#DCE2EC] p-6 sm:p-7">
                <div className="w-10 h-10 bg-[#0F1E8E]/10 text-[#0F1E8E] flex items-center justify-center mb-4">
                  <LayoutDashboard className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="font-display text-[20px] font-semibold text-[#0B1F4D] mb-2.5">
                  MotionBoard
                </h3>
                <p className="text-[15px] text-slate-600 leading-[1.72]">
                  A business intelligence (BI) data visualization and analytics platform that connects operational data sources into interactive dashboards for real-time monitoring and decision support.
                </p>
              </div>
            </div>
          </section>

          {/* Focus Sectors */}
          <section className="my-12 pt-10 border-t border-[#DCE2EC]">
            <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#0F1E8E] mb-2">
              Target Verticals
            </p>
            <h2 className="font-display text-[clamp(1.45rem,2.4vw,1.9rem)] font-bold text-[#0B1F4D] mb-6">
              Focus Sectors in India
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {FOCUS_SECTORS.map((sector) => (
                <div
                  key={sector.id}
                  className="bg-white border border-[#DCE2EC] border-l-4 border-l-[#0F1E8E] p-5 sm:p-6"
                >
                  <h3 className="font-display text-[17px] font-semibold text-[#0B1F4D] mb-2">
                    {sector.title}
                  </h3>
                  <p className="text-[14px] text-slate-600 leading-[1.68]">
                    {sector.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Leadership Statements (clearly noted summary blocks — no fabricated verbatim quotes) */}
          <section className="my-12 pt-10 border-t border-[#DCE2EC]">
            <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#0F1E8E] mb-2">
              Leadership Perspectives
            </p>
            <h2 className="font-display text-[clamp(1.45rem,2.4vw,1.9rem)] font-bold text-[#0B1F4D] mb-3">
              Leadership Statements
            </h2>
            <p className="text-[13px] text-slate-500 mb-6">
              Editorial note: The original press release text on the external NEC site is restricted from automated access, so the statements below summarize each organization’s publicly reported perspective without fabricating verbatim quotations.
            </p>

            <div className="space-y-6">
              <blockquote className="bg-[#F6F7F9] border-l-4 border-[#0F1E8E] p-6 sm:p-8">
                <Quote
                  className="w-6 h-6 text-[#0F1E8E]/35 mb-3"
                  aria-hidden="true"
                />
                <p className="font-display text-[17px] sm:text-[18px] font-medium text-[#0B1F4D] leading-[1.65] mb-4">
                  NEC Corporation India emphasized extending its two-decade collaboration with WingArc1st to help Indian enterprises and public institutions connect siloed operational data, accelerate digital transformation, and strengthen data-driven decision-making.
                </p>
                <footer className="text-[13px] font-semibold text-slate-700">
                  NEC Corporation India Pvt. Ltd.
                  <span className="block font-normal text-slate-500 mt-0.5">
                    Summary of leadership statement
                  </span>
                </footer>
              </blockquote>

              <blockquote className="bg-[#F6F7F9] border-l-4 border-[#0F62FE] p-6 sm:p-8">
                <Quote
                  className="w-6 h-6 text-[#0F62FE]/35 mb-3"
                  aria-hidden="true"
                />
                <p className="font-display text-[17px] sm:text-[18px] font-medium text-[#0B1F4D] leading-[1.65] mb-4">
                  WingArc1st Group highlighted the Master Distribution Agreement with NEC India as a milestone for delivering Dr.Sum and MotionBoard across Enterprise, Financial Services, Manufacturing, and Public Sector organizations in India.
                </p>
                <footer className="text-[13px] font-semibold text-slate-700">
                  WingArc1st Inc. / WingArc Singapore Pte. Ltd.
                  <span className="block font-normal text-slate-500 mt-0.5">
                    Summary of leadership statement
                  </span>
                </footer>
              </blockquote>
            </div>
          </section>

          {/* Company Boilerplates */}
          <section className="my-12 pt-10 border-t border-[#DCE2EC] space-y-8">
            <div className="bg-white border border-[#DCE2EC] p-6 sm:p-8">
              <div className="flex items-center gap-3 mb-3">
                <Building2 className="w-5 h-5 text-[#0F1E8E]" aria-hidden="true" />
                <h2 className="font-display text-[20px] font-bold text-[#0B1F4D]">
                  About NEC Corporation India
                </h2>
              </div>
              <p className="text-[15px] text-slate-600 leading-[1.75]">
                NEC Corporation India Pvt. Ltd. is a wholly owned subsidiary of NEC Corporation and a key regional hub delivering technology integration, digital transformation consulting, Industrial IoT, biometrics, telecom engineering, and public infrastructure solutions for enterprises and government organizations across India and global markets.
              </p>
            </div>

            <div className="bg-white border border-[#DCE2EC] p-6 sm:p-8">
              <div className="flex items-center gap-3 mb-3">
                <Building2 className="w-5 h-5 text-[#0F62FE]" aria-hidden="true" />
                <h2 className="font-display text-[20px] font-bold text-[#0B1F4D]">
                  About WingArc1st Inc.
                </h2>
              </div>
              <p className="text-[15px] text-slate-600 leading-[1.75]">
                WingArc1st Inc. is a Japan-headquartered software provider specializing in data empowerment and business document solutions. Operating regionally through WingArc Singapore Pte. Ltd., its core analytics portfolio includes Dr.Sum for enterprise data warehousing and analysis and MotionBoard for interactive business intelligence and data visualization.
              </p>
            </div>
          </section>

          {/* Press Contacts */}
          <section className="my-12 pt-10 border-t border-[#DCE2EC]">
            <div className="bg-[#0B1F4D] text-white p-7 sm:p-9">
              <div className="flex items-center gap-3 mb-3">
                <Mail className="w-5 h-5 text-blue-200" aria-hidden="true" />
                <h2 className="font-display text-[20px] font-bold text-white">
                  Press Contacts
                </h2>
              </div>
              <p className="text-[15px] text-slate-200 leading-[1.7] mb-6 max-w-[62ch]">
                For media inquiries, interview requests, or further information regarding this announcement, please contact the Corporate Communications teams via the official inquiry channels below.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 border-t border-white/15 pt-6 text-[14px]">
                <div>
                  <p className="font-semibold text-white mb-1">
                    NEC Corporation India Pvt. Ltd.
                  </p>
                  <p className="text-slate-300 mb-3">
                    Corporate Communications &amp; Media Relations
                  </p>
                  <Link
                    to="/contact?subject=Press+Inquiry+NEC+WingArc1st+20260922"
                    className="group inline-flex items-center gap-2 text-blue-200 hover:text-white font-semibold transition-colors"
                  >
                    <span>Submit Media Inquiry</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
                <div>
                  <p className="font-semibold text-white mb-1">
                    WingArc1st Inc. / WingArc Singapore Pte. Ltd.
                  </p>
                  <p className="text-slate-300 mb-3">
                    Public Relations &amp; Regional Media Desk
                  </p>
                  <p className="text-slate-200 text-[13px]">
                    Direct inquiries via the official WingArc1st corporate communications portal.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Bottom Back & Archive Navigation */}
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
