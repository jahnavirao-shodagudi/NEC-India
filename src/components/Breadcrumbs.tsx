import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  variant?: 'light' | 'dark';
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({
  items,
  variant = 'light',
}) => {
  const isDark = variant === 'dark';

  return (
    <div
      className={
        isDark
          ? 'border-b border-white/15 bg-[#06132E]/40'
          : 'border-b border-[#DCE2EC] bg-[#F4F6F9]'
      }
    >
      <nav
        aria-label="Breadcrumb"
        className="max-w-[1380px] mx-auto px-5 sm:px-8 py-3.5"
      >
        <ol className="flex flex-wrap items-center gap-1.5 text-xs sm:text-[13px]">
          {items.map((item, idx) => {
            const isLast = idx === items.length - 1;
            return (
              <li key={`${item.label}-${idx}`} className="inline-flex items-center gap-1.5">
                {idx > 0 && (
                  <ChevronRight
                    className={`w-3.5 h-3.5 shrink-0 ${
                      isDark ? 'text-blue-200/60' : 'text-slate-400'
                    }`}
                    aria-hidden="true"
                  />
                )}
                {item.to && !isLast ? (
                  <Link
                    to={item.to}
                    className={`transition-colors whitespace-nowrap ${
                      isDark
                        ? 'text-blue-100/85 hover:text-white'
                        : 'text-slate-600 hover:text-[#0F62FE]'
                    }`}
                  >
                    {item.label}
                  </Link>
                ) : (
                  <span
                    aria-current={isLast ? 'page' : undefined}
                    className={`font-medium ${
                      isDark ? 'text-white' : 'text-[#0B1F4D]'
                    }`}
                  >
                    {item.label}
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </div>
  );
};
