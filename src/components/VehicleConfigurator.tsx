import { useMemo, useState } from 'react';
import { ArrowRight, Check, SlidersHorizontal } from 'lucide-react';
import { PAINT_FINISHES, PaintId, VEHICLES } from '../data/showroomData';

export interface ConfiguredBuildSummary {
  vehicleName: string;
  category: string;
  paintName: string;
  totalPrice: number;
  mode: 'finance' | 'lease';
  termMonths: number;
  downPayment: number;
  tradeIn: number;
  monthlyPayment: number;
  aprLabel: string;
}

interface VehicleConfiguratorProps {
  onReserveBuild: (summary: ConfiguredBuildSummary) => void;
}

const FINANCE_TERMS = [36, 48, 60, 72];
const LEASE_TERMS = [24, 36, 48];

function formatCurrency(value: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(Math.max(0, Math.round(value)));
}

export function VehicleConfigurator({ onReserveBuild }: VehicleConfiguratorProps) {
  const [selectedVehicleId, setSelectedVehicleId] = useState<string>(VEHICLES[0].id);
  const [selectedPaintId, setSelectedPaintId] = useState<PaintId>('obsidian');
  const [mode, setMode] = useState<'finance' | 'lease'>('finance');
  const [financeTerm, setFinanceTerm] = useState<number>(60);
  const [leaseTerm, setLeaseTerm] = useState<number>(36);
  const [downPayment, setDownPayment] = useState<number>(20000);
  const [tradeIn, setTradeIn] = useState<number>(0);
  const [imageError, setImageError] = useState<boolean>(false);

  const vehicle = useMemo(
    () => VEHICLES.find((v) => v.id === selectedVehicleId) ?? VEHICLES[0],
    [selectedVehicleId]
  );

  const paint = useMemo(
    () => PAINT_FINISHES.find((p) => p.id === selectedPaintId) ?? PAINT_FINISHES[0],
    [selectedPaintId]
  );

  const totalMsrp = vehicle.basePrice + paint.priceDelta;
  const maxDownPayment = Math.round((totalMsrp * 0.45) / 1000) * 1000;
  const clampedDown = Math.min(downPayment, maxDownPayment);
  const maxTrade = Math.round((totalMsrp * 0.5) / 1000) * 1000;
  const clampedTrade = Math.min(tradeIn, maxTrade);
  const term = mode === 'finance' ? financeTerm : leaseTerm;

  const calculation = useMemo(() => {
    const netCap = Math.max(totalMsrp - clampedDown - clampedTrade, 0);

    if (mode === 'finance') {
      const apr = vehicle.defaultApr;
      const monthlyRate = apr / 100 / 12;
      const monthlyPayment =
        monthlyRate === 0
          ? netCap / term
          : (netCap * (monthlyRate * Math.pow(1 + monthlyRate, term))) /
            (Math.pow(1 + monthlyRate, term) - 1);
      const totalInterest = Math.max(monthlyPayment * term - netCap, 0);
      return {
        monthlyPayment,
        amountFinanced: netCap,
        secondaryLabel: 'Estimated APR',
        secondaryValue: `${apr.toFixed(1)}%`,
        tertiaryLabel: 'Total Interest',
        tertiaryValue: formatCurrency(totalInterest),
      };
    }

    // Standard luxury lease formula: depreciation + money factor rent charge
    const residualAdjustment = term === 24 ? 0.06 : term === 48 ? -0.07 : 0;
    const residualValue =
      totalMsrp * Math.max(0.42, Math.min(0.72, vehicle.leaseResidualRatio + residualAdjustment));
    const depreciationFee = Math.max(netCap - residualValue, 0) / term;
    const rentCharge = (netCap + residualValue) * vehicle.leaseMoneyFactor;
    const monthlyPayment = depreciationFee + rentCharge;
    const equivalentApr = vehicle.leaseMoneyFactor * 2400;

    return {
      monthlyPayment,
      amountFinanced: netCap,
      secondaryLabel: 'Residual Value',
      secondaryValue: formatCurrency(residualValue),
      tertiaryLabel: 'Implied Rate',
      tertiaryValue: `${equivalentApr.toFixed(2)}%`,
    };
  }, [totalMsrp, clampedDown, clampedTrade, mode, term, vehicle]);

  const handleSelectVehicle = (id: string) => {
    setSelectedVehicleId(id);
    setImageError(false);
  };

  const handleReserve = () => {
    onReserveBuild({
      vehicleName: `${vehicle.year} ${vehicle.name}`,
      category: vehicle.category,
      paintName: paint.name,
      totalPrice: totalMsrp,
      mode,
      termMonths: term,
      downPayment: clampedDown,
      tradeIn: clampedTrade,
      monthlyPayment: Math.round(calculation.monthlyPayment),
      aprLabel:
        mode === 'finance'
          ? `${vehicle.defaultApr.toFixed(1)}% APR`
          : `Lease · ${calculation.tertiaryValue}`,
    });
  };

  const capabilityBars = [
    { label: 'Comfort & Acoustics', value: vehicle.scores.comfort },
    { label: 'Off-Road Capability', value: vehicle.scores.offRoad },
    { label: 'Driver Technology', value: vehicle.scores.technology },
    { label: 'Grand Touring Range', value: vehicle.scores.touring },
  ];

  const downPct = maxDownPayment > 0 ? (clampedDown / maxDownPayment) * 100 : 0;
  const tradePct = maxTrade > 0 ? (clampedTrade / maxTrade) * 100 : 0;

  return (
    <section
      id="configurator"
      className="relative py-20 sm:py-28 bg-[#090B10] border-t border-white/[0.06]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="reveal flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#D4AF37] tracking-[0.06em] mb-3">
              Bespoke Studio &amp; Calculator
            </p>
            <h2
              className="font-display font-semibold text-white tracking-[-0.02em] leading-[1.1]"
              style={{
                fontSize: 'clamp(1.9rem, 3.2vw, 2.9rem)',
                textWrap: 'balance',
              }}
            >
              Configure your vehicle &amp; estimate monthly payments
            </h2>
          </div>

          <p className="text-sm text-[#A9B2C0] max-w-sm leading-relaxed">
            Compare cabin acoustics, expedition geometry, and real-time loan or lease structures across all four signature body styles.
          </p>
        </div>

        {/* 4-Vehicle Selector Tabs */}
        <div
          role="tablist"
          aria-label="Select vehicle model"
          className="reveal grid grid-cols-2 lg:grid-cols-4 gap-2 p-1.5 rounded-2xl bg-[#0F131B] border border-white/[0.08] mb-8"
        >
          {VEHICLES.map((v) => {
            const active = v.id === selectedVehicleId;
            return (
              <button
                key={v.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => handleSelectVehicle(v.id)}
                className={`px-4 py-3 rounded-xl text-left transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
                  active
                    ? 'bg-[#1A202D] text-white shadow-[inset_0_0_0_1px_rgba(212,175,55,0.45)]'
                    : 'text-[#9BA4B3] hover:text-white hover:bg-white/[0.03]'
                }`}
              >
                <div className="text-xs sm:text-sm font-semibold truncate">
                  {v.shortName}
                </div>
                <div className="text-[11px] mt-0.5 flex items-center justify-between gap-2">
                  <span className="truncate opacity-80">{v.name}</span>
                  <span className="font-mono-tabular text-[#D4AF37] shrink-0 hidden sm:inline">
                    {formatCurrency(v.basePrice)}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Main Split: Studio Stage (left 7 cols) + Payment Calculator (right 5 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-7 items-stretch">
          {/* Left Studio Panel */}
          <div className="reveal lg:col-span-7 glass-panel rounded-2xl overflow-hidden flex flex-col">
            {/* Vehicle Visual Stage with instant paint grading */}
            <div className="relative aspect-[16/10] bg-[#080A0F] overflow-hidden">
              {!imageError ? (
                <img
                  key={vehicle.id}
                  src={vehicle.image}
                  alt={`${vehicle.name} finished in ${paint.name}`}
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  style={{ filter: paint.imageFilter }}
                  className="w-full h-full object-cover object-center transition-all duration-500 ease-out"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-[#0C0F16]">
                  <span className="text-sm text-[#9BA4B3]">{vehicle.name}</span>
                </div>
              )}

              {/* Studio paint tonal tint layer */}
              <div
                aria-hidden="true"
                style={{
                  background: paint.overlayGradient,
                  mixBlendMode: paint.overlayBlend,
                  opacity: paint.overlayOpacity,
                }}
                className="absolute inset-0 pointer-events-none transition-all duration-500"
              />

              {/* Subtle colored studio floor reflection glow */}
              <div
                aria-hidden="true"
                style={{
                  background: `radial-gradient(ellipse 65% 22% at 50% 88%, ${paint.floorGlowColor} 0%, transparent 72%)`,
                }}
                className="absolute inset-0 pointer-events-none transition-all duration-500"
              />

              {/* Edge vignette blending into obsidian panel */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0D1119] via-transparent to-[#090B10]/35 pointer-events-none"
              />

              {/* Quiet top-left vehicle title overlay */}
              <div className="absolute top-5 left-5 right-5 flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-xs text-[#D4AF37] font-medium">
                    {vehicle.year} {vehicle.category}
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold text-white tracking-tight">
                    {vehicle.name}
                  </h3>
                </div>
                <div className="text-right">
                  <p className="text-[11px] text-[#A9B2C0]">Configured Total</p>
                  <p className="font-display text-xl sm:text-2xl font-semibold text-white font-mono-tabular">
                    {formatCurrency(totalMsrp)}
                  </p>
                </div>
              </div>

              {/* Active Paint Indicator bottom-left */}
              <div className="absolute bottom-4 left-5 flex items-center gap-2.5 text-xs">
                <span
                  className="w-3.5 h-3.5 rounded-full border shrink-0"
                  style={{
                    backgroundColor: paint.swatchHex,
                    borderColor: paint.swatchRingHex,
                  }}
                />
                <span className="text-white font-medium">{paint.name}</span>
                <span className="text-white/30" aria-hidden="true">
                  ·
                </span>
                <span className="text-[#C9D1DC]">{paint.finishType}</span>
                <span className="text-[#D4AF37] font-mono-tabular">
                  {paint.priceDelta === 0 ? 'Included' : `+${formatCurrency(paint.priceDelta)}`}
                </span>
              </div>
            </div>

            {/* Paint Swatches + Specs + Capability Progress Bars */}
            <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-7">
              {/* Exterior Paint Finish Switcher */}
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-medium text-[#C9D1DC]">
                    Exterior Paint Finish
                  </span>
                  <span className="text-xs text-[#8D96A5]">{paint.finishType}</span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {PAINT_FINISHES.map((swatch) => {
                    const active = swatch.id === selectedPaintId;
                    return (
                      <button
                        key={swatch.id}
                        type="button"
                        onClick={() => setSelectedPaintId(swatch.id)}
                        aria-pressed={active}
                        className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl border text-left transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
                          active
                            ? 'bg-white/[0.08] border-[#D4AF37]/60 text-white'
                            : 'bg-white/[0.025] border-white/[0.08] text-[#A9B2C0] hover:border-white/25 hover:text-white'
                        }`}
                      >
                        <span
                          className="w-6 h-6 rounded-full border shrink-0 flex items-center justify-center shadow-inner"
                          style={{
                            backgroundColor: swatch.swatchHex,
                            borderColor: active ? '#D4AF37' : swatch.swatchRingHex,
                          }}
                        >
                          {active && (
                            <Check
                              className={`w-3 h-3 ${
                                swatch.id === 'alpine' ? 'text-[#090B10]' : 'text-white'
                              }`}
                            />
                          )}
                        </span>
                        <span className="min-w-0">
                          <span className="block text-xs font-medium truncate">
                            {swatch.name}
                          </span>
                          <span className="block text-[11px] font-mono-tabular text-[#8D96A5]">
                            {swatch.priceDelta === 0
                              ? 'Incl.'
                              : `+${formatCurrency(swatch.priceDelta)}`}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Description + Quick Specs Grid */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pt-6 border-t border-white/[0.08]">
                <div className="md:col-span-5 space-y-3">
                  <p className="text-xs font-medium text-[#D4AF37]">
                    {vehicle.powertrain}
                  </p>
                  <p className="text-sm text-[#B8C0CC] leading-relaxed">
                    {vehicle.tagline}
                  </p>
                  <ul className="space-y-1.5 pt-1">
                    {vehicle.highlights.map((h) => (
                      <li
                        key={h}
                        className="text-xs text-[#C9D1DC] flex items-start gap-2"
                      >
                        <Check className="w-3.5 h-3.5 text-[#D4AF37] shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Animated Capability Comparison Bars */}
                <div className="md:col-span-7 space-y-4">
                  <div className="grid grid-cols-3 gap-3 pb-4 border-b border-white/[0.07]">
                    <div>
                      <span className="block text-[11px] text-[#8D96A5]">Torque</span>
                      <span className="font-mono-tabular text-sm font-semibold text-white">
                        {vehicle.telemetry.torque}
                      </span>
                    </div>
                    <div>
                      <span className="block text-[11px] text-[#8D96A5]">Range</span>
                      <span className="font-mono-tabular text-sm font-semibold text-white">
                        {vehicle.telemetry.range}
                      </span>
                    </div>
                    <div>
                      <span className="block text-[11px] text-[#8D96A5]">Clearance</span>
                      <span className="font-mono-tabular text-sm font-semibold text-white">
                        {vehicle.telemetry.clearance}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {capabilityBars.map((bar) => (
                      <div key={bar.label} className="space-y-1.5">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-[#C9D1DC]">{bar.label}</span>
                          <span className="font-mono-tabular text-[#E5C65C]">
                            {bar.value} / 100
                          </span>
                        </div>
                        <div className="h-1.5 w-full rounded-full bg-white/[0.08] overflow-hidden">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-[#9E7D22] via-[#D4AF37] to-[#E5C65C] transition-all duration-700 ease-out"
                            style={{ width: `${bar.value}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Payment Calculator Panel */}
          <div className="reveal lg:col-span-5 glass-panel rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-7">
            <div className="space-y-6">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <SlidersHorizontal className="w-4 h-4 text-[#D4AF37]" />
                  <h3 className="font-display text-lg font-semibold text-white">
                    Payment Estimator
                  </h3>
                </div>
                <span className="text-xs text-[#8D96A5] font-mono-tabular">
                  {vehicle.telemetry.cabinRating} Cabin
                </span>
              </div>

              {/* Finance / Lease Segmented Switch */}
              <div className="grid grid-cols-2 p-1 rounded-xl bg-[#090B10] border border-white/[0.08]">
                <button
                  type="button"
                  onClick={() => setMode('finance')}
                  className={`py-2.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                    mode === 'finance'
                      ? 'bg-[#D4AF37] text-[#090B10]'
                      : 'text-[#A9B2C0] hover:text-white'
                  }`}
                >
                  Loan Finance
                </button>
                <button
                  type="button"
                  onClick={() => setMode('lease')}
                  className={`py-2.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                    mode === 'lease'
                      ? 'bg-[#D4AF37] text-[#090B10]'
                      : 'text-[#A9B2C0] hover:text-white'
                  }`}
                >
                  Executive Lease
                </button>
              </div>

              {/* Headline Monthly Estimate */}
              <div className="py-5 px-5 rounded-xl bg-[#090B10]/80 border border-white/[0.08]">
                <p className="text-xs text-[#A9B2C0] mb-1">
                  Estimated {mode === 'finance' ? 'Monthly Finance' : 'Monthly Lease'} Payment
                </p>
                <div className="flex items-baseline gap-2">
                  <span className="font-display text-4xl sm:text-5xl font-semibold text-white font-mono-tabular tracking-tight">
                    {formatCurrency(calculation.monthlyPayment)}
                  </span>
                  <span className="text-sm text-[#9099A8]">/ month</span>
                </div>
                <p className="text-xs text-[#818B9B] mt-2">
                  {term} months · {paint.name} · Excluding local tax &amp; registration
                </p>
              </div>

              {/* Term Selector */}
              <div>
                <div className="flex items-center justify-between text-xs mb-2.5">
                  <span className="text-[#C9D1DC] font-medium">Term Length</span>
                  <span className="font-mono-tabular text-[#D4AF37]">
                    {term} months
                  </span>
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {(mode === 'finance' ? FINANCE_TERMS : LEASE_TERMS).map((t) => {
                    const active = term === t;
                    return (
                      <button
                        key={t}
                        type="button"
                        onClick={() =>
                          mode === 'finance' ? setFinanceTerm(t) : setLeaseTerm(t)
                        }
                        className={`py-2 rounded-lg text-xs font-mono-tabular font-medium border transition-colors cursor-pointer ${
                          active
                            ? 'bg-white/[0.1] border-[#D4AF37]/60 text-white'
                            : 'bg-white/[0.02] border-white/[0.08] text-[#9BA4B3] hover:text-white hover:border-white/20'
                        }`}
                      >
                        {t} mo
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Down Payment Slider */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-xs">
                  <label htmlFor="down-payment-slider" className="text-[#C9D1DC] font-medium">
                    Down Payment
                  </label>
                  <span className="font-mono-tabular text-white font-medium">
                    {formatCurrency(clampedDown)}
                  </span>
                </div>
                <input
                  id="down-payment-slider"
                  type="range"
                  min={0}
                  max={maxDownPayment}
                  step={1000}
                  value={clampedDown}
                  onChange={(e) => setDownPayment(Number(e.target.value))}
                  className="luxury-slider"
                  style={{
                    background: `linear-gradient(to right, #D4AF37 ${downPct}%, rgba(255,255,255,0.14) ${downPct}%)`,
                  }}
                />
                <div className="flex justify-between text-[11px] font-mono-tabular text-[#7C8596]">
                  <span>$0</span>
                  <span>{formatCurrency(maxDownPayment)}</span>
                </div>
              </div>

              {/* Trade-In Equity Slider */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-xs">
                  <label htmlFor="trade-in-slider" className="text-[#C9D1DC] font-medium">
                    Estimated Trade-In Value
                  </label>
                  <span className="font-mono-tabular text-white font-medium">
                    {formatCurrency(clampedTrade)}
                  </span>
                </div>
                <input
                  id="trade-in-slider"
                  type="range"
                  min={0}
                  max={maxTrade}
                  step={1000}
                  value={clampedTrade}
                  onChange={(e) => setTradeIn(Number(e.target.value))}
                  className="luxury-slider"
                  style={{
                    background: `linear-gradient(to right, #D4AF37 ${tradePct}%, rgba(255,255,255,0.14) ${tradePct}%)`,
                  }}
                />
                <div className="flex justify-between text-[11px] font-mono-tabular text-[#7C8596]">
                  <span>$0</span>
                  <span>{formatCurrency(maxTrade)}</span>
                </div>
              </div>

              {/* Breakdown Rows */}
              <dl className="pt-4 border-t border-white/[0.08] space-y-2.5 text-xs">
                <div className="flex items-center justify-between">
                  <dt className="text-[#9BA4B3]">Base Vehicle MSRP</dt>
                  <dd className="font-mono-tabular text-[#D6DBE3]">
                    {formatCurrency(vehicle.basePrice)}
                  </dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-[#9BA4B3]">Exterior Finish ({paint.name})</dt>
                  <dd className="font-mono-tabular text-[#D6DBE3]">
                    {paint.priceDelta === 0
                      ? 'Included'
                      : `+${formatCurrency(paint.priceDelta)}`}
                  </dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-[#9BA4B3]">Net Capitalized Balance</dt>
                  <dd className="font-mono-tabular text-white font-medium">
                    {formatCurrency(calculation.amountFinanced)}
                  </dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-[#9BA4B3]">{calculation.secondaryLabel}</dt>
                  <dd className="font-mono-tabular text-[#E5C65C] font-medium">
                    {calculation.secondaryValue}
                  </dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-[#9BA4B3]">{calculation.tertiaryLabel}</dt>
                  <dd className="font-mono-tabular text-[#D6DBE3]">
                    {calculation.tertiaryValue}
                  </dd>
                </div>
              </dl>
            </div>

            <button
              type="button"
              onClick={handleReserve}
              className="w-full py-3.5 px-5 rounded-xl bg-[#D4AF37] hover:bg-[#E5C65C] text-[#090B10] text-sm font-semibold flex items-center justify-center gap-2 transition-all duration-150 shadow-[0_10px_28px_rgba(212,175,55,0.2)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5C65C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#090B10]"
            >
              <span>Lock In Build &amp; Reserve</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
