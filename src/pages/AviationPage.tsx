import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Building2,
  Check,
  FileText,
  Landmark,
  Plane,
  Radar,
  ScanFace,
  ShieldCheck,
  Truck,
  Users,
} from 'lucide-react';
import { GENERATED_IMAGES, RESOURCES_LIBRARY } from '../data/siteData';
import { PageHero } from '../components/PageHero';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SafeImage } from '../components/Artwork';
import { ModalContent } from '../components/Overlays';

interface AviationPageProps {
  onOpenModal: (content: ModalContent) => void;
}

const EASE = [0.16, 1, 0.3, 1] as const;

const AVIATION_SOLUTIONS = [
  {
    id: 'seamless-travel',
    index: '01',
    title: 'Truly Seamless Travel Experiences',
    summary:
      'Streamline every checkpoint from mobile enrollment through bag drop, security screening, and boarding gates with privacy-first biometric authentication.',
    points: [
      'Touchless passenger journey',
      'Digital Identity',
      'Biometric authentication',
    ],
    image: GENERATED_IMAGES.indAviation,
    imageAlt: 'Modern airport concourse featuring seamless biometric boarding e-gates',
    icon: ScanFace,
  },
  {
    id: 'airport-security',
    index: '02',
    title: 'Airport Security',
    summary:
      'Combine intelligent surveillance with real-time AI video analytics to strengthen situational awareness across airside perimeters, terminals, and checkpoints.',
    points: [
      'AI-based video analytics',
      'Intelligent surveillance',
      'Airport safety',
    ],
    image: GENERATED_IMAGES.solCybersecurity,
    imageAlt: 'Integrated airport security operations center monitoring live analytics walls',
    icon: ShieldCheck,
  },
  {
    id: 'terminal-operations',
    index: '03',
    title: 'Airport Terminal Operations',
    summary:
      'Forecast peak arrival banks, manage queue bottlenecks proactively, and coordinate terminal staff dynamically from one unified operations view.',
    points: [
      'Passenger flow management',
      'Crowd management',
      'Operational efficiency',
    ],
    image: GENERATED_IMAGES.heroEnterpriseSkyline,
    imageAlt: 'Connected modern infrastructure supporting passenger mobility and terminal flow',
    icon: Users,
  },
  {
    id: 'air-traffic-control',
    index: '04',
    title: 'Air Traffic Control',
    summary:
      'Support dependable airside coordination with resilient communications, integrated airport operational databases, and high-availability systems.',
    points: [
      'Integrated air traffic management',
      'Airport operational systems',
    ],
    image: GENERATED_IMAGES.solCloudFiber,
    imageAlt: 'High-availability fiber communications and air traffic infrastructure backbone',
    icon: Radar,
  },
];

const WHO_WE_WORK_WITH = [
  {
    title: 'Airports',
    description:
      'Terminal operators modernizing passenger flow, automated gates, security operations, and unified command centers.',
    icon: Building2,
  },
  {
    title: 'Airlines',
    description:
      'Carriers streamlining check-in, lounge access, bag reconciliation, and faster departure gate turnarounds.',
    icon: Plane,
  },
  {
    title: 'Government & Border Agencies',
    description:
      'Public authorities advancing trusted Digital ID verification, customs readiness, and resilient national air gateways.',
    icon: Landmark,
  },
  {
    title: 'Ground & Logistics Handlers',
    description:
      'Airside service partners coordinating turnaround timing, baggage handling, and cargo traceability.',
    icon: Truck,
  },
];

const STRATEGIC_PARTNERS = [
  {
    title: 'Global Biometrics & Identity Ecosystems',
    description:
      'Collaborative R&D aligning optical sensor hardware, encrypted credential frameworks, and open passenger identity standards.',
    image: GENERATED_IMAGES.ecuBiometricsLab,
    imageAlt: 'Precision optical sensor hardware inside a biometrics research laboratory',
  },
  {
    title: 'Systems Integration & Cloud Alliances',
    description:
      'Working alongside global infrastructure, cloud, and cybersecurity alliances to deliver resilient multi-site terminal rollouts.',
    image: GENERATED_IMAGES.heroDataCenter,
    imageAlt: 'Enterprise data center aisle powering integrated aviation cloud operations',
  },
  {
    title: 'Aviation Standards & Airport Consortia',
    description:
      'Engaging international technology working groups focused on interoperable boarding flows, safety compliance, and accessibility.',
    image: GENERATED_IMAGES.solDigitalBusiness,
    imageAlt: 'Aviation architects and partners collaborating in a corporate strategy room',
  },
];

const RELATED_SOLUTIONS = [
  {
    title: 'Public Safety',
    description:
      'Integrated command centers, emergency coordination, and resilient civic infrastructure supporting safer communities.',
    to: '/industries/public-solution',
    image: GENERATED_IMAGES.aboutCampus,
    imageAlt: 'Modern civic and public sector campus architecture',
  },
  {
    title: 'Smart Transportation',
    description:
      'Connected transit command systems, contactless fare collection, and adaptive mobility linking airports with cities.',
    to: '/industries/intelligent-transport-solutions',
    image: GENERATED_IMAGES.heroEnterpriseSkyline,
    imageAlt: 'Modern urban corridor with connected elevated rail transit',
  },
  {
    title: 'Face Recognition',
    description:
      'Precision biometric research and digital identity engineering led within our Biometrics Excellence Center (N-BEC).',
    to: '/solutions/excellence-center-unit#n-bec',
    image: GENERATED_IMAGES.ecuBiometricsLab,
    imageAlt: 'Biometrics Excellence Center optical imaging station',
  },
];

export const AviationPage: React.FC<AviationPageProps> = ({ onOpenModal }) => {
  const aviationResource = RESOURCES_LIBRARY.find((r) => r.topic === 'Aviation');

  return (
    <div className="pt-[64px] lg:pt-[72px] bg-white text-slate-900">
      {/* HERO SECTION */}
      <PageHero
        eyebrow="INDUSTRIES · AVIATION"
        title="Aviation"
        subtitle="Truly Seamless Travel Experiences"
        image={GENERATED_IMAGES.indAviation}
        imageAlt="International airport terminal concourse with streamlined biometric boarding e-gates"
        actions={
          <>
            <Link
              to="/contact?subject=Aviation%20Solutions%20Inquiry"
              className="group inline-flex items-center gap-2.5 bg-white text-[#0F1E8E] hover:bg-[#0F1E8E] hover:text-white border border-white text-[14px] font-semibold px-7 py-3.5 transition-colors"
            >
              <span>Talk to Our Experts</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <a
              href="#aviation-solutions"
              className="inline-flex items-center gap-2 border border-white/60 hover:border-white bg-white/[0.06] hover:bg-white/[0.14] text-white text-[14px] font-medium px-6 py-3.5 transition-colors"
            >
              Explore Solutions
            </a>
          </>
        }
      />

      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          { label: 'Industries', to: '/industries' },
          { label: 'Aviation' },
        ]}
      />

      {/* SECTION 1: SAFE AIR TRAVEL IN A NEW ERA */}
      <section className="py-18 sm:py-24 bg-white border-b border-[#E2E6EE]">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="lg:col-span-5"
          >
            <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#0F1E8E] mb-3">
              Modern Air Mobility
            </p>
            <h2 className="font-display text-[clamp(1.9rem,3vw,2.6rem)] font-bold tracking-[-0.02em] leading-[1.13] text-slate-900">
              Safe Air Travel in a New Era
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08, ease: EASE }}
            className="lg:col-span-7 space-y-5 text-[16px] text-slate-600 leading-[1.75]"
          >
            <p>
              Global air travel demands a thoughtful balance between rapid
              passenger throughput, rigorous safety verification, and memorable
              hospitality. Modern airports are transitioning from fragmented
              manual checkpoints to connected, identity-first environments that
              reduce friction from curb to gate.
            </p>
            <p>
              By bringing together Digital Identity, AI-assisted video
              analytics, live crowd intelligence, and resilient air traffic
              operational systems, technology empowers airports and airlines to
              run safer, smoother, and more sustainable journeys even during
              peak departure banks.
            </p>
          </motion.div>
        </div>
      </section>

      {/* SECTION 2: FOUR LARGE VISUAL AVIATION SOLUTIONS */}
      <section
        id="aviation-solutions"
        className="bg-white divide-y divide-[#E2E6EE] scroll-mt-20"
      >
        {AVIATION_SOLUTIONS.map((item, idx) => {
          const Icon = item.icon;
          const reverse = idx % 2 === 1;
          return (
            <div
              key={item.id}
              className={`py-18 sm:py-24 ${
                reverse ? 'bg-[#F5F7FA]' : 'bg-white'
              }`}
            >
              <div className="max-w-[1380px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, ease: EASE }}
                  className={`lg:col-span-6 ${reverse ? 'lg:order-2' : ''}`}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <span className="font-mono text-[13px] font-semibold text-[#0F1E8E] tabular-nums">
                      {item.index}
                    </span>
                    <span className="h-px w-8 bg-[#0F1E8E]/35" />
                    <Icon
                      className="w-5 h-5 text-[#0F1E8E]"
                      strokeWidth={1.65}
                    />
                  </div>
                  <h2 className="font-display text-[clamp(1.75rem,2.8vw,2.4rem)] font-bold leading-[1.15] tracking-[-0.02em] text-slate-900 mb-4">
                    {item.title}
                  </h2>
                  <p className="text-[15px] text-slate-600 leading-[1.72] mb-6 max-w-[52ch]">
                    {item.summary}
                  </p>
                  <ul className="space-y-3">
                    {item.points.map((pt) => (
                      <li
                        key={pt}
                        className="flex items-center gap-3 text-[15px] font-medium text-slate-900"
                      >
                        <Check className="w-4 h-4 text-[#0F1E8E] shrink-0" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.6, delay: 0.08, ease: EASE }}
                  className={`lg:col-span-6 ${reverse ? 'lg:order-1' : ''}`}
                >
                  <div className="group aspect-[16/10] overflow-hidden bg-slate-100">
                    <SafeImage
                      src={item.image}
                      alt={item.imageAlt}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                </motion.div>
              </div>
            </div>
          );
        })}
      </section>

      {/* SECTION 3: WHO WE WORK WITH */}
      <section className="py-20 sm:py-24 bg-[#071A4E] text-white">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-blue-200 mb-3">
              Aviation Ecosystem
            </p>
            <h2 className="font-display text-[clamp(1.9rem,3vw,2.55rem)] font-bold tracking-[-0.02em] text-white">
              Who We Work With
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/15 border border-white/15">
            {WHO_WE_WORK_WITH.map((group, idx) => {
              const Icon = group.icon;
              return (
                <motion.div
                  key={group.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.06,
                    ease: EASE,
                  }}
                  className="bg-[#071A4E] p-7 sm:p-8 flex flex-col"
                >
                  <Icon
                    className="w-6 h-6 text-blue-200 mb-6"
                    strokeWidth={1.6}
                  />
                  <h3 className="font-display text-[19px] font-semibold text-white mb-2.5">
                    {group.title}
                  </h3>
                  <p className="text-[14px] text-slate-300 leading-[1.65]">
                    {group.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 4: STRATEGIC PARTNERS */}
      <section className="py-20 sm:py-24 bg-[#F5F7FA] border-b border-[#E2E6EE]">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#0F1E8E] mb-3">
              Collaborative Alliances
            </p>
            <h2 className="font-display text-[clamp(1.9rem,3vw,2.55rem)] font-bold tracking-[-0.02em] text-slate-900 mb-3">
              Strategic Partners
            </h2>
            <p className="text-[15px] text-slate-600 leading-relaxed">
              Co-developing open, interoperable airport infrastructure alongside
              technology alliances and industry consortia.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {STRATEGIC_PARTNERS.map((partner, idx) => (
              <motion.article
                key={partner.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: EASE }}
                className="group bg-white border border-[#E2E6EE] overflow-hidden flex flex-col"
              >
                <div className="aspect-[16/10] overflow-hidden bg-slate-100">
                  <SafeImage
                    src={partner.image}
                    alt={partner.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-7 flex-1 flex flex-col">
                  <h3 className="font-display text-[19px] font-semibold text-slate-900 mb-2.5 leading-snug">
                    {partner.title}
                  </h3>
                  <p className="text-[14px] text-slate-600 leading-[1.65]">
                    {partner.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>

          {aviationResource && (
            <button
              type="button"
              onClick={() =>
                onOpenModal({
                  kind: 'resource',
                  data: {
                    title: aviationResource.title,
                    meta: aviationResource.meta,
                    summary: aviationResource.summary,
                  },
                })
              }
              className="group w-full mt-10 p-6 sm:p-7 bg-white border border-[#E2E6EE] hover:border-[#0F1E8E]/50 text-left flex items-center justify-between gap-4 transition-colors cursor-pointer"
            >
              <div className="flex items-start gap-4">
                <FileText className="w-5 h-5 text-[#0F1E8E] shrink-0 mt-0.5" />
                <div>
                  <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#0F1E8E] mb-1">
                    {aviationResource.type} · Demonstration Guide
                  </p>
                  <p className="text-[16px] font-semibold text-slate-900 group-hover:text-[#0F1E8E] transition-colors">
                    {aviationResource.title}
                  </p>
                </div>
              </div>
              <ArrowRight className="w-5 h-5 text-slate-400 group-hover:text-[#0F1E8E] transition-transform group-hover:translate-x-1 shrink-0" />
            </button>
          )}
        </div>
      </section>

      {/* SECTION 5: RELATED SOLUTIONS */}
      <section className="py-20 sm:py-24 bg-white border-b border-[#E2E6EE]">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#0F1E8E] mb-3">
              Explore Further
            </p>
            <h2 className="font-display text-[clamp(1.9rem,3vw,2.55rem)] font-bold tracking-[-0.02em] text-slate-900">
              Related Links
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {RELATED_SOLUTIONS.map((rel) => (
              <Link
                key={rel.title}
                to={rel.to}
                className="group bg-white border border-[#E2E6EE] hover:border-[#0F1E8E]/50 flex flex-col overflow-hidden transition-colors"
              >
                <div className="aspect-[16/10] overflow-hidden bg-slate-100">
                  <SafeImage
                    src={rel.image}
                    alt={rel.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-7 flex flex-col flex-1">
                  <h3 className="font-display text-[20px] font-semibold text-slate-900 group-hover:text-[#0F1E8E] mb-2.5 transition-colors">
                    {rel.title}
                  </h3>
                  <p className="text-[14px] text-slate-600 leading-[1.65] mb-6 flex-1">
                    {rel.description}
                  </p>
                  <span className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#0F1E8E] mt-auto">
                    Explore
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-18 sm:py-20 bg-[#071A4E] text-white">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold mb-2">
              Shape the Future of Passenger Journeys
            </h2>
            <p className="text-slate-200 text-[15px] max-w-[54ch]">
              Speak with our aviation specialists about Digital ID boarding,
              terminal flow analytics, and integrated airport security.
            </p>
          </div>
          <Link
            to="/contact?subject=Aviation%20Solutions%20Briefing"
            className="inline-flex items-center gap-2 bg-white text-[#0F1E8E] hover:bg-blue-50 text-[14px] font-semibold px-7 py-3.5 transition-colors shrink-0"
          >
            Contact Our Experts
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
};
