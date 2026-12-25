import { ArrowUpRight } from 'lucide-react';

interface FooterProps {
  onOpenTestDrive: () => void;
  onOpenSponsorModal: () => void;
}

export function Footer({ onOpenTestDrive, onOpenSponsorModal }: FooterProps) {
  return (
    <footer className="bg-[#07090D] border-t border-white/[0.08] py-14 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/[0.06]">
          <div className="md:col-span-5 space-y-3">
            <div className="font-display text-lg font-semibold tracking-[0.14em] text-white">
              MERIDIAN
            </div>
            <p className="text-sm text-[#8D96A5] leading-relaxed max-w-sm">
              Private digital showroom curating body-on-frame luxury off-roaders, executive grand tourers, and direct partner allocations across Zurich, Los Angeles, and Tokyo.
            </p>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h4 className="text-xs font-medium text-[#D4AF37]">Showroom</h4>
            <ul className="space-y-2 text-sm text-[#A9B2C0]">
              <li>
                <a href="#showcase" className="hover:text-white transition-colors">
                  Overview
                </a>
              </li>
              <li>
                <a href="#campaigns" className="hover:text-white transition-colors">
                  Ad Campaigns
                </a>
              </li>
              <li>
                <a href="#spotlights" className="hover:text-white transition-colors">
                  Commercial Reels
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-white transition-colors">
                  Gallery
                </a>
              </li>
              <li>
                <a href="#configurator" className="hover:text-white transition-colors">
                  Configurator
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h4 className="text-xs font-medium text-[#D4AF37]">Lounges</h4>
            <ul className="space-y-2 text-sm text-[#A9B2C0]">
              <li>Beverly Hills</li>
              <li>Zurich Paradeplatz</li>
              <li>Geneva Lakefront</li>
              <li>Tokyo Minami-Aoyama</li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-medium text-[#D4AF37]">Private Desk</h4>
            <div className="flex flex-col items-start gap-2.5">
              <button
                type="button"
                onClick={onOpenTestDrive}
                className="inline-flex items-center gap-1.5 text-sm text-white hover:text-[#E5C65C] transition-colors cursor-pointer"
              >
                <span>Schedule VIP Test Drive</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={onOpenSponsorModal}
                className="inline-flex items-center gap-1.5 text-sm text-[#B8C0CC] hover:text-white transition-colors cursor-pointer"
              >
                <span>Enclosed Delivery Quote</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#7C8596]">
          <p>© {new Date().getFullYear()} Meridian Motor House. All rights reserved.</p>
          <p className="max-w-xl sm:text-right leading-relaxed">
            Monthly loan and lease estimates are illustrative only and exclude destination charges, taxes, title, and registration fees. Final terms subject to credit approval by partner financial institutions.
          </p>
        </div>
      </div>
    </footer>
  );
}
