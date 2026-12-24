import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { GENERATED_IMAGES } from '../data/siteData';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { PageHero } from '../components/PageHero';
import { SafeImage } from '../components/Artwork';

interface AboutPageProps {
  onOpenCareers: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onOpenCareers }) => {
  return (
    <div className="bg-white pt-[64px] lg:pt-[72px]">
      <PageHero
        eyebrow="About NEC India"
        title="Creating Value Through Innovation"
        subtitle="More than seven decades of engineering partnership supporting enterprises, telecom operators, financial institutions, and public infrastructure across India and global markets."
        image={GENERATED_IMAGES.aboutCampus}
        imageAlt="Modern NEC India corporate campus surrounded by serene reflecting pool"
        compact
      />

      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          { label: 'About Us' },
        ]}
      />

      <section className="py-16 lg:py-24 border-b border-[#DCE2EC]">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          <div className="lg:col-span-6 space-y-5 flex flex-col justify-center">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0B1F4D]">
              Orchestrating Social Value Through Dependable Technology
            </h2>
            <p className="text-[16px] text-slate-600 leading-[1.72]">
              Guided by the principles of safety, security, fairness, and efficiency, NEC India brings together global research depth and local engineering execution. From Smart Manufacturing corridors and biometric airport boarding to carrier-grade optical networks, our teams architect systems designed to endure.
            </p>
            <p className="text-[15px] text-slate-600 leading-[1.72]">
              Operating flagship centers in Noida, Bengaluru, and Mumbai, we serve both domestic transformation initiatives and global product development through our Excellence Center Unit and Global Development & Delivery Centers.
            </p>
            <div className="flex flex-wrap gap-3 pt-4">
              <Link
                to="/solutions/excellence-center-unit"
                className="inline-flex items-center gap-2 bg-[#0B1F4D] hover:bg-[#003594] text-white text-sm font-semibold px-6 py-3.5 transition-colors"
              >
                Explore Excellence Center
                <ArrowRight className="w-4 h-4" />
              </Link>
              <button
                type="button"
                onClick={onOpenCareers}
                className="inline-flex items-center gap-2 border border-[#DCE2EC] hover:border-[#0B1F4D] text-[#0B1F4D] text-sm font-medium px-6 py-3.5 transition-colors"
              >
                View Open Careers
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-[4/3] lg:aspect-auto lg:h-full min-h-[300px] overflow-hidden bg-slate-100">
              <SafeImage
                src={GENERATED_IMAGES.careersWorkplace}
                alt="NEC India engineering teams collaborating in a bright modern office"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 mt-16 pt-12 border-t border-[#DCE2EC] grid grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { value: '70+', label: 'Years of Technology Presence in India' },
            { value: '6,000+', label: 'Engineering & Consulting Professionals' },
            { value: '9', label: 'Specialized Solutions & Service Units' },
            { value: '6', label: 'Core Industry Practices' },
          ].map((m) => (
            <div key={m.label}>
              <p className="font-display text-3xl sm:text-4xl font-semibold text-[#0B1F4D] tabular-nums mb-2">
                {m.value}
              </p>
              <p className="text-sm text-slate-600">{m.label}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
