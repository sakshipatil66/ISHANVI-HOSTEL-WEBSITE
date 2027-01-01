import React from 'react';
import type { LucideIcon } from 'lucide-react';

export type ArchitecturalMotif = 'arch' | 'pillars' | 'grid' | 'horizon' | 'compass';

interface BrandedArchitecturalPanelProps {
  motif?: ArchitecturalMotif;
  kicker?: string;
  title?: string;
  subtitle?: string;
  footnote?: string;
  Icon?: LucideIcon;
  tone?: 'emerald' | 'deep' | 'ivory';
  align?: 'center' | 'left';
  compact?: boolean;
  className?: string;
}

const ArchitecturalSvgMotif: React.FC<{
  motif: ArchitecturalMotif;
  strokeColor: string;
}> = ({ motif, strokeColor }) => {
  switch (motif) {
    case 'arch':
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 600 400"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 w-full h-full pointer-events-none select-none"
        >
          {/* Double concentric architectural archway */}
          <path
            d="M150 400 L150 185 A150 150 0 0 1 450 185 L450 400"
            fill="none"
            stroke={strokeColor}
            strokeWidth="1.25"
            opacity="0.32"
          />
          <path
            d="M178 400 L178 190 A122 122 0 0 1 422 190 L422 400"
            fill="none"
            stroke={strokeColor}
            strokeWidth="0.8"
            opacity="0.22"
          />
          <path
            d="M206 400 L206 196 A94 94 0 0 1 394 196 L394 400"
            fill="none"
            stroke={strokeColor}
            strokeWidth="0.6"
            strokeDasharray="4 6"
            opacity="0.18"
          />
          {/* Keystone diamond */}
          <polygon
            points="300,24 307,35 300,46 293,35"
            fill="none"
            stroke={strokeColor}
            strokeWidth="1"
            opacity="0.45"
          />
          {/* Base horizon & vertical drafting lines */}
          <line x1="40" y1="355" x2="560" y2="355" stroke={strokeColor} strokeWidth="0.7" opacity="0.2" />
          <line x1="90" y1="40" x2="90" y2="375" stroke={strokeColor} strokeWidth="0.6" opacity="0.12" />
          <line x1="510" y1="40" x2="510" y2="375" stroke={strokeColor} strokeWidth="0.6" opacity="0.12" />
          <line x1="300" y1="0" x2="300" y2="24" stroke={strokeColor} strokeWidth="0.6" opacity="0.2" />
        </svg>
      );
    case 'pillars':
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 600 400"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 w-full h-full pointer-events-none select-none"
        >
          {/* Twin colonnade elevation representing shared living */}
          <line x1="50" y1="68" x2="550" y2="68" stroke={strokeColor} strokeWidth="1.2" opacity="0.28" />
          <line x1="50" y1="80" x2="550" y2="80" stroke={strokeColor} strokeWidth="0.7" opacity="0.2" />
          <line x1="50" y1="336" x2="550" y2="336" stroke={strokeColor} strokeWidth="1.2" opacity="0.28" />
          <line x1="35" y1="348" x2="565" y2="348" stroke={strokeColor} strokeWidth="0.7" opacity="0.18" />
          {[115, 225, 375, 485].map((x) => (
            <g key={x} opacity="0.26">
              <rect x={x - 16} y="80" width="32" height="256" fill="none" stroke={strokeColor} strokeWidth="0.9" />
              <line x1={x - 6} y1="90" x2={x - 6} y2="326" stroke={strokeColor} strokeWidth="0.5" opacity="0.7" />
              <line x1={x + 6} y1="90" x2={x + 6} y2="326" stroke={strokeColor} strokeWidth="0.5" opacity="0.7" />
            </g>
          ))}
          <path
            d="M250 336 L250 180 A50 50 0 0 1 350 180 L350 336"
            fill="none"
            stroke={strokeColor}
            strokeWidth="1.1"
            opacity="0.32"
          />
          <circle cx="300" cy="180" r="18" fill="none" stroke={strokeColor} strokeWidth="0.8" opacity="0.24" />
        </svg>
      );
    case 'grid':
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 600 400"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 w-full h-full pointer-events-none select-none"
        >
          {/* Architectural drafting grid & framed aperture */}
          {[80, 160, 240, 320].map((y) => (
            <line key={`h-${y}`} x1="0" y1={y} x2="600" y2={y} stroke={strokeColor} strokeWidth="0.5" opacity="0.11" />
          ))}
          {[100, 200, 300, 400, 500].map((x) => (
            <line key={`v-${x}`} x1={x} y1="0" x2={x} y2="400" stroke={strokeColor} strokeWidth="0.5" opacity="0.11" />
          ))}
          <rect x="64" y="48" width="472" height="304" rx="8" fill="none" stroke={strokeColor} strokeWidth="1" opacity="0.28" />
          <rect x="82" y="66" width="436" height="268" rx="4" fill="none" stroke={strokeColor} strokeWidth="0.7" strokeDasharray="3 5" opacity="0.2" />
          <line x1="64" y1="352" x2="170" y2="246" stroke={strokeColor} strokeWidth="0.6" opacity="0.16" />
          <line x1="536" y1="48" x2="430" y2="154" stroke={strokeColor} strokeWidth="0.6" opacity="0.16" />
          <rect x="260" y="160" width="80" height="80" transform="rotate(45 300 200)" fill="none" stroke={strokeColor} strokeWidth="0.9" opacity="0.25" />
        </svg>
      );
    case 'horizon':
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 600 400"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 w-full h-full pointer-events-none select-none"
        >
          {/* Rising sun horizon motif echoing the ISHANVI emblem */}
          <line x1="0" y1="268" x2="600" y2="268" stroke={strokeColor} strokeWidth="1" opacity="0.28" />
          <line x1="60" y1="286" x2="540" y2="286" stroke={strokeColor} strokeWidth="0.6" opacity="0.18" />
          <line x1="120" y1="304" x2="480" y2="304" stroke={strokeColor} strokeWidth="0.5" opacity="0.13" />
          <path d="M160 268 A140 140 0 0 1 440 268" fill="none" stroke={strokeColor} strokeWidth="1.2" opacity="0.3" />
          <path d="M205 268 A95 95 0 0 1 395 268" fill="none" stroke={strokeColor} strokeWidth="0.8" opacity="0.22" />
          <path d="M250 268 A50 50 0 0 1 350 268" fill="none" stroke={strokeColor} strokeWidth="0.7" strokeDasharray="3 4" opacity="0.2" />
          {/* Gentle hillside contour arcs */}
          <path d="M0 326 Q170 250 320 315 T600 296" fill="none" stroke={strokeColor} strokeWidth="0.8" opacity="0.16" />
          <path d="M0 356 Q220 292 410 344 T600 328" fill="none" stroke={strokeColor} strokeWidth="0.6" opacity="0.12" />
        </svg>
      );
    case 'compass':
    default:
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 600 400"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 w-full h-full pointer-events-none select-none"
        >
          {/* Concentric astrolabe / residence crest rings */}
          <circle cx="300" cy="200" r="168" fill="none" stroke={strokeColor} strokeWidth="0.7" opacity="0.16" />
          <circle cx="300" cy="200" r="134" fill="none" stroke={strokeColor} strokeWidth="1.1" opacity="0.28" />
          <circle cx="300" cy="200" r="102" fill="none" stroke={strokeColor} strokeWidth="0.6" strokeDasharray="4 6" opacity="0.2" />
          <line x1="300" y1="16" x2="300" y2="384" stroke={strokeColor} strokeWidth="0.6" opacity="0.14" />
          <line x1="90" y1="200" x2="510" y2="200" stroke={strokeColor} strokeWidth="0.6" opacity="0.14" />
          <polygon points="300,52 308,66 300,80 292,66" fill="none" stroke={strokeColor} strokeWidth="0.9" opacity="0.35" />
          <polygon points="300,320 308,334 300,348 292,334" fill="none" stroke={strokeColor} strokeWidth="0.9" opacity="0.35" />
          <polygon points="152,200 166,192 180,200 166,208" fill="none" stroke={strokeColor} strokeWidth="0.9" opacity="0.3" />
          <polygon points="420,200 434,192 448,200 434,208" fill="none" stroke={strokeColor} strokeWidth="0.9" opacity="0.3" />
        </svg>
      );
  }
};

/**
 * Reusable branded emerald-and-gold architectural canvas for framed media slots
 * where authentic on-site photography is awaiting walkthrough capture.
 */
export const BrandedArchitecturalPanel: React.FC<BrandedArchitecturalPanelProps> = ({
  motif = 'arch',
  kicker,
  title,
  subtitle,
  footnote,
  Icon,
  tone = 'emerald',
  align = 'center',
  compact = false,
  className = '',
}) => {
  const isIvory = tone === 'ivory';
  const bgClass = isIvory
    ? 'bg-gradient-to-br from-[#FDFBF7] via-[#F5EFE2] to-[#EAE0CA] text-[#102A1C]'
    : tone === 'deep'
      ? 'bg-gradient-to-br from-[#04110A] via-[#0B2216] to-[#06150C] text-white'
      : 'bg-gradient-to-br from-[#071A10] via-[#102A1C] to-[#173A27] text-white';

  const strokeColor = isIvory ? '#8C6D2D' : '#DFB76C';
  const glowStyle = isIvory
    ? 'radial-gradient(ellipse 64% 58% at 50% 42%, rgba(197,160,89,0.22), transparent 72%)'
    : 'radial-gradient(ellipse 62% 54% at 50% 42%, rgba(223,183,108,0.18), transparent 72%)';

  const hasText = Boolean(kicker || title || subtitle || footnote || Icon);

  return (
    <div
      className={`relative w-full h-full overflow-hidden flex flex-col justify-center ${
        align === 'left' ? 'items-start text-left' : 'items-center text-center'
      } ${bgClass} ${compact ? 'p-3.5 sm:p-4' : 'p-5 sm:p-6'} ${className}`}
    >
      {/* Subtle architectural linework & brass glow */}
      <div aria-hidden="true" style={{ background: glowStyle }} className="absolute inset-0 pointer-events-none" />
      <ArchitecturalSvgMotif motif={motif} strokeColor={strokeColor} />

      {/* Crisp inner hairline corner frame */}
      <span
        aria-hidden="true"
        className={`absolute inset-2.5 sm:inset-3 rounded-[inherit] border pointer-events-none ${
          isIvory ? 'border-[#8C6D2D]/20' : 'border-[#DFB76C]/22'
        }`}
      />

      {hasText && (
        <div
          className={`relative z-10 flex flex-col ${
            align === 'left' ? 'items-start' : 'items-center'
          } ${compact ? 'gap-1.5 max-w-[92%]' : 'gap-2 max-w-[88%]'}`}
        >
          {Icon && (
            <div
              className={`${
                compact ? 'w-8 h-8 rounded-lg' : 'w-11 h-11 sm:w-12 sm:h-12 rounded-2xl'
              } border flex items-center justify-center shadow-sm ${
                isIvory
                  ? 'bg-white/80 border-[#C5A059]/40 text-[#856626]'
                  : 'bg-[#07170E]/75 border-[#DFB76C]/45 text-[#DFB76C]'
              }`}
            >
              <Icon className={compact ? 'w-4 h-4' : 'w-5 h-5 sm:w-6 sm:h-6'} aria-hidden="true" />
            </div>
          )}

          {kicker && (
            <span
              className={`font-sans font-bold uppercase tracking-[0.16em] leading-tight ${
                compact ? 'text-[10px]' : 'text-[10px] sm:text-[11px]'
              } ${isIvory ? 'text-[#856626]' : 'text-[#DFB76C]'}`}
            >
              {kicker}
            </span>
          )}

          {title && (
            <p
              className={`font-serif font-bold leading-snug tracking-[-0.01em] ${
                compact ? 'text-sm sm:text-base' : 'text-base sm:text-lg lg:text-xl'
              } ${isIvory ? 'text-[#102A1C]' : 'text-[#FDFBF7]'}`}
            >
              {title}
            </p>
          )}

          {!compact && (title || subtitle) && (
            <span
              aria-hidden="true"
              className={`h-px w-10 ${isIvory ? 'bg-[#C5A059]/55' : 'bg-[#DFB76C]/50'}`}
            />
          )}

          {subtitle && (
            <p
              className={`font-sans leading-relaxed ${
                compact ? 'text-[10.5px]' : 'text-[11px] sm:text-xs'
              } ${isIvory ? 'text-[#4A5568]' : 'text-[#EAE3D2]/85'}`}
            >
              {subtitle}
            </p>
          )}

          {footnote && (
            <span
              className={`font-sans text-[10px] uppercase tracking-[0.12em] mt-0.5 ${
                isIvory ? 'text-[#64748B]' : 'text-[#DFB76C]/80'
              }`}
            >
              {footnote}
            </span>
          )}
        </div>
      )}
    </div>
  );
};

interface BrandedArchitecturalBackdropProps {
  tone?: 'emerald' | 'ivory' | 'warm-ivory';
  motif?: 'grid' | 'arch' | 'compass';
  className?: string;
}

/**
 * Pure CSS/SVG architectural backdrop replacing synthetic background photography
 * across Homepage bands while maintaining atmospheric depth and readability.
 */
export const BrandedArchitecturalBackdrop: React.FC<BrandedArchitecturalBackdropProps> = ({
  tone = 'emerald',
  motif = 'grid',
  className = '',
}) => {
  const isEmerald = tone === 'emerald';
  const strokeColor = isEmerald ? '#DFB76C' : '#A8833E';
  const glowGradient = isEmerald
    ? 'radial-gradient(ellipse 64% 52% at 50% 42%, rgba(223,183,108,0.11), transparent 72%)'
    : tone === 'warm-ivory'
      ? 'radial-gradient(ellipse 68% 55% at 50% 35%, rgba(197,160,89,0.14), transparent 72%)'
      : 'radial-gradient(ellipse 62% 50% at 50% 40%, rgba(197,160,89,0.09), transparent 72%)';

  return (
    <div
      aria-hidden="true"
      className={`absolute inset-0 m-0! overflow-hidden pointer-events-none select-none z-0 ${className}`}
    >
      <div style={{ background: glowGradient }} className="absolute inset-0" />
      <div className={isEmerald ? 'opacity-[0.55]' : 'opacity-[0.22]'}>
        <ArchitecturalSvgMotif motif={motif} strokeColor={strokeColor} />
      </div>
    </div>
  );
};

interface HeroArchitecturalCanvasProps {
  variant: 'hero-sanctuary' | 'hero-atelier' | 'hero-beacon';
}

/**
 * Distinct full-bleed emerald-and-gold architectural canvases for Hero slides
 * 1, 3, and 4. Designed with left-heavy readability so foreground Hero copy
 * remains crisp while right-side architectural compositions balance desktop frames.
 */
export const HeroArchitecturalCanvas: React.FC<HeroArchitecturalCanvasProps> = ({
  variant,
}) => {
  if (variant === 'hero-sanctuary') {
    return (
      <div className="relative w-full h-full bg-gradient-to-br from-[#04110A] via-[#0B2316] to-[#133322] overflow-hidden select-none">
        {/* Warm antique brass key light on the right architectural focal area */}
        <div
          aria-hidden="true"
          style={{
            background:
              'radial-gradient(ellipse 52% 68% at 76% 48%, rgba(223,183,108,0.22), rgba(20,51,34,0.18) 54%, transparent 78%)',
          }}
          className="absolute inset-0"
        />
        <div
          aria-hidden="true"
          style={{
            background:
              'radial-gradient(ellipse 46% 52% at 14% 88%, rgba(197,160,89,0.12), transparent 70%)',
          }}
          className="absolute inset-0"
        />

        {/* Grand sanctuary archway elevation (desktop focal composition) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 600"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 w-full h-full pointer-events-none"
        >
          {/* Drafting horizon rules */}
          <line x1="0" y1="502" x2="1440" y2="502" stroke="#DFB76C" strokeWidth="0.8" opacity="0.22" />
          <line x1="0" y1="96" x2="1440" y2="96" stroke="#DFB76C" strokeWidth="0.5" opacity="0.1" />
          {/* Grand right-aligned cathedral arch */}
          <path
            d="M845 600 L845 275 A235 235 0 0 1 1315 275 L1315 600"
            fill="rgba(223,183,108,0.035)"
            stroke="#DFB76C"
            strokeWidth="1.5"
            opacity="0.42"
          />
          <path
            d="M885 600 L885 282 A195 195 0 0 1 1275 282 L1275 600"
            fill="none"
            stroke="#DFB76C"
            strokeWidth="0.9"
            opacity="0.28"
          />
          <path
            d="M925 600 L925 290 A155 155 0 0 1 1235 290 L1235 600"
            fill="none"
            stroke="#DFB76C"
            strokeWidth="0.7"
            strokeDasharray="5 7"
            opacity="0.24"
          />
          {/* Subtle sun-crest rays inside arch */}
          <circle cx="1080" cy="240" r="56" fill="none" stroke="#DFB76C" strokeWidth="1" opacity="0.32" />
          <circle cx="1080" cy="240" r="26" fill="rgba(223,183,108,0.12)" stroke="#DFB76C" strokeWidth="0.9" opacity="0.42" />
          <polygon points="1080,148 1087,164 1080,180 1073,164" fill="#DFB76C" opacity="0.32" />
          {/* Fluted side pilasters */}
          <line x1="795" y1="96" x2="795" y2="540" stroke="#DFB76C" strokeWidth="0.7" opacity="0.16" />
          <line x1="812" y1="96" x2="812" y2="540" stroke="#DFB76C" strokeWidth="0.5" opacity="0.12" />
          <line x1="1348" y1="96" x2="1348" y2="540" stroke="#DFB76C" strokeWidth="0.5" opacity="0.12" />
          <line x1="1365" y1="96" x2="1365" y2="540" stroke="#DFB76C" strokeWidth="0.7" opacity="0.16" />
        </svg>

        {/* Right-side asymmetrical architectural monogram medallion (desktop/tablet) */}
        <div
          aria-hidden="true"
          className="hidden md:flex absolute right-[7%] lg:right-[10%] xl:right-[12%] top-1/2 -translate-y-1/2 flex-col items-center text-center pointer-events-none"
        >
          <span className="font-sans text-[10px] font-bold uppercase tracking-[0.28em] text-[#DFB76C]/85 mb-2.5">
            Ambegaon Bk · Pune
          </span>
          <div className="relative p-1.5 rounded-t-full rounded-b-2xl border border-[#DFB76C]/35 bg-[#06150C]/35 backdrop-blur-xs shadow-[0_28px_68px_rgba(0,0,0,0.52)]">
            <div className="px-8 py-8 rounded-t-full rounded-b-xl border border-[#DFB76C]/28 bg-gradient-to-b from-[#0C2618]/80 via-[#081A10]/86 to-[#05120A]/92 flex flex-col items-center gap-2.5 min-w-[230px] lg:min-w-[265px]">
              <span className="font-sans text-[9.5px] font-semibold uppercase tracking-[0.26em] text-[#DFB76C]/75">
                Student &amp; Pro Living
              </span>
              <span className="font-serif text-3xl lg:text-[2.6rem] leading-none font-bold tracking-[0.14em] text-[#DFB76C]">
                ISHANVI
              </span>
              <span className="h-px w-20 bg-gradient-to-r from-transparent via-[#DFB76C]/85 to-transparent my-0.5" />
              <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.22em] text-[#FDFBF7]/90">
                Hostel &amp; Accommodation
              </span>
              <span className="font-serif italic text-xs text-[#DFB76C]/90">
                Near ISMS Sankalp
              </span>
              <div className="mt-2 pt-2.5 border-t border-[#DFB76C]/22 w-full flex items-center justify-center gap-2 text-[9.5px] uppercase tracking-[0.16em] text-[#EAE3D2]/75">
                <span>Single</span>
                <span aria-hidden="true">·</span>
                <span>Double</span>
                <span aria-hidden="true">·</span>
                <span>Premium</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'hero-atelier') {
    return (
      <div className="relative w-full h-full bg-gradient-to-br from-[#06180F] via-[#0F2A1C] to-[#081910] overflow-hidden select-none">
        <div
          aria-hidden="true"
          style={{
            background:
              'radial-gradient(ellipse 56% 64% at 72% 45%, rgba(223,183,108,0.2), transparent 72%)',
          }}
          className="absolute inset-0"
        />
        <div
          aria-hidden="true"
          style={{
            background:
              'linear-gradient(125deg, rgba(223,183,108,0.06) 0%, transparent 45%, rgba(223,183,108,0.08) 100%)',
          }}
          className="absolute inset-0"
        />

        {/* Architectural triad colonnade representing Single, Double & Premium rooms */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 600"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 w-full h-full pointer-events-none"
        >
          {/* Blueprint subtle grid */}
          {[120, 240, 360, 480].map((y) => (
            <line key={`g-y-${y}`} x1="0" y1={y} x2="1440" y2={y} stroke="#DFB76C" strokeWidth="0.45" opacity="0.09" />
          ))}
          {[720, 880, 1040, 1200, 1360].map((x) => (
            <line key={`g-x-${x}`} x1={x} y1="0" x2={x} y2="600" stroke="#DFB76C" strokeWidth="0.45" opacity="0.09" />
          ))}
          {/* Three arched portals on the right */}
          {[
            { cx: 880, r: 58, top: 220 },
            { cx: 1055, r: 70, top: 185 },
            { cx: 1230, r: 58, top: 220 },
          ].map(({ cx, r, top }, idx) => (
            <g key={cx}>
              <path
                d={`M${cx - r} 480 L${cx - r} ${top} A${r} ${r} 0 0 1 ${cx + r} ${top} L${cx + r} 480`}
                fill="rgba(223,183,108,0.04)"
                stroke="#DFB76C"
                strokeWidth={idx === 1 ? '1.5' : '1'}
                opacity={idx === 1 ? '0.45' : '0.32'}
              />
              <path
                d={`M${cx - r + 14} 480 L${cx - r + 14} ${top + 6} A${r - 14} ${r - 14} 0 0 1 ${cx + r - 14} ${top + 6} L${cx + r - 14} 480`}
                fill="none"
                stroke="#DFB76C"
                strokeWidth="0.6"
                opacity="0.22"
              />
              <circle cx={cx} cy={top} r="5" fill="#DFB76C" opacity="0.32" />
            </g>
          ))}
          <line x1="760" y1="480" x2="1355" y2="480" stroke="#DFB76C" strokeWidth="1.2" opacity="0.3" />
          <line x1="785" y1="496" x2="1330" y2="496" stroke="#DFB76C" strokeWidth="0.6" opacity="0.18" />
        </svg>

        {/* Room-category typography anchored cleanly inside the portals above bottom scrim */}
        <div
          aria-hidden="true"
          className="hidden lg:grid grid-cols-3 gap-8 absolute right-[7%] xl:right-[9%] bottom-[29%] w-[440px] xl:w-[490px] text-center pointer-events-none"
        >
          {[
            { num: '01', name: 'Single', note: 'Privacy' },
            { num: '02', name: 'Double', note: 'Sharing' },
            { num: '03', name: 'Premium', note: 'Spacious' },
          ].map((item) => (
            <div key={item.num} className="space-y-1 drop-shadow-[0_2px_10px_rgba(0,0,0,0.55)]">
              <span className="font-mono text-[11px] font-semibold tracking-[0.22em] text-[#F1D28E] block">
                {item.num}
              </span>
              <span className="font-serif text-lg font-bold text-[#FFFFFF] block">
                {item.name}
              </span>
              <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.16em] text-[#F1D28E]/95 block">
                {item.note}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // variant === 'hero-beacon' (Slide 4 — distinct concentric compass & golden horizon canvas)
  return (
    <div className="relative w-full h-full bg-gradient-to-tr from-[#040E08] via-[#0B2114] to-[#193A27] overflow-hidden select-none">
      <div
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(circle at 75% 50%, rgba(223,183,108,0.24) 0%, rgba(197,160,89,0.08) 32%, transparent 66%)',
        }}
        className="absolute inset-0"
      />
      <div
        aria-hidden="true"
        style={{
          background:
            'linear-gradient(180deg, rgba(4,14,8,0.35) 0%, transparent 45%, rgba(197,160,89,0.08) 100%)',
        }}
        className="absolute inset-0"
      />

      {/* Concentric astrolabe & brass sunburst geometry (distinct from Slide 1 & Slide 3) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 600"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 w-full h-full pointer-events-none"
      >
        <circle cx="1080" cy="300" r="248" fill="none" stroke="#DFB76C" strokeWidth="0.7" opacity="0.18" />
        <circle cx="1080" cy="300" r="198" fill="none" stroke="#DFB76C" strokeWidth="1.2" opacity="0.34" />
        <circle cx="1080" cy="300" r="148" fill="rgba(223,183,108,0.04)" stroke="#DFB76C" strokeWidth="0.8" strokeDasharray="4 8" opacity="0.28" />
        <circle cx="1080" cy="300" r="102" fill="none" stroke="#DFB76C" strokeWidth="0.7" opacity="0.26" />
        {/* Cardinal brass crosshairs */}
        <line x1="780" y1="300" x2="1380" y2="300" stroke="#DFB76C" strokeWidth="0.6" opacity="0.18" />
        <line x1="1080" y1="24" x2="1080" y2="576" stroke="#DFB76C" strokeWidth="0.6" opacity="0.18" />
        {/* Diagonal precision rays */}
        <line x1="900" y1="120" x2="1260" y2="480" stroke="#DFB76C" strokeWidth="0.5" opacity="0.14" />
        <line x1="1260" y1="120" x2="900" y2="480" stroke="#DFB76C" strokeWidth="0.5" opacity="0.14" />
        {/* Diamond compass markers */}
        <polygon points="1080,88 1089,102 1080,116 1071,102" fill="#DFB76C" opacity="0.42" />
        <polygon points="1080,484 1089,498 1080,512 1071,498" fill="#DFB76C" opacity="0.42" />
        <polygon points="868,300 882,291 896,300 882,309" fill="#DFB76C" opacity="0.34" />
        <polygon points="1264,300 1278,291 1292,300 1278,309" fill="#DFB76C" opacity="0.34" />
      </svg>

      {/* Right-side architectural visit emblem */}
      <div
        aria-hidden="true"
        className="hidden md:flex absolute right-[8%] lg:right-[12%] xl:right-[14%] top-[47%] -translate-y-1/2 w-[232px] h-[232px] lg:w-[260px] lg:h-[260px] rounded-full border border-[#F1D28E]/60 bg-[#06180F]/78 backdrop-blur-xs shadow-[0_24px_60px_rgba(0,0,0,0.52)] flex-col items-center justify-center text-center px-5 gap-1.5 pointer-events-none"
      >
        <span className="font-sans text-[10.5px] font-bold uppercase tracking-[0.22em] text-[#F1D28E]">
          Visit In Person
        </span>
        <span className="font-serif text-[22px] lg:text-[25px] font-bold text-white leading-tight whitespace-nowrap tabular-nums drop-shadow-[0_2px_8px_rgba(0,0,0,0.4)]">
          09:00–20:00
        </span>
        <span className="h-px w-12 bg-[#F1D28E]/70 my-0.5" />
        <span className="font-sans text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#FDFBF7]">
          Monday–Sunday
        </span>
        <span className="font-mono text-[10.5px] font-medium text-[#F1D28E] mt-0.5">
          Pune · 411066
        </span>
      </div>
    </div>
  );
};
