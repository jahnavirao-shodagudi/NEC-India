import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="bg-white pt-[64px] lg:pt-[72px] min-h-[70vh] flex items-center">
      <div className="max-w-[780px] mx-auto px-5 sm:px-8 py-24">
        <p className="font-mono text-xs font-medium text-[#0F62FE] mb-3">
          404 · Page Not Found
        </p>
        <h1 className="font-display text-3xl sm:text-5xl font-semibold text-[#0B1F4D] mb-5">
          The page you are looking for is unavailable.
        </h1>
        <p className="text-base text-slate-600 leading-relaxed mb-8">
          Please check the address or explore our main corporate sections below.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 bg-[#0B1F4D] hover:bg-[#003594] text-white text-sm font-semibold px-6 py-3.5 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Return Home
          </Link>
          <Link
            to="/solutions"
            className="inline-flex items-center gap-2 border border-[#DCE2EC] hover:border-[#0B1F4D] text-[#0B1F4D] text-sm font-medium px-6 py-3.5 transition-colors"
          >
            Solutions & Services
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            to="/industries"
            className="inline-flex items-center gap-2 border border-[#DCE2EC] hover:border-[#0B1F4D] text-[#0B1F4D] text-sm font-medium px-6 py-3.5 transition-colors"
          >
            Industries
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
};
