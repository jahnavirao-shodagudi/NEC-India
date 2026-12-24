import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUp,
  Briefcase,
  FileText,
  MapPin,
  Search,
  X,
} from 'lucide-react';
import {
  ANNOUNCEMENTS,
  AnnouncementItem,
  CASE_STUDIES,
  INDUSTRY_SECTORS,
  LanguageCode,
  LEGAL_CONTENT,
  NEWS_ARTICLES,
  NewsItem,
  OPEN_ROLES,
  PRODUCTS_CATALOG,
  RESOURCES_LIBRARY,
  SOLUTION_UNITS,
  UI_TRANSLATIONS,
} from '../data/siteData';
import { SafeImage } from './Artwork';

export type ModalContent =
  | { kind: 'article'; data: NewsItem }
  | { kind: 'announcement'; data: AnnouncementItem }
  | { kind: 'resource'; data: { title: string; meta: string; summary: string } }
  | { kind: 'legal'; data: 'privacy' | 'terms' }
  | null;

export const RouteScrollManager: React.FC = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      window.setTimeout(() => {
        const el = document.querySelector(hash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [pathname, hash]);

  return null;
};

interface SearchOverlayProps {
  open: boolean;
  language: LanguageCode;
  onClose: () => void;
  onSelectModal: (content: ModalContent) => void;
}

export const SearchOverlay: React.FC<SearchOverlayProps> = ({
  open,
  language,
  onClose,
  onSelectModal,
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const t = UI_TRANSLATIONS[language];

  useEffect(() => {
    if (open) {
      window.setTimeout(() => inputRef.current?.focus(), 60);
    } else {
      setQuery('');
    }
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const items: Array<{
      id: string;
      type: string;
      title: string;
      subtitle: string;
      action: () => void;
    }> = [
      ...SOLUTION_UNITS.map((s) => ({
        id: `sol-${s.id}`,
        type: 'Solution & Service',
        title: s.title,
        subtitle: s.summary,
        action: () => navigate(s.path),
      })),
      ...INDUSTRY_SECTORS.map((i) => ({
        id: `ind-${i.id}`,
        type: 'Industry',
        title: i.title,
        subtitle: i.summary,
        action: () => navigate(i.path),
      })),
      ...PRODUCTS_CATALOG.map((p) => ({
        id: `prod-${p.id}`,
        type: 'Product',
        title: p.name,
        subtitle: p.summary,
        action: () => navigate('/products'),
      })),
      ...RESOURCES_LIBRARY.map((r) => ({
        id: `res-${r.id}`,
        type: r.type,
        title: r.title,
        subtitle: r.meta,
        action: () =>
          onSelectModal({
            kind: 'resource',
            data: { title: r.title, meta: r.meta, summary: r.summary },
          }),
      })),
      ...CASE_STUDIES.map((c) => ({
        id: `cs-${c.id}`,
        type: 'Case Study',
        title: c.title,
        subtitle: c.outcome,
        action: () => navigate('/case-studies'),
      })),
      ...NEWS_ARTICLES.map((n) => ({
        id: `news-${n.id}`,
        type: 'Blog',
        title: n.title,
        subtitle: `${n.category} · ${n.date}`,
        action: () => navigate(`/blog/${n.slug}`),
      })),
      ...ANNOUNCEMENTS.map((a) => ({
        id: `ann-${a.id}`,
        type: a.category,
        title: a.title,
        subtitle: a.date,
        action: () =>
          a.path
            ? navigate(a.path)
            : onSelectModal({ kind: 'announcement', data: a }),
      })),
    ];

    if (!q) return items.slice(0, 8);
    return items.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.type.toLowerCase().includes(q)
    );
  }, [query, navigate, onSelectModal]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] bg-[#06132E]/70 backdrop-blur-sm flex items-start justify-center pt-16 sm:pt-24 px-4"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Site search"
        >
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl bg-white border border-[#DCE2EC] shadow-2xl overflow-hidden"
          >
            <div className="flex items-center gap-3 px-5 py-4 border-b border-[#DCE2EC]">
              <Search className="w-5 h-5 text-slate-400 shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.searchPlaceholder}
                className="w-full text-[15px] text-slate-900 placeholder:text-slate-400 focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="w-9 h-9 inline-flex items-center justify-center text-slate-500 hover:text-slate-900 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto divide-y divide-slate-100">
              {results.length === 0 ? (
                <div className="px-6 py-10 text-center text-sm text-slate-500">
                  No matching pages found for “{query}”. Try searching for Manufacturing, Excellence, Aviation, or AI.
                </div>
              ) : (
                results.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      onClose();
                      item.action();
                    }}
                    className="w-full px-6 py-4 text-left hover:bg-[#F4F6F9] transition-colors flex items-center justify-between gap-4"
                  >
                    <div className="min-w-0">
                      <p className="text-[11px] font-medium text-[#0F62FE] mb-0.5">
                        {item.type}
                      </p>
                      <p className="text-sm font-semibold text-[#0B1F4D] truncate">
                        {item.title}
                      </p>
                      <p className="text-xs text-slate-500 truncate mt-0.5">
                        {item.subtitle}
                      </p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
                  </button>
                ))
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

interface DetailModalProps {
  content: ModalContent;
  onClose: () => void;
}

export const DetailModal: React.FC<DetailModalProps> = ({ content, onClose }) => {
  const navigate = useNavigate();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && content) onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [content, onClose]);

  const renderBody = () => {
    if (!content) return null;

    if (content.kind === 'article') {
      const a = content.data;
      return (
        <>
          <div className="h-52 w-full relative overflow-hidden bg-[#0B1F4D]">
            <SafeImage
              src={a.image}
              alt={a.imageAlt}
              fallbackLabel={a.category}
              className={`w-full h-full object-cover ${a.imagePosition || 'object-center'}`}
            />
          </div>
          <div className="p-6 sm:p-8 space-y-5">
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <span className="font-medium text-[#0F62FE]">{a.category}</span>
              <span>·</span>
              <span>{a.date}</span>
              <span>·</span>
              <span>{a.readTime}</span>
            </div>
            <h2 className="font-display text-2xl font-semibold text-[#0B1F4D] leading-snug">
              {a.title}
            </h2>
            <div className="space-y-4 text-[15px] text-slate-700 leading-[1.7]">
              {a.content.map((para, idx) => (
                <p
                  key={idx}
                  className={
                    idx === 0
                      ? 'text-xs text-slate-500 italic bg-[#F4F6F9] px-4 py-2.5 border border-[#DCE2EC]'
                      : ''
                  }
                >
                  {para}
                </p>
              ))}
            </div>
            <div className="pt-4 border-t border-[#DCE2EC]">
              <button
                type="button"
                onClick={onClose}
                className="bg-[#0B1F4D] hover:bg-[#003594] text-white text-sm font-semibold px-6 py-3 transition-colors"
              >
                Close Article
              </button>
            </div>
          </div>
        </>
      );
    }

    if (content.kind === 'announcement') {
      const a = content.data;
      return (
        <div className="p-6 sm:p-8 space-y-5">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span className="font-medium text-[#0F62FE]">{a.category}</span>
            <span>·</span>
            <span>{a.date}</span>
          </div>
          <h2 className="font-display text-2xl font-semibold text-[#0B1F4D] leading-snug">
            {a.title}
          </h2>
          <div className="space-y-4 text-[15px] text-slate-700 leading-[1.7]">
            {a.content.map((para, idx) => (
              <p
                key={idx}
                className={
                  idx === 0
                    ? 'text-xs text-slate-500 italic bg-[#F4F6F9] px-4 py-2.5 border border-[#DCE2EC]'
                    : ''
                }
              >
                {para}
              </p>
            ))}
          </div>
          <div className="pt-4 border-t border-[#DCE2EC] flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => {
                onClose();
                navigate('/contact');
              }}
              className="bg-[#0F62FE] hover:bg-[#0353E9] text-white text-sm font-semibold px-6 py-3 transition-colors"
            >
              Media & Inquiries
            </button>
            <button
              type="button"
              onClick={onClose}
              className="border border-[#DCE2EC] text-slate-700 text-sm font-medium px-6 py-3 hover:border-slate-400 transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      );
    }

    if (content.kind === 'resource') {
      const r = content.data;
      return (
        <div className="p-6 sm:p-8 space-y-5">
          <div className="w-11 h-11 inline-flex items-center justify-center bg-[#F4F6F9] text-[#0B1F4D]">
            <FileText className="w-5 h-5" />
          </div>
          <p className="text-xs font-medium text-[#0F62FE]">{r.meta}</p>
          <h2 className="font-display text-2xl font-semibold text-[#0B1F4D] leading-snug">
            {r.title}
          </h2>
          <p className="text-[15px] text-slate-600 leading-relaxed">{r.summary}</p>
          <p className="text-xs text-slate-600 bg-[#F4F6F9] border border-[#DCE2EC] p-4">
            Demonstration notice: Downloadable PDF files are not hosted on a backend in this frontend showcase. Contact our experts to request a tailored presentation briefing.
          </p>
          <div className="pt-2 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => {
                onClose();
                navigate('/contact');
              }}
              className="bg-[#0F62FE] hover:bg-[#0353E9] text-white text-sm font-semibold px-6 py-3 transition-colors"
            >
              Request Presentation Copy
            </button>
            <button
              type="button"
              onClick={onClose}
              className="border border-[#DCE2EC] text-slate-700 text-sm font-medium px-6 py-3 hover:border-slate-400 transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      );
    }

    const legal = LEGAL_CONTENT[content.data];
    return (
      <div className="p-6 sm:p-8 space-y-5">
        <p className="text-xs font-medium text-[#0F62FE]">Legal Information</p>
        <h2 className="font-display text-2xl font-semibold text-[#0B1F4D]">
          {legal.title}
        </h2>
        <div className="space-y-4 text-sm text-slate-600 leading-[1.7]">
          {legal.sections.map((sec, idx) => (
            <p key={idx}>{sec}</p>
          ))}
        </div>
        <div className="pt-4 border-t border-[#DCE2EC]">
          <button
            type="button"
            onClick={onClose}
            className="bg-[#0B1F4D] hover:bg-[#003594] text-white text-sm font-semibold px-6 py-3 transition-colors"
          >
            Acknowledge & Close
          </button>
        </div>
      </div>
    );
  };

  return (
    <AnimatePresence>
      {content && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] bg-[#06132E]/70 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl max-h-[88vh] overflow-y-auto bg-white border border-[#DCE2EC] shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="absolute top-3.5 right-3.5 z-20 w-9 h-9 inline-flex items-center justify-center bg-white/95 text-slate-700 hover:text-[#0B1F4D] border border-[#DCE2EC] shadow-sm transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
            {renderBody()}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

interface CareersDrawerProps {
  open: boolean;
  onClose: () => void;
}

export const CareersDrawer: React.FC<CareersDrawerProps> = ({ open, onClose }) => {
  const navigate = useNavigate();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] bg-[#06132E]/65 backdrop-blur-sm flex justify-end"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Open career positions"
        >
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg bg-white h-full overflow-y-auto p-6 sm:p-8 shadow-2xl flex flex-col"
          >
            <div className="flex items-start justify-between gap-4 pb-6 border-b border-[#DCE2EC]">
              <div>
                <p className="text-xs font-medium text-[#0F62FE] mb-1">
                  Careers · Demonstration Listings
                </p>
                <h2 className="font-display text-2xl font-semibold text-[#0B1F4D]">
                  Open Engineering & Advisory Roles
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close careers drawer"
                className="w-9 h-9 inline-flex items-center justify-center text-slate-500 hover:text-slate-900 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="divide-y divide-[#DCE2EC] flex-1">
              {OPEN_ROLES.map((role) => (
                <div key={role.id} className="py-6">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-2">
                    <span className="inline-flex items-center gap-1">
                      <Briefcase className="w-3.5 h-3.5" />
                      {role.department}
                    </span>
                    <span>·</span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" />
                      {role.location}
                    </span>
                    <span>·</span>
                    <span>{role.experience}</span>
                  </div>
                  <h3 className="font-display text-lg font-semibold text-[#0B1F4D] mb-2">
                    {role.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-4">
                    {role.summary}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      navigate(`/contact?subject=${encodeURIComponent(`Career Inquiry: ${role.title}`)}`);
                    }}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F62FE] hover:text-[#0B1F4D] transition-colors"
                  >
                    Inquire About Role
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export const ScrollToTopButton: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 480);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.2 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Scroll back to top"
          className="fixed bottom-6 right-6 z-40 w-11 h-11 inline-flex items-center justify-center bg-[#0B1F4D] hover:bg-[#0F62FE] text-white shadow-lg border border-white/15 transition-colors"
        >
          <ArrowUp className="w-4 h-4" strokeWidth={2} />
        </motion.button>
      )}
    </AnimatePresence>
  );
};
