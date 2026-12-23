import { useEffect, useState } from 'react';
import { CalendarCheck, CheckCircle2, X } from 'lucide-react';
import { AdCampaign, VEHICLES } from '../data/showroomData';
import { ConfiguredBuildSummary } from './VehicleConfigurator';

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

  const heading =
    context.kind === 'test-drive'
      ? 'Book a VIP Test Drive'
      : context.kind === 'campaign'
        ? context.campaign.title
        : context.kind === 'build'
          ? 'Lock In Your Custom Build'
          : 'Private Delivery & Concierge Quote';

  const kicker =
    context.kind === 'test-drive'
      ? 'Private Showroom & Doorstep Handover'
      : context.kind === 'campaign'
        ? `${context.campaign.partner} · ${context.campaign.offerHeadline}`
        : context.kind === 'build'
          ? `${context.summary.paintName} · ${formatMoney(context.summary.monthlyPayment)}/mo est.`
          : 'Alpine Bespoke Mobility';

  const submitLabel =
    context.kind === 'test-drive'
      ? 'Confirm VIP Appointment'
      : context.kind === 'campaign'
        ? context.campaign.ctaLabel
        : context.kind === 'build'
          ? 'Submit Build Reservation'
          : 'Request Delivery Quote';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();
    const trimmedPhone = phone.trim();

    if (trimmedName.length < 2) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (trimmedPhone.replace(/\D/g, '').length < 7) {
      setErrorMsg('Please enter a valid phone number.');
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
          aria-label="Close modal"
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

            {/* Build or Campaign Summary Strip */}
            {context.kind === 'build' && (
              <div className="mb-5 p-4 rounded-xl bg-[#090B10] border border-[#D4AF37]/25 grid grid-cols-2 gap-3 text-xs">
                <div>
                  <span className="block text-[#8D96A5]">Vehicle &amp; Paint</span>
                  <span className="text-white font-medium">
                    {context.summary.vehicleName} · {context.summary.paintName}
                  </span>
                </div>
                <div className="text-right">
                  <span className="block text-[#8D96A5]">Configured Total</span>
                  <span className="font-mono-tabular text-white font-medium">
                    {formatMoney(context.summary.totalPrice)}
                  </span>
                </div>
                <div>
                  <span className="block text-[#8D96A5]">Structure</span>
                  <span className="text-[#C9D1DC]">
                    {context.summary.mode === 'finance' ? 'Loan Finance' : 'Executive Lease'} · {context.summary.termMonths} mo
                  </span>
                </div>
                <div className="text-right">
                  <span className="block text-[#8D96A5]">Est. Payment</span>
                  <span className="font-mono-tabular text-[#E5C65C] font-semibold">
                    {formatMoney(context.summary.monthlyPayment)} / mo
                  </span>
                </div>
              </div>
            )}

            {context.kind === 'campaign' && (
              <div className="mb-5 p-4 rounded-xl bg-[#090B10] border border-white/[0.08] text-xs space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[#A9B2C0]">{context.campaign.partner}</span>
                  <span className="font-mono-tabular text-[#E5C65C] font-semibold">
                    {context.campaign.offerHeadline}
                  </span>
                </div>
                <p className="text-[#8D96A5]">{context.campaign.terms}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="inq-name" className="block text-xs text-[#C9D1DC] mb-1.5">
                    Full Name
                  </label>
                  <input
                    id="inq-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Claire Bennett"
                    className="w-full px-3.5 py-2.5 rounded-lg text-sm bg-white/[0.04] border border-white/[0.12] text-white placeholder:text-[#667080] focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>
                <div>
                  <label htmlFor="inq-phone" className="block text-xs text-[#C9D1DC] mb-1.5">
                    Direct Phone
                  </label>
                  <input
                    id="inq-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+1 (310) 555-0194"
                    className="w-full px-3.5 py-2.5 rounded-lg text-sm bg-white/[0.04] border border-white/[0.12] text-white placeholder:text-[#667080] focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="inq-email" className="block text-xs text-[#C9D1DC] mb-1.5">
                  Email Address
                </label>
                <input
                  id="inq-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="claire.bennett@domain.com"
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
                      Vehicle of Interest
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
                      Preferred Date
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
                  Handover Preference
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
                    Private Home Concierge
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
                    In-Showroom Lounge
                  </button>
                </div>
              </div>

              <div>
                <label htmlFor="inq-notes" className="block text-xs text-[#C9D1DC] mb-1.5">
                  Notes or Trade-In Vehicle (Optional)
                </label>
                <textarea
                  id="inq-notes"
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Share preferred exterior trim, delivery city, or trade-in model."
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
                Reference {submittedRef}
              </p>
              <h3 className="font-display text-2xl font-semibold text-white">
                Request received
              </h3>
              <p className="text-sm text-[#B8C0CC] max-w-sm mx-auto leading-relaxed">
                Thank you, {fullName}. A dedicated specialist from our partner concierge desk will contact you at{' '}
                <span className="text-white">{email}</span> within one business hour to confirm your{' '}
                {selectedVehicle} details.
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="mt-4 px-6 py-2.5 rounded-xl bg-white/[0.1] hover:bg-white/[0.16] border border-white/20 text-sm font-medium text-white transition-colors cursor-pointer"
            >
              Return to Showroom
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
