import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { TRANSLATIONS } from '../data/translations';

interface FooterProps {
  onOpenTestDrive: () => void;
  onOpenSponsorModal: () => void;
}

export function Footer({ onOpenTestDrive, onOpenSponsorModal }: FooterProps) {
  const { lang } = useLanguage();
  const tf = TRANSLATIONS[lang].footer;

  return (
    <footer className="bg-[#07090D] border-t border-white/[0.08] py-14 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/[0.06]">
          <div className="md:col-span-5 space-y-3">
            <div className="font-display text-lg font-semibold tracking-[0.14em] text-white">
              MERIDIAN
            </div>
            <p className="text-sm text-[#8D96A5] leading-relaxed max-w-sm">
              {tf.description}
            </p>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h4 className="text-xs font-medium text-[#D4AF37]">
              {tf.showroomHeading}
            </h4>
            <ul className="space-y-2 text-sm text-[#A9B2C0]">
              <li>
                <a href="#showcase" className="hover:text-white transition-colors">
                  {tf.links.overview}
                </a>
              </li>
              <li>
                <a href="#campaigns" className="hover:text-white transition-colors">
                  {tf.links.campaigns}
                </a>
              </li>
              <li>
                <a href="#spotlights" className="hover:text-white transition-colors">
                  {tf.links.reels}
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-white transition-colors">
                  {tf.links.gallery}
                </a>
              </li>
              <li>
                <a href="#configurator" className="hover:text-white transition-colors">
                  {tf.links.configurator}
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h4 className="text-xs font-medium text-[#D4AF37]">
              {tf.loungesHeading}
            </h4>
            <ul className="space-y-2 text-sm text-[#A9B2C0]">
              {tf.cities.map((city) => (
                <li key={city}>{city}</li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-medium text-[#D4AF37]">
              {tf.privateDeskHeading}
            </h4>
            <div className="flex flex-col items-start gap-2.5">
              <button
                type="button"
                onClick={onOpenTestDrive}
                className="inline-flex items-center gap-1.5 text-sm text-white hover:text-[#E5C65C] transition-colors cursor-pointer"
              >
                <span>{tf.scheduleCta}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={onOpenSponsorModal}
                className="inline-flex items-center gap-1.5 text-sm text-[#B8C0CC] hover:text-white transition-colors cursor-pointer"
              >
                <span>{tf.deliveryCta}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#7C8596]">
          <p>{tf.copyright(new Date().getFullYear())}</p>
          <p className="max-w-xl sm:text-right leading-relaxed">
            {tf.disclaimer}
          </p>
        </div>
      </div>
    </footer>
  );
}
