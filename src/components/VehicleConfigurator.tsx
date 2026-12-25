import { useMemo, useState } from 'react';
import { ArrowRight, Check, SlidersHorizontal } from 'lucide-react';
import { PAINT_FINISHES, PaintId, VEHICLES } from '../data/showroomData';
import { useLanguage } from '../context/LanguageContext';
import { TRANSLATIONS } from '../data/translations';

export interface ConfiguredBuildSummary {
  vehicleName: string;
  category: string;
  paintId: PaintId;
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
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang];
  const tc = t.configurator;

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

  const vLoc = t.vehicles[vehicle.id];
  const pLoc = t.paints[paint.id];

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
        secondaryLabel: tc.estApr,
        secondaryValue: `${apr.toFixed(1)}%`,
        tertiaryLabel: tc.totalInterest,
        tertiaryValue: formatCurrency(totalInterest),
      };
    }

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
      secondaryLabel: tc.residualValue,
      secondaryValue: formatCurrency(residualValue),
      tertiaryLabel: tc.impliedRate,
      tertiaryValue: `${equivalentApr.toFixed(2)}%`,
    };
  }, [totalMsrp, clampedDown, clampedTrade, mode, term, vehicle, tc]);

  const handleSelectVehicle = (id: string) => {
    setSelectedVehicleId(id);
    setImageError(false);
  };

  const handleReserve = () => {
    onReserveBuild({
      vehicleName: `${vehicle.year} ${vehicle.name}`,
      category: vLoc?.category ?? vehicle.category,
      paintId: paint.id,
      paintName: pLoc?.name ?? paint.name,
      totalPrice: totalMsrp,
      mode,
      termMonths: term,
      downPayment: clampedDown,
      tradeIn: clampedTrade,
      monthlyPayment: Math.round(calculation.monthlyPayment),
      aprLabel:
        mode === 'finance'
          ? `${vehicle.defaultApr.toFixed(1)}%`
          : calculation.tertiaryValue,
    });
  };

  const capabilityBars = [
    { label: tc.bars.comfort, value: vehicle.scores.comfort },
    { label: tc.bars.offRoad, value: vehicle.scores.offRoad },
    { label: tc.bars.technology, value: vehicle.scores.technology },
    { label: tc.bars.touring, value: vehicle.scores.touring },
  ];

  const downPct = maxDownPayment > 0 ? (clampedDown / maxDownPayment) * 100 : 0;
  const tradePct = maxTrade > 0 ? (clampedTrade / maxTrade) * 100 : 0;

  return (
    <section
      id="configurator"
      className="relative py-20 sm:py-28 bg-[#090B10] border-t border-white/[0.06]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="reveal flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#D4AF37] tracking-[0.04em] mb-3">
              {tc.kicker}
            </p>
            <h2
              className="font-display font-semibold text-white tracking-[-0.02em] leading-[1.12]"
              style={{
                fontSize: 'clamp(1.85rem, 3.1vw, 2.8rem)',
                textWrap: 'balance',
              }}
            >
              {tc.heading}
            </h2>
          </div>

          <p className="text-sm text-[#A9B2C0] max-w-sm leading-relaxed">
            {tc.description}
          </p>
        </div>

        {/* 4-Vehicle Selector Tabs */}
        <div
          role="tablist"
          aria-label={tc.tabListAria}
          className="reveal grid grid-cols-2 lg:grid-cols-4 gap-2 p-1.5 rounded-2xl bg-[#0F131B] border border-white/[0.08] mb-8"
        >
          {VEHICLES.map((v) => {
            const active = v.id === selectedVehicleId;
            const loc = t.vehicles[v.id];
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
                  {loc?.shortName ?? v.shortName}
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

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-7 items-stretch">
          {/* Left Studio Panel */}
          <div className="reveal lg:col-span-7 glass-panel rounded-2xl overflow-hidden flex flex-col">
            <div className="relative aspect-[16/10] bg-[#080A0F] overflow-hidden">
              {!imageError ? (
                <img
                  key={vehicle.id}
                  src={vehicle.image}
                  alt={`${vehicle.name} — ${pLoc?.name ?? paint.name}`}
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

              <div
                aria-hidden="true"
                style={{
                  background: paint.overlayGradient,
                  mixBlendMode: paint.overlayBlend,
                  opacity: paint.overlayOpacity,
                }}
                className="absolute inset-0 pointer-events-none transition-all duration-500"
              />

              <div
                aria-hidden="true"
                style={{
                  background: `radial-gradient(ellipse 65% 22% at 50% 88%, ${paint.floorGlowColor} 0%, transparent 72%)`,
                }}
                className="absolute inset-0 pointer-events-none transition-all duration-500"
              />

              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0D1119] via-transparent to-[#090B10]/35 pointer-events-none"
              />

              <div className="absolute top-5 left-5 right-5 flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-xs text-[#D4AF37] font-medium">
                    {vehicle.year} {vLoc?.category ?? vehicle.category}
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold text-white tracking-tight">
                    {vehicle.name}
                  </h3>
                </div>
                <div className="text-right">
                  <p className="text-[11px] text-[#A9B2C0]">{tc.configuredTotal}</p>
                  <p className="font-display text-xl sm:text-2xl font-semibold text-white font-mono-tabular">
                    {formatCurrency(totalMsrp)}
                  </p>
                </div>
              </div>

              <div className="absolute bottom-4 left-5 flex flex-wrap items-center gap-2.5 text-xs">
                <span
                  className="w-3.5 h-3.5 rounded-full border shrink-0"
                  style={{
                    backgroundColor: paint.swatchHex,
                    borderColor: paint.swatchRingHex,
                  }}
                />
                <span className="text-white font-medium">
                  {pLoc?.name ?? paint.name}
                </span>
                <span className="text-white/30" aria-hidden="true">
                  ·
                </span>
                <span className="text-[#C9D1DC]">
                  {pLoc?.finishType ?? paint.finishType}
                </span>
                <span className="text-[#D4AF37] font-mono-tabular">
                  {paint.priceDelta === 0
                    ? tc.included
                    : `+${formatCurrency(paint.priceDelta)}`}
                </span>
              </div>
            </div>

            <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-7">
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-medium text-[#C9D1DC]">
                    {tc.exteriorPaint}
                  </span>
                  <span className="text-xs text-[#8D96A5]">
                    {pLoc?.finishType ?? paint.finishType}
                  </span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {PAINT_FINISHES.map((swatch) => {
                    const active = swatch.id === selectedPaintId;
                    const sLoc = t.paints[swatch.id];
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
                            {sLoc?.name ?? swatch.name}
                          </span>
                          <span className="block text-[11px] font-mono-tabular text-[#8D96A5]">
                            {swatch.priceDelta === 0
                              ? tc.includedShort
                              : `+${formatCurrency(swatch.priceDelta)}`}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pt-6 border-t border-white/[0.08]">
                <div className="md:col-span-5 space-y-3">
                  <p className="text-xs font-medium text-[#D4AF37]">
                    {vLoc?.powertrain ?? vehicle.powertrain}
                  </p>
                  <p className="text-sm text-[#B8C0CC] leading-relaxed">
                    {vLoc?.tagline ?? vehicle.tagline}
                  </p>
                  <ul className="space-y-1.5 pt-1">
                    {(vLoc?.highlights ?? vehicle.highlights).map((h) => (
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

                <div className="md:col-span-7 space-y-4">
                  <div className="grid grid-cols-3 gap-3 pb-4 border-b border-white/[0.07]">
                    <div>
                      <span className="block text-[11px] text-[#8D96A5]">
                        {tc.torqueLabel}
                      </span>
                      <span className="font-mono-tabular text-sm font-semibold text-white">
                        {vLoc?.telemetry.torque ?? vehicle.telemetry.torque}
                      </span>
                    </div>
                    <div>
                      <span className="block text-[11px] text-[#8D96A5]">
                        {tc.rangeLabel}
                      </span>
                      <span className="font-mono-tabular text-sm font-semibold text-white">
                        {vLoc?.telemetry.range ?? vehicle.telemetry.range}
                      </span>
                    </div>
                    <div>
                      <span className="block text-[11px] text-[#8D96A5]">
                        {tc.clearanceLabel}
                      </span>
                      <span className="font-mono-tabular text-sm font-semibold text-white">
                        {vLoc?.telemetry.clearance ?? vehicle.telemetry.clearance}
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
                    {tc.estimatorTitle}
                  </h3>
                </div>
                <span className="text-xs text-[#8D96A5] font-mono-tabular">
                  {vLoc?.telemetry.cabinRating ?? vehicle.telemetry.cabinRating}{' '}
                  {tc.cabinSuffix}
                </span>
              </div>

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
                  {tc.financeTab}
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
                  {tc.leaseTab}
                </button>
              </div>

              <div className="py-5 px-5 rounded-xl bg-[#090B10]/80 border border-white/[0.08]">
                <p className="text-xs text-[#A9B2C0] mb-1">
                  {tc.estPaymentLabel(mode)}
                </p>
                <div className="flex items-baseline gap-2">
                  <span className="font-display text-4xl sm:text-5xl font-semibold text-white font-mono-tabular tracking-tight">
                    {formatCurrency(calculation.monthlyPayment)}
                  </span>
                  <span className="text-sm text-[#9099A8]">{tc.perMonth}</span>
                </div>
                <p className="text-xs text-[#818B9B] mt-2">
                  {tc.termSummary(term, pLoc?.name ?? paint.name)}
                </p>
              </div>

              <div>
                <div className="flex items-center justify-between text-xs mb-2.5">
                  <span className="text-[#C9D1DC] font-medium">{tc.termLength}</span>
                  <span className="font-mono-tabular text-[#D4AF37]">
                    {term} {tc.monthsFull}
                  </span>
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {(mode === 'finance' ? FINANCE_TERMS : LEASE_TERMS).map((tVal) => {
                    const active = term === tVal;
                    return (
                      <button
                        key={tVal}
                        type="button"
                        onClick={() =>
                          mode === 'finance' ? setFinanceTerm(tVal) : setLeaseTerm(tVal)
                        }
                        className={`py-2 rounded-lg text-xs font-mono-tabular font-medium border transition-colors cursor-pointer ${
                          active
                            ? 'bg-white/[0.1] border-[#D4AF37]/60 text-white'
                            : 'bg-white/[0.02] border-white/[0.08] text-[#9BA4B3] hover:text-white hover:border-white/20'
                        }`}
                      >
                        {tVal} {tc.monthsShort}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-xs">
                  <label htmlFor="down-payment-slider" className="text-[#C9D1DC] font-medium">
                    {tc.downPayment}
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

              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-xs">
                  <label htmlFor="trade-in-slider" className="text-[#C9D1DC] font-medium">
                    {tc.tradeInValue}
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

              <dl className="pt-4 border-t border-white/[0.08] space-y-2.5 text-xs">
                <div className="flex items-center justify-between">
                  <dt className="text-[#9BA4B3]">{tc.baseMsrp}</dt>
                  <dd className="font-mono-tabular text-[#D6DBE3]">
                    {formatCurrency(vehicle.basePrice)}
                  </dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-[#9BA4B3]">
                    {tc.exteriorFinishRow(pLoc?.name ?? paint.name)}
                  </dt>
                  <dd className="font-mono-tabular text-[#D6DBE3]">
                    {paint.priceDelta === 0
                      ? tc.included
                      : `+${formatCurrency(paint.priceDelta)}`}
                  </dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-[#9BA4B3]">{tc.netBalance}</dt>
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
              <span>{tc.reserveCta}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
