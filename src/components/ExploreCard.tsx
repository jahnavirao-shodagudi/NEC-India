import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SafeImage } from './Artwork';

interface ExploreCardProps {
  to: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  eyebrow?: string;
  index?: string;
  title: string;
  description: string;
  ctaLabel?: string;
}

export const ExploreCard: React.FC<ExploreCardProps> = ({
  to,
  image,
  imageAlt,
  imagePosition = 'object-center',
  eyebrow,
  index,
  title,
  description,
  ctaLabel = 'Explore',
}) => {
  return (
    <article className="group bg-white border border-[#DCE2EC] hover:border-[#0B1F4D]/45 hover:shadow-[0_14px_34px_rgba(11,31,77,0.08)] transition-all duration-300 flex flex-col h-full">
      <Link to={to} className="flex flex-col h-full">
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0B1F4D]">
          <SafeImage
            src={image}
            alt={imageAlt}
            fallbackLabel={title}
            className={`w-full h-full object-cover ${imagePosition} transition-transform duration-700 ease-out group-hover:scale-[1.06]`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#06132E]/68 via-transparent to-transparent pointer-events-none" />
          {index && (
            <span className="absolute bottom-3 left-4 font-mono text-xs text-white/95 tabular-nums tracking-wide">
              {index}
            </span>
          )}
        </div>

        <div className="p-6 flex flex-col flex-1">
          {eyebrow && (
            <p className="text-xs font-medium text-[#0F62FE] mb-2">{eyebrow}</p>
          )}
          <h3 className="font-display text-[19px] font-semibold text-[#0B1F4D] leading-snug group-hover:text-[#0F62FE] transition-colors mb-2.5">
            {title}
          </h3>
          <p className="text-sm text-slate-600 leading-relaxed mb-6 flex-1">
            {description}
          </p>
          <span className="inline-flex items-center justify-between gap-2 text-[13px] font-semibold text-[#0B1F4D] group-hover:text-[#0F62FE] transition-colors pt-4 border-t border-slate-100">
            <span>{ctaLabel}</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
          </span>
        </div>
      </Link>
    </article>
  );
};
