import {useEffect, useMemo, useState} from 'react';
import {ContactEnrollment} from './components/ContactEnrollment';
import {Footer} from './components/Footer';
import {Header} from './components/Header';
import {Hero} from './components/Hero';
import {JourneyAndFleet} from './components/JourneyAndFleet';
import {PriceSheetModal} from './components/PriceSheetModal';
import {PricingSection} from './components/PricingSection';
import {Programs} from './components/Programs';
import {PRICE_LIST, SCHOOL_INFO} from './data/schoolData';

const PLAN_STORAGE_KEY = 'sdamatech_plan_selection_v1';

interface PlanState {
  selectedBaseId: string;
  includeRegistration: boolean;
  selectedAddonIds: string[];
}

const DEFAULT_PLAN: PlanState = {
  selectedBaseId: 'four-weeks',
  includeRegistration: true,
  selectedAddonIds: [],
};

function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({behavior: 'smooth', block: 'start'});
}

export default function App() {
  const [plan, setPlan] = useState<PlanState>(() => {
    try {
      const raw = localStorage.getItem(PLAN_STORAGE_KEY);
      if (!raw) return DEFAULT_PLAN;
      const parsed = JSON.parse(raw) as Partial<PlanState>;
      return {
        selectedBaseId:
          typeof parsed.selectedBaseId === 'string'
            ? parsed.selectedBaseId
            : DEFAULT_PLAN.selectedBaseId,
        includeRegistration:
          typeof parsed.includeRegistration === 'boolean'
            ? parsed.includeRegistration
            : DEFAULT_PLAN.includeRegistration,
        selectedAddonIds: Array.isArray(parsed.selectedAddonIds)
          ? parsed.selectedAddonIds.filter((v): v is string => typeof v === 'string')
          : DEFAULT_PLAN.selectedAddonIds,
      };
    } catch {
      return DEFAULT_PLAN;
    }
  });

  const [priceSheetOpen, setPriceSheetOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(PLAN_STORAGE_KEY, JSON.stringify(plan));
    } catch {
      // Ignore storage errors
    }
  }, [plan]);

  const estimatedTotal = useMemo(() => {
    let total = 0;
    if (plan.includeRegistration) total += SCHOOL_INFO.registrationFee;
    const baseItem = PRICE_LIST.find((item) => item.id === plan.selectedBaseId);
    if (baseItem) total += baseItem.price;
    plan.selectedAddonIds.forEach((id) => {
      const addon = PRICE_LIST.find((item) => item.id === id);
      if (addon) total += addon.price;
    });
    return total;
  }, [plan]);

  const handleBaseChange = (id: string) => {
    setPlan((prev) => ({
      ...prev,
      selectedBaseId: id,
      includeRegistration: id === 'corporate-seminar' || id === 'external-only' ? false : prev.includeRegistration,
    }));
  };

  const handleAddonToggle = (id: string) => {
    setPlan((prev) => {
      const exists = prev.selectedAddonIds.includes(id);
      return {
        ...prev,
        selectedAddonIds: exists
          ? prev.selectedAddonIds.filter((item) => item !== id)
          : [...prev.selectedAddonIds, id],
      };
    });
  };

  const handleSelectCourseAndScroll = (courseId: string) => {
    handleBaseChange(courseId);
    scrollToSection('pricing');
  };

  return (
    <div className="min-h-screen bg-[#FAF9F7] text-[#1C1718]">
      <Header onEnrollClick={() => scrollToSection('contact')} />

      <main>
        <Hero
          onViewPricing={() => scrollToSection('pricing')}
          onStartEnrollment={() => scrollToSection('contact')}
        />

        <Programs
          selectedBaseId={plan.selectedBaseId}
          onSelectCourseAndScroll={handleSelectCourseAndScroll}
        />

        <PricingSection
          selectedBaseId={plan.selectedBaseId}
          onBaseChange={handleBaseChange}
          includeRegistration={plan.includeRegistration}
          onRegistrationToggle={(val) =>
            setPlan((prev) => ({...prev, includeRegistration: val}))
          }
          selectedAddonIds={plan.selectedAddonIds}
          onAddonToggle={handleAddonToggle}
          estimatedTotal={estimatedTotal}
          onProceedToForm={() => scrollToSection('contact')}
          onOpenOriginalSheet={() => setPriceSheetOpen(true)}
        />

        <JourneyAndFleet />

        <ContactEnrollment
          selectedBaseId={plan.selectedBaseId}
          includeRegistration={plan.includeRegistration}
          selectedAddonIds={plan.selectedAddonIds}
          estimatedTotal={estimatedTotal}
        />
      </main>

      <Footer />

      <PriceSheetModal open={priceSheetOpen} onClose={() => setPriceSheetOpen(false)} />
    </div>
  );
}
