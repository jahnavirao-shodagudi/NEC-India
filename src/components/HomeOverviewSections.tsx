import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { GENERATED_IMAGES } from '../data/siteData';
import { SafeImage } from './Artwork';

interface ColumnLink {
  label: string;
  to: string;
  accent?: boolean;
}

interface OverviewColumnProps {
  id: string;
  title: string;
  image: string;
  imageAlt: string;
  imageTo: string;
  links: ColumnLink[];
  moreLink: ColumnLink;
}

const OverviewColumn: React.FC<OverviewColumnProps> = ({
  id,
  title,
  image,
  imageAlt,
  imageTo,
  links,
  moreLink,
}) => (
  <article
    data-column={id}
    className="flex flex-col h-full"
  >
    <h2 className="font-display text-[clamp(1.65rem,2.2vw,2rem)] font-bold tracking-[-0.02em] leading-[1.2] text-[#0B1F4D] mb-4">
      <Link
        to={imageTo}
        className="hover:text-[#0F62FE] transition-colors duration-200"
      >
        {title}
      </Link>
    </h2>

    <Link
      to={imageTo}
      aria-label={`Explore ${title}`}
      className="group block w-full aspect-[4/3] overflow-hidden bg-slate-100 mb-5"
    >
      <SafeImage
        src={image}
        alt={imageAlt}
        className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
      />
    </Link>

    <div className="flex flex-col gap-2.5 flex-1">
      {links.length > 0 && (
        <ul className="flex flex-col border-b border-[#E5E9F0] divide-y divide-[#E5E9F0] mb-1">
          {links.map((link) => (
            <li key={link.to}>
              <Link
                to={link.to}
                className="group py-2.5 flex items-center justify-between text-[15px] font-semibold text-[#0B1F4D] hover:text-[#0F62FE] transition-colors duration-200"
              >
                <span>{link.label}</span>
                <ArrowRight
                  className="w-4 h-4 text-[#0F62FE] transition-transform duration-200 group-hover:translate-x-1.5 shrink-0"
                  aria-hidden="true"
                />
              </Link>
            </li>
          ))}
        </ul>
      )}

      <div className="pt-0.5">
        <Link
          to={moreLink.to}
          className="group inline-flex items-center gap-2 text-[15px] font-semibold text-[#0F1E8E] hover:text-[#0F62FE] transition-colors duration-200"
        >
          <span>{moreLink.label}</span>
          <ArrowRight
            className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1.5 shrink-0"
            aria-hidden="true"
          />
        </Link>
      </div>
    </div>
  </article>
);

export const HomeOverviewSections: React.FC = () => (
  <section
    id="solutions-industries-products"
    aria-label="Solutions, Industries, and Products"
    className="w-full py-16 sm:py-20 lg:py-24 bg-white border-b border-[#E5E9F0]"
  >
    <div className="max-w-[1400px] mx-auto px-5 sm:px-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12 items-start">
        {/* COLUMN 1: SOLUTIONS (LEFT) */}
        <OverviewColumn
          id="solutions"
          title="Solutions"
          image={GENERATED_IMAGES.solAiNeural}
          imageAlt="Enterprise technology, AI platforms, cloud computing, and digital transformation"
          imageTo="/solutions"
          links={[]}
          moreLink={{ label: 'More', to: '/solutions' }}
        />

        {/* COLUMN 2: INDUSTRIES (CENTER) */}
        <OverviewColumn
          id="industries"
          title="Industries"
          image={GENERATED_IMAGES.mfgHeroWide}
          imageAlt="Modern smart manufacturing factory with industrial automation lines"
          imageTo="/industries"
          links={[
            { label: 'Aviation', to: '/industries/aviation' },
            {
              label: 'Smart Manufacturing',
              to: '/industries/smart-manufacturing',
            },
          ]}
          moreLink={{ label: 'More', to: '/industries' }}
        />

        {/* COLUMN 3: PRODUCTS (RIGHT) */}
        <OverviewColumn
          id="products"
          title="Products"
          image={GENERATED_IMAGES.heroDataCenter}
          imageAlt="Enterprise data center supporting software, AI, and digital technology platforms"
          imageTo="/products"
          links={[]}
          moreLink={{ label: 'More', to: '/products' }}
        />
      </div>
    </div>
  </section>
);
