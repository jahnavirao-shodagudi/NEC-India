import React from 'react';
import { motion } from 'framer-motion';
import { SafeImage } from './Artwork';

interface PageHeroProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  actions?: React.ReactNode;
  compact?: boolean;
}

export const PageHero: React.FC<PageHeroProps> = ({
  eyebrow,
  title,
  subtitle,
  image,
  imageAlt,
  imagePosition = 'object-center',
  actions,
  compact = false,
}) => {
  return (
    <section
      className={`relative w-full bg-[#06132E] overflow-hidden flex items-center ${
        compact
          ? 'min-h-[320px] sm:min-h-[360px] py-20'
          : 'min-h-[420px] sm:min-h-[480px] py-24'
      }`}
    >
      <div className="absolute inset-0">
        <SafeImage
          src={image}
          alt={imageAlt}
          priority
          className={`w-full h-full object-cover ${imagePosition}`}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#06132E]/94 via-[#0B1F4D]/76 to-[#06132E]/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#06132E]/80 via-transparent to-[#06132E]/30" />
      </div>

      <div className="relative z-10 max-w-[1380px] mx-auto w-full px-5 sm:px-8 pt-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-[740px]"
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="h-px w-8 bg-blue-300/85" aria-hidden="true" />
            <p className="text-[13px] font-medium text-blue-200 tracking-wide">
              {eyebrow}
            </p>
          </div>
          <h1 className="font-display text-[clamp(2.1rem,4vw,3.5rem)] font-semibold leading-[1.09] tracking-[-0.025em] text-white mb-5">
            {title}
          </h1>
          <p className="text-base sm:text-[18px] text-slate-200 leading-[1.65] max-w-[60ch]">
            {subtitle}
          </p>
          {actions && <div className="mt-8 flex flex-wrap gap-3.5">{actions}</div>}
        </motion.div>
      </div>
    </section>
  );
};
