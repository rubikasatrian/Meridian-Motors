import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { CampaignsBento } from './components/CampaignsBento';
import { VideoShowcase } from './components/VideoShowcase';
import { EditorialGallery } from './components/EditorialGallery';
import {
  ConfiguredBuildSummary,
  VehicleConfigurator,
} from './components/VehicleConfigurator';
import { InquiryModal, ModalContext } from './components/InquiryModal';
import { Footer } from './components/Footer';
import { AD_CAMPAIGNS, AdCampaign } from './data/showroomData';

const PROMO_STORAGE_KEY = 'meridian_promo_dismissed_v1';

export default function App() {
  const [promoVisible, setPromoVisible] = useState<boolean>(() => {
    try {
      return localStorage.getItem(PROMO_STORAGE_KEY) !== 'true';
    } catch {
      return true;
    }
  });

  const [modalContext, setModalContext] = useState<ModalContext | null>(null);

  // Smooth scroll-reveal observer across all sections
  useEffect(() => {
    const elements = document.querySelectorAll('.reveal');
    if (elements.length === 0) return;

    const prefersReduced =
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleDismissPromo = () => {
    setPromoVisible(false);
    try {
      localStorage.setItem(PROMO_STORAGE_KEY, 'true');
    } catch {
      // Ignore storage errors in private browsing contexts
    }
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleOpenCampaign = (campaign: AdCampaign) => {
    setModalContext({ kind: 'campaign', campaign });
  };

  const handleReserveBuild = (summary: ConfiguredBuildSummary) => {
    setModalContext({ kind: 'build', summary });
  };

  return (
    <div className="min-h-screen bg-[#090B10] text-[#F2F3F5] overflow-x-clip">
      <Navbar
        promoVisible={promoVisible}
        onDismissPromo={handleDismissPromo}
        onOpenTestDrive={(vehicleName) =>
          setModalContext({ kind: 'test-drive', vehicleName })
        }
        onOpenOffer={() => handleOpenCampaign(AD_CAMPAIGNS[0])}
      />

      <main>
        <HeroSection
          onConfigureClick={() => scrollToSection('configurator')}
          onExploreCampaignsClick={() => scrollToSection('campaigns')}
        />

        <CampaignsBento
          onSelectCampaign={handleOpenCampaign}
          onOpenSponsorModal={() =>
            setModalContext({ kind: 'sponsor' })
          }
        />

        <VideoShowcase
          onInquireVehicle={(vehicleName) =>
            setModalContext({ kind: 'test-drive', vehicleName })
          }
        />

        <EditorialGallery
          onInquireVehicle={(vehicleName) =>
            setModalContext({ kind: 'test-drive', vehicleName })
          }
        />

        <VehicleConfigurator onReserveBuild={handleReserveBuild} />
      </main>

      <Footer
        onOpenTestDrive={() => setModalContext({ kind: 'test-drive' })}
        onOpenSponsorModal={() => setModalContext({ kind: 'sponsor' })}
      />

      <InquiryModal
        context={modalContext}
        onClose={() => setModalContext(null)}
      />
    </div>
  );
}
