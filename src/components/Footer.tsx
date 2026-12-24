import React from 'react';
import { Link } from 'react-router-dom';
import { Globe, Linkedin, Mail, Youtube } from 'lucide-react';
import { INDUSTRY_SECTORS, SOLUTION_UNITS } from '../data/siteData';

interface FooterProps {
  onOpenLegal: (type: 'privacy' | 'terms') => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenLegal }) => {
  return (
    <footer className="bg-[#111318] text-slate-300 border-t border-white/10">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-white/12">
          {/* Brand Column */}
          <div className="lg:col-span-4 pr-0 lg:pr-8">
            <Link to="/" className="inline-flex flex-col mb-5">
              <span className="font-display text-3xl font-bold tracking-[0.06em] uppercase text-white leading-none">
                NEC
              </span>
              <span className="text-xs text-slate-400 mt-1.5 tracking-wide">
                Orchestrating a Brighter World
              </span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed mb-6 max-w-sm">
              Advancing Smart Manufacturing, AI video analytics, Digital ID aviation journeys, cloud infrastructure, and specialized global engineering hubs across India.
            </p>
            <div className="flex items-center gap-2.5">
              {[
                { label: 'LinkedIn (Demo)', icon: Linkedin },
                { label: 'YouTube (Demo)', icon: Youtube },
                { label: 'Global Site (Demo)', icon: Globe },
                { label: 'Contact', icon: Mail },
              ].map(({ label, icon: Icon }) => (
                <Link
                  key={label}
                  to="/contact"
                  aria-label={label}
                  className="w-9 h-9 inline-flex items-center justify-center border border-white/18 text-slate-300 hover:text-white hover:border-white/50 hover:bg-white/10 transition-colors"
                >
                  <Icon className="w-4 h-4" strokeWidth={1.6} />
                </Link>
              ))}
            </div>
          </div>

          {/* Solutions */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold text-white uppercase tracking-[0.06em] mb-4">
              Solutions
            </h3>
            <ul className="space-y-2 text-[13px] text-slate-400">
              {SOLUTION_UNITS.map((sol) => (
                <li key={sol.id}>
                  <Link to={sol.path} className="hover:text-white transition-colors">
                    {sol.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Industries & Products */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold text-white uppercase tracking-[0.06em] mb-4">
              Industries
            </h3>
            <ul className="space-y-2 text-[13px] text-slate-400 mb-7">
              {INDUSTRY_SECTORS.map((ind) => (
                <li key={ind.id}>
                  <Link to={ind.path} className="hover:text-white transition-colors">
                    {ind.title}
                  </Link>
                </li>
              ))}
            </ul>
            <h3 className="text-xs font-semibold text-white uppercase tracking-[0.06em] mb-3">
              Products
            </h3>
            <Link to="/products" className="text-[13px] text-slate-400 hover:text-white transition-colors">
              View Products Catalog
            </Link>
          </div>

          {/* Company, Resources & Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold text-white uppercase tracking-[0.06em] mb-4">
              Company & Resources
            </h3>
            <ul className="space-y-2 text-[13px] text-slate-400 mb-6">
              <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/resources" className="hover:text-white transition-colors">Resources</Link></li>
              <li><Link to="/blog" className="hover:text-white transition-colors">Blog</Link></li>
              <li><Link to="/case-studies" className="hover:text-white transition-colors">Case Studies</Link></li>
              <li><Link to="/information" className="hover:text-white transition-colors">Information</Link></li>
              <li><Link to="/press-releases" className="hover:text-white transition-colors">Press Releases</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
            </ul>
            <div className="pt-4 border-t border-white/12 text-xs text-slate-400 space-y-1">
              <p className="font-semibold text-slate-200">NEC India Corporate Demo</p>
              <p>Sector 135, Noida, Uttar Pradesh 201304</p>
              <Link to="/contact" className="text-blue-300 hover:text-white transition-colors inline-block pt-0.5">
                corporate.info@nec-india-demo.example
              </Link>
            </div>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="hover:text-white transition-colors"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="hover:text-white transition-colors"
            >
              Terms and Conditions
            </button>
            <span className="text-slate-500">Frontend Concept Demonstration</span>
          </div>
          <p className="text-slate-500">
            © 2026 NEC India Concept Demo. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
