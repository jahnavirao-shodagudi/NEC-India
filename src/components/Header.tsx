import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  ChevronDown,
  Globe,
  Menu,
  Search,
  X,
} from 'lucide-react';
import {
  INDUSTRY_SECTORS,
  LanguageCode,
  SOLUTION_UNITS,
  UI_TRANSLATIONS,
} from '../data/siteData';

interface HeaderProps {
  language: LanguageCode;
  onLanguageChange: (lang: LanguageCode) => void;
  onOpenSearch: () => void;
}

type DropdownKey = 'solutions' | 'industries' | 'resources' | null;

const COMPACT_LANG_LABELS: Record<LanguageCode, string> = {
  en: 'IN / EN',
  hi: 'IN / HI',
  ja: 'IN / JA',
};

export const Header: React.FC<HeaderProps> = ({
  language,
  onLanguageChange,
  onOpenSearch,
}) => {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<DropdownKey>(null);
  const [langOpen, setLangOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<DropdownKey>(null);
  const headerRef = useRef<HTMLElement>(null);

  const t = UI_TRANSLATIONS[language];

  useEffect(() => {
    setActiveDropdown(null);
    setLangOpen(false);
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setActiveDropdown(null);
        setLangOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveDropdown(null);
        setLangOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onClickOutside);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const isSolutionsActive =
    location.pathname === '/solutions' ||
    (location.pathname.startsWith('/solutions/') &&
      !location.pathname.startsWith('/solutions/excellence-center-unit'));
  const isIndustriesActive = location.pathname.startsWith('/industries');
  const isResourcesActive =
    location.pathname.startsWith('/resources') ||
    location.pathname.startsWith('/blog') ||
    location.pathname.startsWith('/case-studies') ||
    location.pathname.startsWith('/information') ||
    location.pathname.startsWith('/press-releases');

  const navItemClass = (active: boolean) =>
    `relative inline-flex items-center gap-1 h-[72px] text-[14px] font-medium whitespace-nowrap shrink-0 transition-colors after:content-[''] after:absolute after:left-0 after:right-0 after:bottom-0 after:h-[2px] after:bg-[#0F1E8E] after:origin-left after:transition-transform after:duration-200 ${
      active
        ? 'text-[#0F1E8E] font-semibold after:scale-x-100'
        : 'text-slate-800 hover:text-[#0F1E8E] after:scale-x-0 hover:after:scale-x-100'
    }`;

  const toggleDropdown = (key: DropdownKey) => {
    setLangOpen(false);
    setActiveDropdown((prev) => (prev === key ? null : key));
  };

  return (
    <header
      ref={headerRef}
      onMouseLeave={() => setActiveDropdown(null)}
      className={`fixed top-0 left-0 right-0 z-50 bg-white/98 backdrop-blur-md border-b border-[#E2E6EE] transition-shadow duration-300 ${
        scrolled ? 'shadow-[0_4px_20px_rgba(15,23,42,0.08)]' : ''
      }`}
    >
      {/* Single Horizontal Header Row */}
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 h-[64px] lg:h-[72px] flex items-center justify-between gap-4 lg:gap-6">
        {/* LEFT: NEC Wordmark + Tagline */}
        <div className="flex items-baseline gap-2.5 sm:gap-3.5 shrink-0 min-w-0">
          <Link
            to="/"
            className="font-display text-[26px] sm:text-[29px] font-extrabold tracking-[0.06em] uppercase text-[#0F1E8E] leading-none whitespace-nowrap shrink-0"
            aria-label="NEC India Home"
          >
            NEC
          </Link>
          <span className="hidden sm:inline-block text-[11px] xl:text-[12px] font-medium text-black/60 tracking-[0.01em] whitespace-nowrap shrink-0">
            {t.tagline}
          </span>
        </div>

        {/* CENTER: Primary Navigation (Same Horizontal Row on Desktop) */}
        <nav
          className="hidden lg:flex items-center gap-5 xl:gap-8 h-full"
          aria-label="Primary Navigation"
        >
          <div
            onMouseEnter={() => setActiveDropdown('solutions')}
            className="flex items-center h-full"
          >
            <NavLink
              to="/solutions"
              onClick={() => setActiveDropdown(null)}
              className={navItemClass(
                isSolutionsActive || activeDropdown === 'solutions'
              )}
            >
              <span>{t.nav.solutions}</span>
            </NavLink>
            <button
              type="button"
              onClick={() => toggleDropdown('solutions')}
              aria-label="Toggle Solutions menu"
              aria-expanded={activeDropdown === 'solutions'}
              className="pl-1 h-full inline-flex items-center text-slate-400 hover:text-[#0F1E8E] transition-colors"
            >
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  activeDropdown === 'solutions'
                    ? 'rotate-180 text-[#0F1E8E]'
                    : ''
                }`}
              />
            </button>
          </div>

          <div
            onMouseEnter={() => setActiveDropdown('industries')}
            className="flex items-center h-full"
          >
            <NavLink
              to="/industries"
              onClick={() => setActiveDropdown(null)}
              className={navItemClass(
                isIndustriesActive || activeDropdown === 'industries'
              )}
            >
              <span>{t.nav.industries}</span>
            </NavLink>
            <button
              type="button"
              onClick={() => toggleDropdown('industries')}
              aria-label="Toggle Industries menu"
              aria-expanded={activeDropdown === 'industries'}
              className="pl-1 h-full inline-flex items-center text-slate-400 hover:text-[#0F1E8E] transition-colors"
            >
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  activeDropdown === 'industries'
                    ? 'rotate-180 text-[#0F1E8E]'
                    : ''
                }`}
              />
            </button>
          </div>

          <NavLink
            to="/products"
            onMouseEnter={() => setActiveDropdown(null)}
            className={({ isActive }) => navItemClass(isActive)}
          >
            {t.nav.products}
          </NavLink>

          <NavLink
            to="/about"
            onMouseEnter={() => setActiveDropdown(null)}
            className={({ isActive }) => navItemClass(isActive)}
          >
            {t.nav.about}
          </NavLink>

          <div
            onMouseEnter={() => setActiveDropdown('resources')}
            className="flex items-center h-full"
          >
            <NavLink
              to="/resources"
              onClick={() => setActiveDropdown(null)}
              className={navItemClass(
                isResourcesActive || activeDropdown === 'resources'
              )}
            >
              <span>{t.nav.resources}</span>
            </NavLink>
            <button
              type="button"
              onClick={() => toggleDropdown('resources')}
              aria-label="Toggle Resources menu"
              aria-expanded={activeDropdown === 'resources'}
              className="pl-1 h-full inline-flex items-center text-slate-400 hover:text-[#0F1E8E] transition-colors"
            >
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  activeDropdown === 'resources'
                    ? 'rotate-180 text-[#0F1E8E]'
                    : ''
                }`}
              />
            </button>
          </div>
        </nav>

        {/* RIGHT: Search Icon + IN / EN Language Selector + Mobile Menu */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => {
              setActiveDropdown(null);
              setLangOpen(false);
              onOpenSearch();
            }}
            className="w-9 h-9 inline-flex items-center justify-center text-slate-700 hover:text-[#0F1E8E] hover:bg-slate-100 transition-colors"
            aria-label="Open site search"
          >
            <Search className="w-[18px] h-[18px]" strokeWidth={1.75} />
          </button>

          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setActiveDropdown(null);
                setLangOpen((prev) => !prev);
              }}
              aria-expanded={langOpen}
              aria-label="Select region and language"
              className="h-9 px-2.5 inline-flex items-center gap-1.5 text-[12px] sm:text-[13px] font-semibold tracking-[0.03em] text-slate-800 hover:text-[#0F1E8E] hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0"
            >
              <Globe className="w-4 h-4 text-slate-500" strokeWidth={1.7} />
              <span>{COMPACT_LANG_LABELS[language]}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-200 ${
                  langOpen ? 'rotate-180 text-[#0F1E8E]' : ''
                }`}
              />
            </button>

            <AnimatePresence>
              {langOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.16 }}
                  className="absolute right-0 mt-1.5 w-44 bg-white border border-[#DCE2EC] shadow-xl py-1.5 z-50"
                  role="menu"
                >
                  {(
                    [
                      { code: 'en', label: 'IN / EN — English' },
                      { code: 'hi', label: 'IN / HI — हिन्दी' },
                      { code: 'ja', label: 'IN / JA — 日本語' },
                    ] as const
                  ).map((option) => (
                    <button
                      key={option.code}
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        onLanguageChange(option.code);
                        setLangOpen(false);
                      }}
                      className={`w-full text-left px-4 py-2 text-[13px] transition-colors ${
                        language === option.code
                          ? 'bg-[#F4F6F9] text-[#0F1E8E] font-semibold'
                          : 'text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden w-9 h-9 inline-flex items-center justify-center text-slate-800 hover:bg-slate-100 transition-colors"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <X className="w-5 h-5" strokeWidth={1.75} />
            ) : (
              <Menu className="w-5 h-5" strokeWidth={1.75} />
            )}
          </button>
        </div>
      </div>

      {/* Desktop Dropdown Mega Menus */}
      <AnimatePresence>
        {activeDropdown && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="hidden lg:block bg-white border-t border-[#DCE2EC] shadow-[0_24px_56px_rgba(15,23,42,0.1)]"
          >
            <div className="max-w-[1440px] mx-auto px-8 py-8 grid grid-cols-12 gap-8">
              {activeDropdown === 'solutions' && (
                <>
                  <div className="col-span-4 pr-6 border-r border-[#DCE2EC]">
                    <p className="text-xs font-semibold text-[#0F1E8E] mb-2">
                      Solutions & Services
                    </p>
                    <h3 className="font-display text-xl font-semibold text-slate-900 mb-3">
                      Nine Specialized Technology Units
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed mb-5">
                      Explore AI platforms, cloud engineering, global delivery, mobile transport, privacy engineering, and our Excellence Center Unit.
                    </p>
                    <Link
                      to="/solutions"
                      onClick={() => setActiveDropdown(null)}
                      className="group inline-flex items-center gap-2 text-sm font-semibold text-[#0F1E8E] hover:text-[#0F62FE]"
                    >
                      Solutions & Services overview
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                  <div className="col-span-8 grid grid-cols-3 gap-x-6 gap-y-4">
                    {SOLUTION_UNITS.map((unit) => (
                      <Link
                        key={unit.id}
                        to={unit.path}
                        onClick={() => setActiveDropdown(null)}
                        className="group p-2 -m-2 hover:bg-[#F4F6F9] transition-colors"
                      >
                        <p className="text-[13px] font-semibold text-slate-900 group-hover:text-[#0F1E8E] leading-snug mb-0.5">
                          {unit.shortTitle}
                        </p>
                        <p className="text-xs text-slate-500">{unit.category}</p>
                      </Link>
                    ))}
                  </div>
                </>
              )}

              {activeDropdown === 'industries' && (
                <>
                  <div className="col-span-4 pr-6 border-r border-[#DCE2EC]">
                    <p className="text-xs font-semibold text-[#0F1E8E] mb-2">
                      Industries
                    </p>
                    <h3 className="font-display text-xl font-semibold text-slate-900 mb-3">
                      Sector-Focused Digital Infrastructure
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed mb-5">
                      Built for Aviation Digital ID, Industry 4.0 Smart Manufacturing, Urban Transit, Logistics, and Public Solutions.
                    </p>
                    <Link
                      to="/industries"
                      onClick={() => setActiveDropdown(null)}
                      className="group inline-flex items-center gap-2 text-sm font-semibold text-[#0F1E8E] hover:text-[#0F62FE]"
                    >
                      All Industries
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                  <div className="col-span-8 grid grid-cols-2 gap-x-8 gap-y-3">
                    {INDUSTRY_SECTORS.map((ind) => (
                      <Link
                        key={ind.id}
                        to={ind.path}
                        onClick={() => setActiveDropdown(null)}
                        className="group flex items-start gap-3.5 p-2 -mx-2 hover:bg-[#F4F6F9] transition-colors"
                      >
                        <div className="w-16 h-12 shrink-0 overflow-hidden bg-slate-100">
                          <img
                            src={ind.image}
                            alt=""
                            aria-hidden="true"
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="text-[13px] font-semibold text-slate-900 group-hover:text-[#0F1E8E] truncate">
                            {ind.title}
                          </p>
                          <p className="text-xs text-slate-500 line-clamp-1 mt-0.5">
                            {ind.summary}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </>
              )}

              {activeDropdown === 'resources' && (
                <>
                  <div className="col-span-4 pr-6 border-r border-[#DCE2EC]">
                    <p className="text-xs font-semibold text-[#0F1E8E] mb-2">
                      Resources & Updates
                    </p>
                    <h3 className="font-display text-xl font-semibold text-slate-900 mb-3">
                      Insights, Stories & Announcements
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed mb-5">
                      Access executive whitepapers, featured blogs including NEC Mi-Eye, customer case studies, and company press releases.
                    </p>
                    <Link
                      to="/resources"
                      onClick={() => setActiveDropdown(null)}
                      className="group inline-flex items-center gap-2 text-sm font-semibold text-[#0F1E8E] hover:text-[#0F62FE]"
                    >
                      Resource Library
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                  <div className="col-span-8 grid grid-cols-2 gap-x-8 gap-y-4">
                    {[
                      {
                        label: 'Blog',
                        desc: 'Featured insights including NEC Mi-Eye AI video analytics.',
                        to: '/blog',
                      },
                      {
                        label: 'Case Studies',
                        desc: 'Enterprise outcomes across Manufacturing, Aviation, and Transit.',
                        to: '/case-studies',
                      },
                      {
                        label: 'Information',
                        desc: 'Latest NEC India updates, events, and announcements.',
                        to: '/information',
                      },
                      {
                        label: 'Press Releases',
                        desc: 'Official demonstration media releases archive.',
                        to: '/press-releases',
                      },
                    ].map((link) => (
                      <Link
                        key={link.to}
                        to={link.to}
                        onClick={() => setActiveDropdown(null)}
                        className="group p-3 -m-3 hover:bg-[#F4F6F9] transition-colors"
                      >
                        <p className="text-sm font-semibold text-slate-900 group-hover:text-[#0F1E8E] mb-1">
                          {link.label}
                        </p>
                        <p className="text-xs text-slate-500 leading-relaxed">
                          {link.desc}
                        </p>
                      </Link>
                    ))}
                  </div>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden bg-white border-t border-[#DCE2EC] overflow-y-auto max-h-[calc(100vh-64px)]"
            aria-label="Mobile Navigation"
          >
            <div className="px-5 py-3 divide-y divide-slate-100">
              <div className="py-1">
                <div className="flex items-center justify-between">
                  <Link
                    to="/solutions"
                    className="py-3 text-[15px] font-medium text-slate-900 flex-1"
                  >
                    {t.nav.solutions}
                  </Link>
                  <button
                    type="button"
                    onClick={() =>
                      setMobileExpanded(
                        mobileExpanded === 'solutions' ? null : 'solutions'
                      )
                    }
                    aria-label="Toggle solutions"
                    className="p-2.5 text-slate-500"
                  >
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${
                        mobileExpanded === 'solutions' ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                </div>
                {mobileExpanded === 'solutions' && (
                  <div className="pl-3 pb-3 space-y-2">
                    {SOLUTION_UNITS.map((s) => (
                      <Link
                        key={s.id}
                        to={s.path}
                        className="block py-1 text-sm text-slate-600"
                      >
                        {s.shortTitle}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <div className="py-1">
                <div className="flex items-center justify-between">
                  <Link
                    to="/industries"
                    className="py-3 text-[15px] font-medium text-slate-900 flex-1"
                  >
                    {t.nav.industries}
                  </Link>
                  <button
                    type="button"
                    onClick={() =>
                      setMobileExpanded(
                        mobileExpanded === 'industries' ? null : 'industries'
                      )
                    }
                    aria-label="Toggle industries"
                    className="p-2.5 text-slate-500"
                  >
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${
                        mobileExpanded === 'industries' ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                </div>
                {mobileExpanded === 'industries' && (
                  <div className="pl-3 pb-3 space-y-2">
                    {INDUSTRY_SECTORS.map((i) => (
                      <Link
                        key={i.id}
                        to={i.path}
                        className="block py-1 text-sm text-slate-600"
                      >
                        {i.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link
                to="/products"
                className="block py-3.5 text-[15px] font-medium text-slate-900"
              >
                {t.nav.products}
              </Link>
              <Link
                to="/about"
                className="block py-3.5 text-[15px] font-medium text-slate-900"
              >
                {t.nav.about}
              </Link>

              <div className="py-1">
                <div className="flex items-center justify-between">
                  <Link
                    to="/resources"
                    className="py-3 text-[15px] font-medium text-slate-900 flex-1"
                  >
                    {t.nav.resources}
                  </Link>
                  <button
                    type="button"
                    onClick={() =>
                      setMobileExpanded(
                        mobileExpanded === 'resources' ? null : 'resources'
                      )
                    }
                    aria-label="Toggle resources"
                    className="p-2.5 text-slate-500"
                  >
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${
                        mobileExpanded === 'resources' ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                </div>
                {mobileExpanded === 'resources' && (
                  <div className="pl-3 pb-3 space-y-2">
                    <Link to="/blog" className="block py-1 text-sm text-slate-600">
                      Blog
                    </Link>
                    <Link
                      to="/case-studies"
                      className="block py-1 text-sm text-slate-600"
                    >
                      Case Studies
                    </Link>
                    <Link
                      to="/information"
                      className="block py-1 text-sm text-slate-600"
                    >
                      Information
                    </Link>
                    <Link
                      to="/press-releases"
                      className="block py-1 text-sm text-slate-600"
                    >
                      Press Releases
                    </Link>
                  </div>
                )}
              </div>

              <Link
                to="/contact"
                className="block py-3.5 text-[15px] font-semibold text-[#0F1E8E]"
              >
                Contact Us
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};
