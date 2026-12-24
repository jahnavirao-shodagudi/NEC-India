import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Eye,
  Globe2,
  Monitor,
  Quote,
  Users,
  Warehouse,
} from 'lucide-react';
import { GENERATED_IMAGES } from '../data/siteData';
import { SafeImage } from '../components/Artwork';

const SMART_CITY_PRODUCTS = [
  {
    id: 'mi-command',
    number: '01',
    name: 'NEC Mi-Command',
    subtitle: 'Integrated Command and Control Centre',
    icon: Monitor,
    image: GENERATED_IMAGES.solDigitalBusiness,
    imageAlt:
      'Operations specialists collaborating inside a modern command and control center',
    description:
      'An Integrated Command and Control Centre (ICCC) delivering a unified operational view for city authorities to monitor infrastructure, coordinate departments, and respond rapidly to urban events.',
    capabilities: [
      'Unified city operations',
      'Alert management',
      'Incident management',
      'Device management',
      'Geospatial tracking',
      'Real-time dashboards',
      'Integrated video feeds',
      'Operational analytics',
    ],
  },
  {
    id: 'mi-city',
    number: '02',
    name: 'NEC Mi-City',
    subtitle: 'Citizen Engagement Portal',
    icon: Users,
    image: GENERATED_IMAGES.aboutCampus,
    imageAlt:
      'Accessible modern civic architecture representing digital citizen services',
    description:
      'A citizen engagement portal designed to bridge urban authorities and residents by bringing government services, approvals, and agency communications into an intuitive digital experience.',
    capabilities: [
      'Digital citizen services',
      'Unified government portals',
      'Online permits & licenses',
      'Document retrieval',
      'Two-way communication between citizens and agencies',
    ],
  },
  {
    id: 'mi-eye',
    number: '03',
    name: 'NEC Mi-Eye',
    subtitle: 'Intelligent Video Analytics',
    icon: Eye,
    image: GENERATED_IMAGES.solAiNeural,
    imageAlt:
      'AI video analytics specialists examining intelligent vision systems',
    description:
      'An AI-powered intelligent video analytics platform transforming camera streams into actionable situational awareness to strengthen public safety, workplace compliance, and urban operations.',
    capabilities: [
      'AI-powered video analytics',
      'PPE detection',
      'Intrusion alerts',
      'Vehicle recognition',
      'Data-driven decision-making',
    ],
  },
  {
    id: 'mi-waresync',
    number: '04',
    name: 'NEC Mi-WareSync',
    subtitle: 'Warehouse Management System',
    icon: Warehouse,
    image: GENERATED_IMAGES.indLogistics,
    imageAlt:
      'Automated warehouse and logistics infrastructure supporting cloud supply chain visibility',
    description:
      'A cloud-based warehouse management system built to streamline logistics networks, modernize inventory handling, and deliver clear end-to-end operational visibility across supply chains.',
    capabilities: [
      'Cloud-based warehouse management',
      'Inventory optimization',
      'Workflow management',
      'Real-time operational visibility',
      'Logistics efficiency improvements',
    ],
  },
];

export const PressRelease20240213: React.FC = () => {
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
        <div className="max-w-[980px] mx-auto px-5 sm:px-8">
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
                dateTime="2024-02-13"
                className="font-mono text-[13px] font-medium text-slate-600 tabular-nums"
              >
                February 13, 2024
              </time>
            </div>

            <h1 className="font-display text-[clamp(1.9rem,3.6vw,2.95rem)] font-bold leading-[1.16] tracking-[-0.02em] text-[#0B1F4D]">
              NEC Corporation India Unveils Advanced Smart City Tech Products, Setting the Stage for Global Expansion
            </h1>
          </header>

          {/* Smart City Hero Visual */}
          <figure className="mb-10 sm:mb-12">
            <div className="aspect-[16/9] w-full overflow-hidden bg-slate-100 border border-[#DCE2EC]">
              <SafeImage
                src={GENERATED_IMAGES.heroEnterpriseSkyline}
                alt="Connected smart city skyline representing NEC Corporation India Global Smart City Suite"
                priority
                className="w-full h-full object-cover"
              />
            </div>
            <figcaption className="mt-2.5 text-[12px] text-slate-500">
              Illustrative smart city image (official reference imagery on the external NEC site is restricted from automated access). Reference: NEC Corporation India announcement, February 13, 2024.
            </figcaption>
          </figure>

          {/* Introduction */}
          <section className="space-y-6 text-[16px] sm:text-[17px] text-slate-700 leading-[1.82] mb-14 max-w-[82ch]">
            <p className="text-[18px] sm:text-[19px] font-medium text-slate-900 leading-[1.7]">
              <strong>New Delhi, India — February 13, 2024:</strong> NEC Corporation India has announced enhanced technology solutions under its <strong>Global Smart City Suite</strong>, advancing its ambition to engineer scalable digital infrastructure products in India for both domestic progress and global markets.
            </p>
            <p>
              Designed to strengthen digital foundations, streamline operational processes, and support data-backed decision-making for governments, businesses, and communities, the suite brings together four specialized intellectual properties: <strong>NEC Mi-Command</strong>, <strong>NEC Mi-City</strong>, <strong>NEC Mi-Eye</strong>, and <strong>NEC Mi-WareSync</strong>.
            </p>
          </section>

          {/* Four Smart City Products */}
          <section className="mb-16 pt-10 border-t border-[#DCE2EC]">
            <div className="mb-10">
              <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#0F1E8E] mb-2">
                Global Smart City Suite
              </p>
              <h2 className="font-display text-[clamp(1.55rem,2.6vw,2.15rem)] font-bold text-[#0B1F4D]">
                Four Smart City Technology Products
              </h2>
            </div>

            <div className="space-y-8">
              {SMART_CITY_PRODUCTS.map((product, idx) => {
                const Icon = product.icon;
                const isEven = idx % 2 === 1;
                return (
                  <article
                    key={product.id}
                    className="grid grid-cols-1 lg:grid-cols-12 border border-[#DCE2EC] bg-[#F6F7F9] overflow-hidden"
                  >
                    <div
                      className={`lg:col-span-5 bg-slate-100 ${
                        isEven ? 'lg:order-2' : ''
                      }`}
                    >
                      <div className="aspect-[16/10] lg:aspect-auto lg:h-full min-h-[220px] w-full overflow-hidden">
                        <SafeImage
                          src={product.image}
                          alt={product.imageAlt}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>

                    <div
                      className={`lg:col-span-7 p-6 sm:p-8 flex flex-col justify-center ${
                        isEven ? 'lg:order-1' : ''
                      }`}
                    >
                      <div className="flex items-center gap-3 mb-3">
                        <span className="w-9 h-9 bg-[#0F1E8E]/10 text-[#0F1E8E] flex items-center justify-center shrink-0">
                          <Icon className="w-4 h-4" aria-hidden="true" />
                        </span>
                        <span className="font-mono text-[12px] font-semibold text-[#0F62FE]">
                          PRODUCT {product.number}
                        </span>
                      </div>

                      <h3 className="font-display text-[22px] sm:text-[24px] font-bold text-[#0B1F4D] mb-1">
                        {product.name}
                      </h3>
                      <p className="text-[14px] font-semibold text-[#0F1E8E] mb-4">
                        {product.subtitle}
                      </p>
                      <p className="text-[15px] text-slate-600 leading-[1.72] mb-5">
                        {product.description}
                      </p>

                      <div className="border-t border-[#DCE2EC] pt-4">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-slate-500 mb-2.5">
                          Key Capabilities
                        </p>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 text-[13px] sm:text-[14px] text-slate-700">
                          {product.capabilities.map((cap) => (
                            <li key={cap} className="flex items-center gap-2">
                              <span
                                className="w-1.5 h-1.5 rounded-full bg-[#0F62FE] shrink-0"
                                aria-hidden="true"
                              />
                              <span>{cap}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          {/* Global Expansion Strategy */}
          <section className="my-14 pt-10 border-t border-[#DCE2EC]">
            <div className="bg-white border border-[#DCE2EC] border-l-4 border-l-[#0F1E8E] p-7 sm:p-9">
              <div className="flex items-center gap-3 mb-3">
                <Globe2 className="w-5 h-5 text-[#0F1E8E]" aria-hidden="true" />
                <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#0F1E8E]">
                  Global Expansion Strategy
                </p>
              </div>
              <h2 className="font-display text-[clamp(1.45rem,2.4vw,1.95rem)] font-bold text-[#0B1F4D] mb-4">
                “In India for India, From India for Global”
              </h2>
              <p className="text-[15px] sm:text-[16px] text-slate-600 leading-[1.78] mb-4">
                Central to this announcement is NEC Corporation India’s <strong>“In India for India, From India for Global”</strong> strategy—leveraging India’s engineering talent, product intellectual property, and large-scale urban deployment experience to build adaptable solutions for international markets.
              </p>
              <p className="text-[15px] sm:text-[16px] text-slate-600 leading-[1.78]">
                By validating complex deployments across public safety, smart cities, logistics, and intelligent transport inside India, the Global Smart City Suite establishes repeatable, enterprise-ready platforms that can accelerate urban modernization worldwide.
              </p>
            </div>
          </section>

          {/* Leadership Quotation */}
          <section className="my-14">
            <blockquote className="bg-[#0B1F4D] text-white border-l-4 border-[#0F62FE] p-7 sm:p-10">
              <Quote
                className="w-7 h-7 text-blue-300/70 mb-4"
                aria-hidden="true"
              />
              <p className="font-display text-[clamp(1.15rem,2vw,1.45rem)] font-medium leading-[1.6] text-white mb-6">
                “NEC has played a pivotal role in shaping India’s digital and social infrastructure, particularly in public safety, smart cities, logistics, transportation, and more. These differentiated intellectual properties will be a big step towards future proofing our societies through smarter governance and empowering citizens in this digital era.”
              </p>
              <footer className="border-t border-white/15 pt-4">
                <p className="font-display text-[16px] font-semibold text-white">
                  Aalok Kumar
                </p>
                <p className="text-[13px] text-blue-200 mt-0.5">
                  Corporate Officer &amp; Senior VP – Head of Global Smart City Business, NEC Corporation &amp; President &amp; CEO, NEC Corporation India
                </p>
              </footer>
            </blockquote>
          </section>

          {/* About NEC Corporation India */}
          <section className="my-14 pt-10 border-t border-[#DCE2EC]">
            <div className="bg-[#F6F7F9] border border-[#DCE2EC] p-6 sm:p-8">
              <div className="flex items-center gap-3 mb-3">
                <Building2 className="w-5 h-5 text-[#0F1E8E]" aria-hidden="true" />
                <h2 className="font-display text-[20px] font-bold text-[#0B1F4D]">
                  About NEC Corporation India
                </h2>
              </div>
              <p className="text-[15px] text-slate-600 leading-[1.75]">
                NEC Corporation India Pvt. Ltd. is a wholly owned subsidiary of NEC Corporation and a trusted technology partner across digital and social infrastructure in India. Spanning public safety, smart cities, transportation, logistics, biometrics, telecom engineering, and enterprise transformation, NEC Corporation India develops and delivers resilient solutions serving both India and global markets.
              </p>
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
