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

const VALID_BASE_IDS = new Set([
  ...PRICE_LIST.filter((i) => i.selectableAsBase).map((i) => i.id),
  'external-only',
]);
const VALID_ADDON_IDS = new Set(PRICE_LIST.filter((i) => i.selectableAsAddon).map((i) => i.id));

export default function App() {
  const [plan, setPlan] = useState<PlanState>(() => {
    try {
      const raw = localStorage.getItem(PLAN_STORAGE_KEY);
      if (!raw) return DEFAULT_PLAN;
      const parsed = JSON.parse(raw) as Partial<PlanState>;
      const validBase =
        typeof parsed.selectedBaseId === 'string' && VALID_BASE_IDS.has(parsed.selectedBaseId)
          ? parsed.selectedBaseId
          : DEFAULT_PLAN.selectedBaseId;
      const validAddons = Array.isArray(parsed.selectedAddonIds)
        ? parsed.selectedAddonIds.filter(
            (v): v is string => typeof v === 'string' && VALID_ADDON_IDS.has(v),
          )
        : DEFAULT_PLAN.selectedAddonIds;
      const dedupedAddons =
        validAddons.includes('frsc-student') && validAddons.includes('frsc-external')
          ? validAddons.filter((id) => id !== 'frsc-external')
          : validAddons;
      return {
        selectedBaseId: validBase,
        includeRegistration:
          typeof parsed.includeRegistration === 'boolean'
            ? parsed.includeRegistration
            : DEFAULT_PLAN.includeRegistration,
        selectedAddonIds: dedupedAddons,
      };
    } catch {
      return DEFAULT_PLAN;
    }
  });

  const [priceSheetOpen, setPriceSheetOpen] = useState(false);
  const [serviceInquiryNote, setServiceInquiryNote] = useState<string>('');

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
    setPlan((prev) => {
      const wasNonStudent =
        prev.selectedBaseId === 'corporate-seminar' || prev.selectedBaseId === 'external-only';
      const isNonStudent = id === 'corporate-seminar' || id === 'external-only';
      return {
        ...prev,
        selectedBaseId: id,
        includeRegistration: isNonStudent
          ? false
          : wasNonStudent
            ? true
            : prev.includeRegistration,
      };
    });
  };

  const handleAddonToggle = (id: string) => {
    setPlan((prev) => {
      const exists = prev.selectedAddonIds.includes(id);
      if (exists) {
        return {
          ...prev,
          selectedAddonIds: prev.selectedAddonIds.filter((item) => item !== id),
        };
      }
      // FRSC student and external registrations are mutually exclusive
      const mutuallyExclusive =
        id === 'frsc-student' ? 'frsc-external' : id === 'frsc-external' ? 'frsc-student' : null;
      const baseList = mutuallyExclusive
        ? prev.selectedAddonIds.filter((item) => item !== mutuallyExclusive)
        : prev.selectedAddonIds;
      return {
        ...prev,
        selectedAddonIds: [...baseList, id],
      };
    });
  };

  const handleSelectCourseAndScroll = (courseId: string) => {
    handleBaseChange(courseId);
    scrollToSection('pricing');
  };

  const handleInquireService = (serviceLabel: string) => {
    setServiceInquiryNote(serviceLabel);
    setPlan((prev) => ({
      ...prev,
      selectedBaseId: 'external-only',
      includeRegistration: false,
    }));
    scrollToSection('contact');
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
          onInquireService={handleInquireService}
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
          serviceInquiryNote={serviceInquiryNote}
        />
      </main>

      <Footer />

      <PriceSheetModal open={priceSheetOpen} onClose={() => setPriceSheetOpen(false)} />
    </div>
  );
}
