import React, { useEffect, useRef, useState } from 'react';
import {
  Activity,
  Building2,
  Cloud,
  Cpu,
  Database,
  Factory,
  Fingerprint,
  GraduationCap,
  Landmark,
  Layers,
  Leaf,
  Radio,
  ShieldCheck,
  TrainFront,
  Zap,
} from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  priority?: boolean;
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackLabel = 'NEC India Technology',
  priority = false,
}) => {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    setFailed(false);
    if (imgRef.current && imgRef.current.complete && imgRef.current.naturalWidth > 0) {
      setLoaded(true);
    } else {
      setLoaded(false);
    }
  }, [src]);

  if (failed) {
    return (
      <div
        className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#0B1F4D] via-[#112A66] to-[#003594] text-white/90 p-6 text-center"
        role="img"
        aria-label={alt}
      >
        <Building2 className="w-10 h-10 mb-3 text-blue-200/80" strokeWidth={1.5} />
        <span className="text-sm font-medium tracking-wide">{fallbackLabel}</span>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full bg-[#0B1F4D]/10 overflow-hidden">
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        decoding={priority ? 'sync' : 'async'}
        loading={priority ? 'eager' : 'lazy'}
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
        className={`${className} transition-opacity duration-500 ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
};

interface EditorialVisualProps {
  variant: string;
  aspect?: 'card' | 'tall' | 'wide';
  dark?: boolean;
  className?: string;
}

const PALETTES: Record<string, { bg: string; stroke: string; accent: string }> = {
  ai: { bg: 'from-[#091A3E] via-[#0F2A63] to-[#0C3B8A]', stroke: '#60A5FA', accent: '#93C5FD' },
  dx: { bg: 'from-[#0B1F4D] via-[#133375] to-[#1D4ED8]', stroke: '#93C5FD', accent: '#BFDBFE' },
  city: { bg: 'from-[#071936] via-[#0E2E61] to-[#164E8A]', stroke: '#7DD3FC', accent: '#BAE6FD' },
  cyber: { bg: 'from-[#06132E] via-[#0D214A] to-[#153168]', stroke: '#60A5FA', accent: '#93C5FD' },
  cloud: { bg: 'from-[#0C214A] via-[#163B7A] to-[#2563EB]', stroke: '#BFDBFE', accent: '#DBEAFE' },
  biometrics: { bg: 'from-[#071633] via-[#10295B] to-[#1B428C]', stroke: '#7DD3FC', accent: '#E0F2FE' },
  data: { bg: 'from-[#081A3D] via-[#11316E] to-[#1E4EB0]', stroke: '#93C5FD', accent: '#CBD5E1' },
  enterprise: { bg: 'from-[#0B1E42] via-[#163366] to-[#234B8F]', stroke: '#93C5FD', accent: '#E2E8F0' },
  gov: { bg: 'from-[#071838] via-[#0E2D63] to-[#174182]', stroke: '#93C5FD', accent: '#DBEAFE' },
  banking: { bg: 'from-[#06142E] via-[#0E2754] to-[#183C7A]', stroke: '#7DD3FC', accent: '#BFDBFE' },
  telecom: { bg: 'from-[#081D42] via-[#123774] to-[#1B53AD]', stroke: '#93C5FD', accent: '#E0F2FE' },
  manufacturing: { bg: 'from-[#0A1933] via-[#142D57] to-[#1F447A]', stroke: '#7DD3FC', accent: '#CBD5E1' },
  transport: { bg: 'from-[#071B3D] via-[#103063] to-[#184B94]', stroke: '#93C5FD', accent: '#DBEAFE' },
  healthcare: { bg: 'from-[#091E3E] via-[#123564] to-[#1D528C]', stroke: '#7DD3FC', accent: '#E0F2FE' },
  education: { bg: 'from-[#0B1C3D] via-[#153166] to-[#204B96]', stroke: '#93C5FD', accent: '#DBEAFE' },
  energy: { bg: 'from-[#061A35] via-[#0D3059] to-[#144B7D]', stroke: '#7DD3FC', accent: '#BAE6FD' },
  'case-transit': { bg: 'from-[#071633] via-[#0E295E] to-[#164292]', stroke: '#93C5FD', accent: '#DBEAFE' },
  'case-banking': { bg: 'from-[#06132B] via-[#0E2552] to-[#1A3F80]', stroke: '#7DD3FC', accent: '#E0F2FE' },
  'case-factory': { bg: 'from-[#0A1B38] via-[#143060] to-[#1E4787]', stroke: '#93C5FD', accent: '#CBD5E1' },
  'news-ai': { bg: 'from-[#091B40] via-[#11306E] to-[#1C4DA8]', stroke: '#93C5FD', accent: '#E0F2FE' },
  'news-hub': { bg: 'from-[#0B1E45] via-[#153675] to-[#2152A8]', stroke: '#BFDBFE', accent: '#DBEAFE' },
  'news-city': { bg: 'from-[#071936] via-[#0E2C5E] to-[#17468C]', stroke: '#7DD3FC', accent: '#BAE6FD' },
  'news-green': { bg: 'from-[#061B36] via-[#0E3357] to-[#17517C]', stroke: '#7DD3FC', accent: '#CCFBF1' },
};

const ICON_MAP: Record<string, React.FC<{ className?: string; strokeWidth?: number }>> = {
  ai: Cpu,
  dx: Layers,
  city: Building2,
  cyber: ShieldCheck,
  cloud: Cloud,
  biometrics: Fingerprint,
  data: Database,
  enterprise: Activity,
  gov: Landmark,
  banking: Landmark,
  telecom: Radio,
  manufacturing: Factory,
  transport: TrainFront,
  healthcare: Activity,
  education: GraduationCap,
  energy: Zap,
  'case-transit': TrainFront,
  'case-banking': Landmark,
  'case-factory': Factory,
  'news-ai': Cpu,
  'news-hub': Building2,
  'news-city': TrainFront,
  'news-green': Leaf,
};

export const EditorialVisual: React.FC<EditorialVisualProps> = ({
  variant,
  className = '',
}) => {
  const palette = PALETTES[variant] || PALETTES.ai;
  const Icon = ICON_MAP[variant] || Layers;

  // Deterministic geometric seed from variant string
  const seed = variant.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  const cx = 62 + (seed % 18);
  const cy = 44 + (seed % 16);
  const rotation = (seed % 4) * 15;

  return (
    <div
      className={`relative w-full h-full overflow-hidden bg-gradient-to-br ${palette.bg} ${className}`}
      aria-hidden="true"
    >
      {/* Architectural drafting grid & precision vector geometry */}
      <svg
        className="absolute inset-0 w-full h-full opacity-35 transition-transform duration-700 ease-out group-hover:scale-105"
        viewBox="0 0 400 260"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <defs>
          <pattern
            id={`grid-${variant}`}
            width="40"
            height="40"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 40 0 L 0 0 0 40"
              fill="none"
              stroke={palette.stroke}
              strokeOpacity="0.22"
              strokeWidth="0.6"
            />
          </pattern>
        </defs>
        <rect width="400" height="260" fill={`url(#grid-${variant})`} />

        <g transform={`rotate(${rotation} ${cx * 4} ${cy * 2.5})`}>
          <circle
            cx={cx * 4}
            cy={cy * 2.4}
            r="92"
            stroke={palette.stroke}
            strokeOpacity="0.45"
            strokeWidth="1"
          />
          <circle
            cx={cx * 4}
            cy={cy * 2.4}
            r="142"
            stroke={palette.accent}
            strokeOpacity="0.25"
            strokeWidth="0.8"
            strokeDasharray="4 6"
          />
          <line
            x1="0"
            y1={cy * 2.4}
            x2="400"
            y2={cy * 2.4}
            stroke={palette.stroke}
            strokeOpacity="0.35"
            strokeWidth="0.8"
          />
          <line
            x1={cx * 4}
            y1="0"
            x2={cx * 4}
            y2="260"
            stroke={palette.stroke}
            strokeOpacity="0.35"
            strokeWidth="0.8"
          />
        </g>

        {/* Secondary geometric nodes */}
        <polyline
          points={`24,${185 - (seed % 30)} ${120 + (seed % 40)},${130 - (seed % 20)} ${240 + (seed % 30)},${155 - (seed % 35)} 376,${80 + (seed % 30)}`}
          stroke={palette.accent}
          strokeOpacity="0.5"
          strokeWidth="1.2"
        />
        <circle
          cx={120 + (seed % 40)}
          cy={130 - (seed % 20)}
          r="3.2"
          fill={palette.accent}
          fillOpacity="0.8"
        />
        <circle
          cx={240 + (seed % 30)}
          cy={155 - (seed % 35)}
          r="3.2"
          fill={palette.accent}
          fillOpacity="0.8"
        />
        <rect
          x="26"
          y="24"
          width={70 + (seed % 30)}
          height="2"
          fill={palette.accent}
          fillOpacity="0.45"
        />
      </svg>

      {/* Subtle top-right architectural emblem */}
      <div className="absolute top-5 right-5 text-blue-100/75 transition-transform duration-500 group-hover:scale-105">
        <Icon className="w-7 h-7" strokeWidth={1.35} />
      </div>

      {/* Soft optical vignette for depth */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#06132E]/75 via-transparent to-transparent" />
    </div>
  );
};
