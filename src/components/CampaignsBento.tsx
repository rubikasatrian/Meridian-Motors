import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Clock } from 'lucide-react';
import { AD_CAMPAIGNS, AdCampaign, SHOWROOM_ASSETS } from '../data/showroomData';
import { useLanguage } from '../context/LanguageContext';
import { TRANSLATIONS } from '../data/translations';

interface CampaignsBentoProps {
  onSelectCampaign: (campaign: AdCampaign) => void;
  onOpenSponsorModal: () => void;
}

function CountdownTimer({ targetTimestamp }: { targetTimestamp: number }) {
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang].campaigns;
  const [remainingMs, setRemainingMs] = useState(() =>
    Math.max(targetTimestamp - Date.now(), 0)
  );

  useEffect(() => {
    const id = window.setInterval(() => {
      setRemainingMs(Math.max(targetTimestamp - Date.now(), 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [targetTimestamp]);

  const totalSeconds = Math.floor(remainingMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  const pad = (n: number) => n.toString().padStart(2, '0');

  return (
    <div
      className="inline-flex items-center gap-1.5 text-xs text-[#E5C65C] font-mono-tabular shrink-0"
      aria-label={t.timerAria(days, hours, minutes, seconds)}
    >
      <Clock className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
      <span>
        {days}
        {t.timerUnits.d} : {pad(hours)}
        {t.timerUnits.h} : {pad(minutes)}
        {t.timerUnits.m} : {pad(seconds)}
        {t.timerUnits.s}
      </span>
    </div>
  );
}

export function CampaignsBento({
  onSelectCampaign,
  onOpenSponsorModal,
}: CampaignsBentoProps) {
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang];

  const targetsRef = useRef<Record<string, number>>({});
  if (Object.keys(targetsRef.current).length === 0) {
    const now = Date.now();
    AD_CAMPAIGNS.forEach((c) => {
      targetsRef.current[c.id] = now + c.expiresInHours * 3600 * 1000;
    });
  }

  const bannerRef = useRef<HTMLDivElement>(null);
  const [parallaxY, setParallaxY] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const prefersReduced =
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let ticking = false;
    const updateParallax = () => {
      ticking = false;
      if (!bannerRef.current) return;
      const rect = bannerRef.current.getBoundingClientRect();
      const viewportH = window.innerHeight;
      const progress = (rect.top - viewportH * 0.5) / viewportH;
      const clamped = Math.max(-1, Math.min(1, progress));
      setParallaxY(clamped * -36);
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateParallax);
      }
    };

    updateParallax();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section
      id="campaigns"
      className="relative py-20 sm:py-28 bg-[#090B10] border-t border-white/[0.06]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="reveal flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#D4AF37] tracking-[0.04em] mb-3">
              {t.campaigns.kicker}
            </p>
            <h2
              className="font-display font-semibold text-white tracking-[-0.02em] leading-[1.12]"
              style={{
                fontSize: 'clamp(1.85rem, 3.1vw, 2.8rem)',
                textWrap: 'balance',
              }}
            >
              {t.campaigns.heading}
            </h2>
          </div>
          <p className="text-sm text-[#A9B2C0] max-w-sm leading-relaxed">
            {t.campaigns.description}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 sm:gap-6">
          {AD_CAMPAIGNS.map((campaign, idx) => {
            const loc = t.campaignsData[campaign.id];
            const imgFailed = failedImages[campaign.id];
            const isHeroSpan = campaign.theme === 'photo-hero';

            return (
              <button
                key={campaign.id}
                type="button"
                onClick={() => onSelectCampaign(campaign)}
                className={`reveal group specular-card text-left rounded-2xl glass-panel border border-white/[0.1] hover:border-[#D4AF37]/45 transition-all duration-300 flex flex-col justify-end min-h-[360px] ${
                  isHeroSpan ? 'sm:min-h-[410px]' : 'sm:min-h-[390px]'
                } ${campaign.spanClass} cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] focus-visible:ring-offset-2 focus-visible:ring-offset-[#090B10]`}
                style={{ transitionDelay: `${idx * 60}ms` }}
              >
                <div className="absolute inset-0 z-0 overflow-hidden rounded-2xl">
                  {campaign.image && !imgFailed ? (
                    <img
                      src={campaign.image}
                      alt={`${loc?.title ?? campaign.title} — ${campaign.vehicleInterest}`}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [campaign.id]: true }))
                      }
                      style={{
                        objectPosition: campaign.imagePosition ?? 'center',
                        filter: campaign.imageGrade,
                      }}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-[#161B26] via-[#0E1118] to-[#1A1610]" />
                  )}

                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#090B10] via-[#090B10]/68 to-[#090B10]/20"
                    aria-hidden="true"
                  />
                </div>

                <div className="relative z-10 flex items-center justify-between gap-4 px-6 pt-6 mb-auto">
                  <div className="flex items-center gap-2 text-xs text-[#C9D1DC] truncate">
                    <span className="truncate">{loc?.partner ?? campaign.partner}</span>
                    <span className="text-white/30" aria-hidden="true">
                      ·
                    </span>
                    <span className="text-[#A9B2C0] hidden sm:inline whitespace-nowrap">
                      {loc?.category ?? campaign.category}
                    </span>
                  </div>
                  <CountdownTimer targetTimestamp={targetsRef.current[campaign.id]} />
                </div>

                <div className="relative z-10 p-6 sm:p-7">
                  <div className="font-display text-2xl sm:text-3xl font-semibold text-[#E5C65C] tabular-nums tracking-tight mb-2">
                    {loc?.offerHeadline ?? campaign.offerHeadline}
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl font-semibold text-white leading-snug mb-2.5 max-w-xl">
                    {loc?.title ?? campaign.title}
                  </h3>
                  <p className="text-sm text-[#B8C0CC] leading-relaxed max-w-lg mb-5">
                    {loc?.subtitle ?? campaign.subtitle}
                  </p>

                  <div className="pt-4 border-t border-white/[0.1] flex flex-wrap items-center justify-between gap-3">
                    <span className="text-xs text-[#9099A8]">
                      {loc?.terms ?? campaign.terms}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-white group-hover:text-[#E5C65C] transition-colors whitespace-nowrap shrink-0">
                      <span>{loc?.ctaLabel ?? campaign.ctaLabel}</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Full-Width Parallax Brand Sponsor Banner */}
      <div
        ref={bannerRef}
        className="reveal relative mt-20 sm:mt-24 w-full h-[380px] sm:h-[430px] overflow-hidden border-y border-white/[0.08]"
      >
        <div
          className="absolute inset-x-0 -top-16 -bottom-16 will-change-transform"
          style={{ transform: `translate3d(0, ${parallaxY}px, 0)` }}
        >
          <img
            src={SHOWROOM_ASSETS.expeditionBanner}
            alt={t.campaigns.sponsorImageAlt}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center"
          />
        </div>

        <div
          className="absolute inset-0 bg-gradient-to-r from-[#090B10]/90 via-[#090B10]/62 to-[#090B10]/40"
          aria-hidden="true"
        />

        <div className="relative z-10 h-full max-w-7xl mx-auto px-4 sm:px-6 flex flex-col justify-center">
          <p className="text-xs font-medium text-[#D4AF37] tracking-[0.04em] mb-3">
            {t.campaigns.sponsorKicker}
          </p>
          <h3
            className="font-display font-semibold text-white tracking-[-0.02em] leading-[1.12] max-w-xl mb-4"
            style={{
              fontSize: 'clamp(1.7rem, 3.1vw, 2.65rem)',
              textWrap: 'balance',
            }}
          >
            {t.campaigns.sponsorHeading}
          </h3>
          <p className="text-sm sm:text-base text-[#C9D1DC] max-w-lg leading-relaxed mb-7">
            {t.campaigns.sponsorDescription}
          </p>
          <div>
            <button
              type="button"
              onClick={onOpenSponsorModal}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold bg-white/[0.1] hover:bg-[#D4AF37] text-white hover:text-[#090B10] border border-white/25 hover:border-[#D4AF37] backdrop-blur-xl transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
            >
              <span>{t.campaigns.sponsorCta}</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
