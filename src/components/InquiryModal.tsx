import { useEffect, useState } from 'react';
import { CalendarCheck, CheckCircle2, X } from 'lucide-react';
import { AdCampaign, VEHICLES } from '../data/showroomData';
import { ConfiguredBuildSummary } from './VehicleConfigurator';
import { useLanguage } from '../context/LanguageContext';
import { TRANSLATIONS } from '../data/translations';

export type ModalContext =
  | { kind: 'test-drive'; vehicleName?: string }
  | { kind: 'campaign'; campaign: AdCampaign }
  | { kind: 'build'; summary: ConfiguredBuildSummary }
  | { kind: 'sponsor'; note?: string };

interface InquiryModalProps {
  context: ModalContext | null;
  onClose: () => void;
}

function formatMoney(n: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(n);
}

export function InquiryModal({ context, onClose }: InquiryModalProps) {
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang];
  const tm = t.modal;

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedVehicle, setSelectedVehicle] = useState(VEHICLES[0].name);
  const [deliveryPref, setDeliveryPref] = useState<'showroom' | 'concierge'>('concierge');
  const [preferredDate, setPreferredDate] = useState('');
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (!context) return;
    setErrorMsg(null);
    setSubmittedRef(null);
    if (context.kind === 'test-drive') {
      setSelectedVehicle(context.vehicleName ?? VEHICLES[0].name);
    } else if (context.kind === 'campaign') {
      setSelectedVehicle(context.campaign.vehicleInterest);
    } else if (context.kind === 'build') {
      setSelectedVehicle(context.summary.vehicleName);
    } else {
      setSelectedVehicle(VEHICLES[0].name);
    }
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [context, onClose]);

  if (!context) return null;

  const campaignLoc =
    context.kind === 'campaign' ? t.campaignsData[context.campaign.id] : null;
  const paintLoc =
    context.kind === 'build' ? t.paints[context.summary.paintId]?.name ?? context.summary.paintName : '';

  const heading =
    context.kind === 'test-drive'
      ? tm.headings.testDrive
      : context.kind === 'campaign'
        ? campaignLoc?.title ?? context.campaign.title
        : context.kind === 'build'
          ? tm.headings.build
          : tm.headings.sponsor;

  const kicker =
    context.kind === 'test-drive'
      ? tm.kickers.testDrive
      : context.kind === 'campaign'
        ? `${campaignLoc?.partner ?? context.campaign.partner} · ${campaignLoc?.offerHeadline ?? context.campaign.offerHeadline}`
        : context.kind === 'build'
          ? tm.kickers.buildEstimate(paintLoc, formatMoney(context.summary.monthlyPayment))
          : tm.kickers.sponsor;

  const submitLabel =
    context.kind === 'test-drive'
      ? tm.submitLabels.testDrive
      : context.kind === 'campaign'
        ? campaignLoc?.ctaLabel ?? context.campaign.ctaLabel
        : context.kind === 'build'
          ? tm.submitLabels.build
          : tm.submitLabels.sponsor;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();
    const trimmedPhone = phone.trim();

    if (trimmedName.length < 2) {
      setErrorMsg(tm.validation.name);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMsg(tm.validation.email);
      return;
    }
    if (trimmedPhone.replace(/\D/g, '').length < 7) {
      setErrorMsg(tm.validation.phone);
      return;
    }

    setErrorMsg(null);
    const refNumber = `MRD-${Math.floor(100000 + Math.random() * 899999)}`;
    setSubmittedRef(refNumber);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="inquiry-modal-title"
      className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-md animate-fade-in"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl bg-[#0E121A] border border-white/[0.12] shadow-[0_32px_90px_rgba(0,0,0,0.75)] p-6 sm:p-7 animate-modal-in">
        <button
          type="button"
          onClick={onClose}
          aria-label={tm.closeAria}
          className="absolute top-5 right-5 p-2 rounded-lg text-[#9BA4B3] hover:text-white hover:bg-white/[0.08] transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {!submittedRef ? (
          <>
            <div className="pr-10 mb-6">
              <p className="text-xs font-medium text-[#D4AF37] mb-1.5">{kicker}</p>
              <h2
                id="inquiry-modal-title"
                className="font-display text-2xl font-semibold text-white leading-tight"
              >
                {heading}
              </h2>
            </div>

            {context.kind === 'build' && (
              <div className="mb-5 p-4 rounded-xl bg-[#090B10] border border-[#D4AF37]/25 grid grid-cols-2 gap-3 text-xs">
                <div>
                  <span className="block text-[#8D96A5]">
                    {tm.buildSummary.vehicleAndPaint}
                  </span>
                  <span className="text-white font-medium">
                    {context.summary.vehicleName} · {paintLoc}
                  </span>
                </div>
                <div className="text-right">
                  <span className="block text-[#8D96A5]">{tm.buildSummary.total}</span>
                  <span className="font-mono-tabular text-white font-medium">
                    {formatMoney(context.summary.totalPrice)}
                  </span>
                </div>
                <div>
                  <span className="block text-[#8D96A5]">
                    {tm.buildSummary.structure}
                  </span>
                  <span className="text-[#C9D1DC]">
                    {context.summary.mode === 'finance'
                      ? tm.buildSummary.financeLabel
                      : tm.buildSummary.leaseLabel}{' '}
                    · {context.summary.termMonths} {t.configurator.monthsShort}
                  </span>
                </div>
                <div className="text-right">
                  <span className="block text-[#8D96A5]">
                    {tm.buildSummary.estPayment}
                  </span>
                  <span className="font-mono-tabular text-[#E5C65C] font-semibold">
                    {formatMoney(context.summary.monthlyPayment)} {t.configurator.perMonth}
                  </span>
                </div>
              </div>
            )}

            {context.kind === 'campaign' && (
              <div className="mb-5 p-4 rounded-xl bg-[#090B10] border border-white/[0.08] text-xs space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[#A9B2C0]">
                    {campaignLoc?.partner ?? context.campaign.partner}
                  </span>
                  <span className="font-mono-tabular text-[#E5C65C] font-semibold">
                    {campaignLoc?.offerHeadline ?? context.campaign.offerHeadline}
                  </span>
                </div>
                <p className="text-[#8D96A5]">
                  {campaignLoc?.terms ?? context.campaign.terms}
                </p>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="inq-name" className="block text-xs text-[#C9D1DC] mb-1.5">
                    {tm.fields.fullName}
                  </label>
                  <input
                    id="inq-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder={tm.fields.fullNamePlaceholder}
                    className="w-full px-3.5 py-2.5 rounded-lg text-sm bg-white/[0.04] border border-white/[0.12] text-white placeholder:text-[#667080] focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>
                <div>
                  <label htmlFor="inq-phone" className="block text-xs text-[#C9D1DC] mb-1.5">
                    {tm.fields.phone}
                  </label>
                  <input
                    id="inq-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={tm.fields.phonePlaceholder}
                    className="w-full px-3.5 py-2.5 rounded-lg text-sm bg-white/[0.04] border border-white/[0.12] text-white placeholder:text-[#667080] focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="inq-email" className="block text-xs text-[#C9D1DC] mb-1.5">
                  {tm.fields.email}
                </label>
                <input
                  id="inq-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={tm.fields.emailPlaceholder}
                  className="w-full px-3.5 py-2.5 rounded-lg text-sm bg-white/[0.04] border border-white/[0.12] text-white placeholder:text-[#667080] focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              {context.kind !== 'build' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="inq-vehicle"
                      className="block text-xs text-[#C9D1DC] mb-1.5"
                    >
                      {tm.fields.vehicle}
                    </label>
                    <select
                      id="inq-vehicle"
                      value={selectedVehicle}
                      onChange={(e) => setSelectedVehicle(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg text-sm bg-[#141923] border border-white/[0.12] text-white focus:outline-none focus:border-[#D4AF37]"
                    >
                      {VEHICLES.map((v) => (
                        <option key={v.id} value={v.name} className="bg-[#0E121A]">
                          {v.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="inq-date" className="block text-xs text-[#C9D1DC] mb-1.5">
                      {tm.fields.date}
                    </label>
                    <input
                      id="inq-date"
                      type="date"
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg text-sm bg-white/[0.04] border border-white/[0.12] text-white focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>
                </div>
              )}

              <div>
                <span className="block text-xs text-[#C9D1DC] mb-1.5">
                  {tm.fields.handover}
                </span>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setDeliveryPref('concierge')}
                    className={`py-2.5 px-3 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                      deliveryPref === 'concierge'
                        ? 'bg-[#D4AF37]/15 border-[#D4AF37]/60 text-[#E5C65C]'
                        : 'bg-white/[0.03] border-white/[0.1] text-[#A9B2C0] hover:text-white'
                    }`}
                  >
                    {tm.fields.concierge}
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeliveryPref('showroom')}
                    className={`py-2.5 px-3 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                      deliveryPref === 'showroom'
                        ? 'bg-[#D4AF37]/15 border-[#D4AF37]/60 text-[#E5C65C]'
                        : 'bg-white/[0.03] border-white/[0.1] text-[#A9B2C0] hover:text-white'
                    }`}
                  >
                    {tm.fields.showroom}
                  </button>
                </div>
              </div>

              <div>
                <label htmlFor="inq-notes" className="block text-xs text-[#C9D1DC] mb-1.5">
                  {tm.fields.notes}
                </label>
                <textarea
                  id="inq-notes"
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={tm.fields.notesPlaceholder}
                  className="w-full px-3.5 py-2.5 rounded-lg text-sm bg-white/[0.04] border border-white/[0.12] text-white placeholder:text-[#667080] focus:outline-none focus:border-[#D4AF37] resize-none"
                />
              </div>

              {errorMsg && (
                <p role="alert" className="text-xs text-[#F4A28C] font-medium">
                  {errorMsg}
                </p>
              )}

              <button
                type="submit"
                className="w-full mt-2 py-3.5 rounded-xl bg-[#D4AF37] hover:bg-[#E5C65C] text-[#090B10] text-sm font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <CalendarCheck className="w-4 h-4" />
                <span>{submitLabel}</span>
              </button>
            </form>
          </>
        ) : (
          <div className="py-6 text-center space-y-4">
            <div className="w-14 h-14 mx-auto rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/40 flex items-center justify-center text-[#E5C65C]">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <div className="space-y-1.5">
              <p className="text-xs font-mono-tabular text-[#D4AF37]">
                {tm.confirmation.referencePrefix} {submittedRef}
              </p>
              <h3 className="font-display text-2xl font-semibold text-white">
                {tm.confirmation.title}
              </h3>
              <p className="text-sm text-[#B8C0CC] max-w-sm mx-auto leading-relaxed">
                {tm.confirmation.body(fullName, email, selectedVehicle)}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="mt-4 px-6 py-2.5 rounded-xl bg-white/[0.1] hover:bg-white/[0.16] border border-white/20 text-sm font-medium text-white transition-colors cursor-pointer"
            >
              {tm.confirmation.returnBtn}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
