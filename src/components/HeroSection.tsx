import { useEffect, useState } from 'react';
import { ArrowDownRight, Compass, ShieldCheck } from 'lucide-react';
import { SHOWROOM_ASSETS } from '../data/showroomData';

interface HeroSectionProps {
  onConfigureClick: () => void;
  onExploreCampaignsClick: () => void;
}

interface TelemetryItem {
  label: string;
  target: number;
  decimals?: number;
  suffix: string;
  detail: string;
}

const TELEMETRY_METRICS: TelemetryItem[] = [
  {
    label: 'All-Terrain Torque',
    target: 627,
    suffix: ' lb-ft',
    detail: 'Twin-turbo V8 mild-hybrid output',
  },
  {
    label: 'Hybrid Range',
    target: 610,
    suffix: ' mi',
    detail: 'Combined grand-touring autonomy',
  },
  {
    label: 'Acoustic Cabin Rating',
    target: 51,
    suffix: ' dBA',
    detail: 'Measured at 70 mph cruising speed',
  },
  {
    label: 'Ground Clearance',
    target: 10.6,
    decimals: 1,
    suffix: ' in',
    detail: 'Adjustable expedition air height',
  },
];

function useCountUp(target: number, decimals = 0, durationMs = 1150) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setValue(target);
      return;
    }

    let rafId = 0;
    const start = performance.now();

    const step = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / durationMs, 1);
      // Cubic ease-out
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(target * eased);
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [target, durationMs]);

  return decimals > 0 ? value.toFixed(decimals) : Math.round(value).toString();
}

function TelemetryStat({ item }: { item: TelemetryItem }) {
  const animated = useCountUp(item.target, item.decimals ?? 0);

  return (
    <div className="px-5 py-5 sm:px-6 flex flex-col justify-between gap-1.5">
      <span className="text-xs font-medium text-[#A9B2C0] tracking-wide">
        {item.label}
      </span>
      <div className="font-display text-2xl sm:text-3xl font-semibold text-white tabular-nums tracking-tight">
        {animated}
        <span className="text-[#D4AF37] text-base sm:text-lg font-medium ml-0.5">
          {item.suffix}
        </span>
      </div>
      <span className="text-xs text-[#818B9B]">{item.detail}</span>
    </div>
  );
}

export function HeroSection({
  onConfigureClick,
  onExploreCampaignsClick,
}: HeroSectionProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="showcase"
      className="relative min-h-[100svh] w-full flex flex-col justify-between overflow-hidden bg-[#090B10]"
    >
      {/* Full-bleed edge-to-edge luxury off-road SUV background */}
      <div className="absolute inset-0 z-0">
        {!imageError ? (
          <img
            src={SHOWROOM_ASSETS.heroOffroader}
            alt="Obsidian black luxury off-road SUV parked on wet volcanic basalt overlooking misty alpine peaks at twilight"
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="w-full h-full object-cover object-[68%_center] sm:object-center scale-[1.01]"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-[#131823] via-[#090B10] to-[#1A1610] flex items-center justify-center">
            <Compass className="w-16 h-16 text-[#D4AF37]/30" />
          </div>
        )}

        {/* Measured scrims ensuring crisp >=4.5:1 contrast over twilight sky */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#090B10]/92 via-[#090B10]/58 to-[#090B10]/20"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#090B10] via-transparent to-[#090B10]/65"
          aria-hidden="true"
        />
      </div>

      {/* Main focal copy aligned left in the atmospheric negative space */}
      <div className="relative z-10 flex-1 flex items-center max-w-7xl w-full mx-auto px-4 sm:px-6 pt-36 pb-12 sm:pt-40 sm:pb-16">
        <div className="max-w-2xl">
          <p className="text-xs sm:text-sm font-medium text-[#D4AF37] tracking-[0.06em] mb-4 flex items-center gap-2">
            <span>2027 Flagship Collection</span>
            <span className="text-white/30" aria-hidden="true">
              ·
            </span>
            <span className="text-[#C9D1DC]">Off-Roaders &amp; Executive Tourers</span>
          </p>

          <h1
            className="font-display font-semibold text-white tracking-[-0.025em] leading-[1.06] mb-6"
            style={{
              fontSize: 'clamp(2.5rem, 5vw, 4.25rem)',
              textWrap: 'balance',
            }}
          >
            Built for unmarked terrain. Tailored for silent arrival.
          </h1>

          <p className="text-base sm:text-lg text-[#C9D1DC] leading-relaxed max-w-xl mb-9">
            Discover bespoke body-on-frame luxury SUVs and transcontinental executive grand tourers—available through private partner allocations with transparent financing terms.
          </p>

          {/* Dual Glassmorphic CTAs */}
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onConfigureClick}
              className="group inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl text-sm font-semibold bg-[#D4AF37] text-[#090B10] hover:bg-[#E5C65C] active:scale-[0.99] transition-all duration-200 shadow-[0_10px_30px_rgba(212,175,55,0.22)] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5C65C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#090B10]"
            >
              <span>Configure &amp; Price</span>
              <ArrowDownRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </button>

            <button
              type="button"
              onClick={onExploreCampaignsClick}
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl text-sm font-medium text-white bg-white/[0.08] hover:bg-white/[0.14] border border-white/20 backdrop-blur-xl active:scale-[0.99] transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#090B10]"
            >
              <span>Explore Ad Campaigns</span>
            </button>
          </div>
        </div>
      </div>

      {/* Full-width Telemetry Strip anchored cleanly below hero split */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 pb-8 sm:pb-10">
        <div className="glass-panel rounded-2xl overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.5)]">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 divide-x-0 sm:divide-x divide-white/[0.08]">
            {TELEMETRY_METRICS.map((item) => (
              <TelemetryStat key={item.label} item={item} />
            ))}
          </div>
          <div className="px-5 sm:px-6 py-2.5 border-t border-white/[0.07] bg-white/[0.015] flex flex-wrap items-center justify-between gap-2 text-xs text-[#8D96A5]">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#D4AF37]" />
              Certified showroom specifications across the 2027 Monolith, Sovereign, and Aurelia range
            </span>
            <span className="font-mono-tabular text-[#A9B2C0]">
              Winter 2027 Allocation
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
