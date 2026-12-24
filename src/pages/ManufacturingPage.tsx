import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  Cpu,
  Download,
  FileText,
  Headphones,
  Layers,
  Leaf,
  Server,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import {
  GENERATED_IMAGES,
  MANUFACTURING_BENEFITS,
  MANUFACTURING_SERVICES,
  ManufacturingServiceBlock,
  RESOURCES_LIBRARY,
} from '../data/siteData';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { PageHero } from '../components/PageHero';
import { SafeImage } from '../components/Artwork';
import { ModalContent } from '../components/Overlays';

const EASE = [0.16, 1, 0.3, 1] as const;

const SERVICE_ICONS: Record<
  ManufacturingServiceBlock['iconName'],
  React.FC<{ className?: string; strokeWidth?: number }>
> = {
  Layers,
  Server,
  Leaf,
  Cpu,
  Wrench,
  Headphones,
};

interface ManufacturingPageProps {
  onOpenModal: (content: ModalContent) => void;
}

export const ManufacturingPage: React.FC<ManufacturingPageProps> = ({
  onOpenModal,
}) => {
  const manufacturingResources = RESOURCES_LIBRARY.filter(
    (r) =>
      r.topic === 'Smart Manufacturing' ||
      r.topic === 'AI & Quality' ||
      r.topic === 'Data Privacy'
  );

  return (
    <div className="bg-white pt-[64px] lg:pt-[72px] text-slate-900">
      {/* HERO SECTION */}
      <PageHero
        eyebrow="INDUSTRIES · SMART MANUFACTURING"
        title="Smart Manufacturing"
        subtitle="Accelerating Digitalization in Manufacturing"
        image={GENERATED_IMAGES.mfgHeroWide}
        imageAlt="Expansive Industry 4.0 smart factory floor with synchronized robotic assembly lines"
        actions={
          <>
            <Link
              to="/contact?subject=Smart+Manufacturing+Consultation"
              className="group inline-flex items-center gap-2.5 bg-white text-[#0F1E8E] hover:bg-[#0F1E8E] hover:text-white border border-white text-sm font-semibold px-7 py-3.5 transition-colors whitespace-nowrap"
            >
              <span>Talk to Our Experts</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <a
              href="#service-portfolio"
              className="inline-flex items-center gap-2 border border-white/60 hover:border-white bg-white/[0.06] hover:bg-white/[0.14] text-white text-sm font-medium px-6 py-3.5 transition-colors whitespace-nowrap"
            >
              Service Portfolio
            </a>
          </>
        }
      />

      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          { label: 'Industries', to: '/industries' },
          { label: 'Smart Manufacturing' },
        ]}
      />

      {/* SECTION 1: MANUFACTURING AND INDUSTRY 4.0 */}
      <section className="py-18 sm:py-24 bg-white border-b border-[#E2E6EE]">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="lg:col-span-6"
          >
            <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#0F1E8E] mb-3">
              Manufacturing & Industry 4.0
            </p>
            <h2 className="font-display text-[clamp(1.9rem,3vw,2.65rem)] font-bold leading-[1.12] tracking-[-0.02em] text-slate-900 mb-6">
              Accelerating Digital Transformation Across Modern Factories
            </h2>
            <p className="text-[15px] text-slate-600 leading-[1.72] mb-5">
              Modern manufacturing is evolving from isolated automated cells into
              connected smart factories where Industrial IoT sensors, Artificial
              Intelligence, Machine Learning, Big Data analytics, and Intelligent
              ERP operate together in real time.
            </p>
            <p className="text-[15px] text-slate-600 leading-[1.72] mb-7">
              By unifying live equipment signals with flexible automation,
              manufacturers identify bottlenecks earlier, predict maintenance
              needs before downtime disrupts production, improve product
              consistency, and respond faster to changing customer demand.
            </p>

            <div className="grid grid-cols-2 gap-x-6 gap-y-3.5 pt-6 border-t border-[#E2E6EE]">
              {[
                'Digital Transformation',
                'Industrial IoT',
                'Artificial Intelligence',
                'Intelligent ERP',
                'Machine Learning',
                'Big Data Analytics',
                'Smart Factories',
                'Flexible Automation',
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2.5 text-[14px] font-medium text-slate-900"
                >
                  <Check className="w-4 h-4 text-[#0F1E8E] shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.08, ease: EASE }}
            className="lg:col-span-6"
          >
            <div className="group aspect-[16/11] overflow-hidden bg-slate-100">
              <SafeImage
                src={GENERATED_IMAGES.solSmartManufacturing}
                alt="Automated smart factory line equipped with precision robotic arms"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* SECTION 2: NEC FOR SMART MANUFACTURING */}
      <section className="py-18 sm:py-24 bg-[#071A4E] text-white">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="lg:col-span-5"
          >
            <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-blue-200 mb-3">
              NEC for Smart Manufacturing
            </p>
            <h2 className="font-display text-[clamp(1.85rem,3vw,2.55rem)] font-bold leading-[1.13] tracking-[-0.02em] text-white mb-5">
              Connecting Factory Machinery With Enterprise IT Systems
            </h2>
            <p className="text-[15px] text-slate-200 leading-[1.72] mb-6">
              Digital technologies bridge physical Operational Technology (OT) on
              the shop floor with core Information Technology (IT) across
              planning, supply chain, and finance—giving leaders end-to-end
              operational visibility from machine sensor to executive dashboard.
            </p>
            <div className="aspect-[16/10] overflow-hidden bg-[#0B1F4D] border border-white/15">
              <SafeImage
                src={GENERATED_IMAGES.solAiNeural}
                alt="Engineers analyzing connected manufacturing telemetry on enterprise displays"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08, ease: EASE }}
            className="lg:col-span-7 divide-y divide-white/15 border-y border-white/15"
          >
            {[
              {
                step: '01',
                title: 'Connected Shop-Floor Machinery',
                text: 'Sensors, PLCs, vision cameras, RFID readers, and edge gateways continuously collect accurate production, quality, and energy telemetry from every line.',
              },
              {
                step: '02',
                title: 'Secure IT / OT Integration Layer',
                text: 'Resilient plant networks, segmented security controls, and cloud-edge messaging platforms harmonize live machine data across multiple factories.',
              },
              {
                step: '03',
                title: 'Intelligent Enterprise IT Core',
                text: 'ERP systems, warehouse management, MES execution, and predictive analytics convert unified telemetry into timely maintenance and scheduling decisions.',
              },
            ].map((row) => (
              <div
                key={row.step}
                className="py-8 grid grid-cols-1 sm:grid-cols-12 gap-4 items-start"
              >
                <span className="sm:col-span-2 font-mono text-[13px] text-blue-300 tabular-nums pt-1">
                  {row.step}
                </span>
                <div className="sm:col-span-10">
                  <h3 className="font-display text-[20px] font-semibold text-white mb-2">
                    {row.title}
                  </h3>
                  <p className="text-[15px] text-slate-300 leading-[1.68]">
                    {row.text}
                  </p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* SECTION 3: OUR SERVICE PORTFOLIO (Six image-backed blocks) */}
      <section
        id="service-portfolio"
        className="py-20 sm:py-24 bg-[#F5F7FA] border-b border-[#E2E6EE] scroll-mt-20"
      >
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
          <div className="max-w-3xl mb-14">
            <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#0F1E8E] mb-3">
              Our Service Portfolio
            </p>
            <h2 className="font-display text-[clamp(1.9rem,3vw,2.65rem)] font-bold leading-[1.13] tracking-[-0.02em] text-slate-900 mb-4">
              End-to-End Capabilities From Shop Floor to Boardroom
            </h2>
            <p className="text-[15px] text-slate-600 leading-[1.7]">
              Six integrated service practices supporting ERP modernization,
              resilient plant infrastructure, sustainability, Industrial IoT/AI,
              manufacturing operations, and continuous 24x7 support.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {MANUFACTURING_SERVICES.map((srv, idx) => {
              const Icon = SERVICE_ICONS[srv.iconName];
              return (
                <motion.article
                  key={srv.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{
                    duration: 0.45,
                    delay: (idx % 3) * 0.06,
                    ease: EASE,
                  }}
                  className="group bg-white border border-[#E2E6EE] flex flex-col overflow-hidden"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                    <SafeImage
                      src={srv.image}
                      alt={srv.imageAlt}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#051238]/60 via-transparent to-transparent" />
                    <span className="absolute bottom-3 left-4 font-mono text-[12px] font-semibold text-white/95 tabular-nums">
                      {srv.index}
                    </span>
                  </div>

                  <div className="p-7 flex flex-col flex-1">
                    <div className="flex items-center gap-3 mb-3.5">
                      <Icon
                        className="w-5 h-5 text-[#0F1E8E] shrink-0"
                        strokeWidth={1.7}
                      />
                      <h3 className="font-display text-[20px] font-semibold text-slate-900 leading-snug">
                        {srv.title}
                      </h3>
                    </div>

                    <p className="text-[14px] text-slate-600 leading-[1.65] mb-5">
                      {srv.description}
                    </p>

                    <ul className="space-y-2.5 pt-4 border-t border-[#E2E6EE] mt-auto">
                      {srv.points.map((pt) => (
                        <li
                          key={pt}
                          className="flex items-start gap-2.5 text-[14px] text-slate-800 leading-snug"
                        >
                          <Check className="w-4 h-4 text-[#0F1E8E] shrink-0 mt-0.5" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 4: BENEFITS */}
      <section className="py-20 sm:py-24 bg-white border-b border-[#E2E6EE]">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#0F1E8E] mb-3">
              Key Benefits
            </p>
            <h2 className="font-display text-[clamp(1.9rem,3vw,2.55rem)] font-bold tracking-[-0.02em] text-slate-900">
              Measurable Value Across Operations
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 bg-[#E2E6EE] gap-px border border-[#E2E6EE]">
            {MANUFACTURING_BENEFITS.map((b, idx) => (
              <motion.div
                key={b.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.05, ease: EASE }}
                className="bg-white p-7 flex flex-col"
              >
                <div className="flex items-center justify-between mb-5">
                  <span className="font-mono text-[12px] font-semibold text-[#0F1E8E] tabular-nums">
                    0{idx + 1}
                  </span>
                  {idx === 4 && (
                    <ShieldCheck
                      className="w-4 h-4 text-slate-700"
                      strokeWidth={1.7}
                    />
                  )}
                </div>
                <h3 className="font-display text-[18px] font-semibold text-slate-900 mb-3 leading-snug">
                  {b.title}
                </h3>
                <p className="text-[14px] text-slate-600 leading-[1.65]">
                  {b.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: RESOURCES */}
      <section className="py-20 sm:py-24 bg-[#F5F7FA] border-b border-[#E2E6EE]">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#0F1E8E] mb-2">
                Resources · Demonstration Library
              </p>
              <h2 className="font-display text-[clamp(1.75rem,2.8vw,2.35rem)] font-bold text-slate-900">
                Related Whitepapers & Briefs
              </h2>
            </div>
            <Link
              to="/resources"
              className="group inline-flex items-center gap-2 text-[14px] font-semibold text-[#0F1E8E] hover:text-[#0F62FE] whitespace-nowrap"
            >
              All Resources
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {manufacturingResources.map((res) => (
              <button
                key={res.id}
                type="button"
                onClick={() =>
                  onOpenModal({
                    kind: 'resource',
                    data: {
                      title: res.title,
                      meta: res.meta,
                      summary: res.summary,
                    },
                  })
                }
                className="group bg-white border border-[#E2E6EE] hover:border-[#0F1E8E]/50 p-7 text-left flex flex-col transition-colors cursor-pointer"
              >
                <div className="flex items-center justify-between mb-5">
                  <div className="w-10 h-10 inline-flex items-center justify-center bg-[#F5F7FA] text-[#0F1E8E] group-hover:bg-[#0F1E8E] group-hover:text-white transition-colors">
                    <FileText className="w-5 h-5" strokeWidth={1.6} />
                  </div>
                  <span className="text-[12px] font-semibold text-[#0F1E8E]">
                    {res.type}
                  </span>
                </div>
                <h3 className="font-display text-[18px] font-semibold text-slate-900 leading-snug mb-2 group-hover:text-[#0F1E8E] transition-colors">
                  {res.title}
                </h3>
                <p className="text-[12px] text-slate-500 mb-3">{res.meta}</p>
                <p className="text-[14px] text-slate-600 leading-relaxed mb-6 flex-1">
                  {res.summary}
                </p>
                <span className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#0F1E8E] pt-4 border-t border-slate-100">
                  <Download className="w-3.5 h-3.5" />
                  Preview Resource
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="py-20 bg-[#071A4E] text-white">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl sm:text-4xl font-bold mb-3">
              Ready to Accelerate Your Smart Factory Journey?
            </h2>
            <p className="text-[16px] text-slate-200 leading-relaxed">
              Connect with our experts to discuss SAP modernization, Industrial
              IoT connectivity, predictive maintenance, or 24x7 managed plant
              support.
            </p>
          </div>
          <Link
            to="/contact?subject=Smart+Manufacturing+Expert+Consultation"
            className="group inline-flex items-center gap-2.5 bg-white text-[#0F1E8E] hover:bg-blue-50 text-[14px] font-semibold px-8 py-4 transition-colors whitespace-nowrap shrink-0"
          >
            <span>Contact Us</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </section>
    </div>
  );
};
