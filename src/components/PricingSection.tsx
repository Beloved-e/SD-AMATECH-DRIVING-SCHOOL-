import {useState} from 'react';
import {ArrowRight, Check, FileText} from 'lucide-react';
import {
  PRICE_LIST,
  SCHOOL_INFO,
  formatNaira,
  formatNairaCompact,
  type PriceCategory,
} from '../data/schoolData';

interface PricingSectionProps {
  selectedBaseId: string;
  onBaseChange: (id: string) => void;
  includeRegistration: boolean;
  onRegistrationToggle: (val: boolean) => void;
  selectedAddonIds: string[];
  onAddonToggle: (id: string) => void;
  estimatedTotal: number;
  onProceedToForm: () => void;
  onOpenOriginalSheet: () => void;
}

const FILTER_TABS: {id: PriceCategory; label: string}[] = [
  {id: 'all', label: 'All Fees'},
  {id: 'training', label: 'Training Weeks'},
  {id: 'documents', label: 'Permits & Docs'},
  {id: 'special', label: 'Home & Corporate'},
];

export function PricingSection({
  selectedBaseId,
  onBaseChange,
  includeRegistration,
  onRegistrationToggle,
  selectedAddonIds,
  onAddonToggle,
  estimatedTotal,
  onProceedToForm,
  onOpenOriginalSheet,
}: PricingSectionProps) {
  const [filter, setFilter] = useState<PriceCategory>('all');

  const filteredItems =
    filter === 'all' ? PRICE_LIST : PRICE_LIST.filter((item) => item.category === filter);

  const baseOptions = PRICE_LIST.filter((item) => item.selectableAsBase);
  const addonOptions = PRICE_LIST.filter((item) => item.selectableAsAddon);
  const activeBase = PRICE_LIST.find((item) => item.id === selectedBaseId);

  return (
    <section id="pricing" className="scroll-mt-20 border-b border-[#E0D9D2] bg-[#F2EFEA] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-5 border-b border-[#E0D9D2] pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#74222D]">Official Schedule · April 2026</p>
            <h2
              className="font-display mt-2 font-bold tracking-tight text-[#1C1718] leading-[1.06]"
              style={{fontSize: 'clamp(2rem, 3.6vw, 3rem)'}}
            >
              Below is our price list.
            </h2>
            <p className="mt-2 text-sm text-[#5C5254]">
              Call <span className="font-mono-num font-medium text-[#1C1718]">0802 578 9274</span>{' '}
              or <span className="font-mono-num font-medium text-[#1C1718]">0806 835 0942</span> for
              current driver’s licence renewal and vehicle particulars renewal fees.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenOriginalSheet}
            className="inline-flex min-h-[42px] items-center gap-2 self-start rounded-md border border-[#1C1718]/20 bg-white px-4 py-2 text-sm font-medium text-[#1C1718] transition-colors hover:border-[#74222D] hover:text-[#74222D] md:self-auto whitespace-nowrap shrink-0"
          >
            <FileText className="h-4 w-4 text-[#74222D]" aria-hidden="true" />
            <span>View Original Price Sheet</span>
          </button>
        </div>

        <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Left: Complete 14-item April 2026 tabular ledger */}
          <div className="lg:col-span-7">
            <div className="mb-5 flex flex-wrap items-center gap-1 rounded-lg bg-[#E7E2DB] p-1">
              {FILTER_TABS.map((tab) => {
                const active = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setFilter(tab.id)}
                    className={`rounded-md px-3.5 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-white text-[#1C1718] shadow-sm'
                        : 'text-[#5C5254] hover:text-[#1C1718]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="overflow-hidden rounded-xl border border-[#E0D9D2] bg-white">
              <div className="flex items-center justify-between border-b border-[#E0D9D2] bg-[#FAF3F4] px-5 py-3.5">
                <span className="text-sm font-semibold text-[#4A151D]">Registration Fee</span>
                <span className="font-mono-num text-sm font-semibold text-[#4A151D]">
                  {formatNaira(SCHOOL_INFO.registrationFee)}
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[460px] border-collapse text-left">
                  <thead>
                    <tr className="border-b border-[#E0D9D2] bg-[#FAF9F7] text-xs font-semibold text-[#5C5254]">
                      <th className="py-3 pl-5 pr-2 w-12">S/N</th>
                      <th className="py-3 px-2">Course / Item</th>
                      <th className="py-3 px-2">Type</th>
                      <th className="py-3 pl-2 pr-5 text-right">Fee (NGN)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E0D9D2]/80 text-sm">
                    {filteredItems.map((item) => {
                      const isSelected =
                        selectedBaseId === item.id || selectedAddonIds.includes(item.id);
                      return (
                        <tr
                          key={item.id}
                          onClick={() => {
                            if (item.selectableAsBase) onBaseChange(item.id);
                            else if (item.selectableAsAddon) onAddonToggle(item.id);
                          }}
                          className={`cursor-pointer transition-colors duration-150 ${
                            isSelected ? 'bg-[#FAF3F4]/70' : 'hover:bg-[#FAF9F7]'
                          }`}
                        >
                          <td className="font-mono-num py-3.5 pl-5 pr-2 text-xs text-[#5C5254]">
                            {item.sn}.
                          </td>
                          <td className="py-3.5 px-2">
                            <p className="font-medium text-[#1C1718]">{item.label}</p>
                          </td>
                          <td className="py-3.5 px-2 text-xs text-[#5C5254] whitespace-nowrap">
                            {item.carType}
                          </td>
                          <td className="font-mono-num py-3.5 pl-2 pr-5 text-right font-semibold text-[#1C1718] whitespace-nowrap">
                            {formatNaira(item.price)}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
              <div className="border-t border-[#E0D9D2] bg-[#FAF9F7] px-5 py-3 text-xs text-[#5C5254]">
                Click any row to add or select it inside the Fee Estimator.
              </div>
            </div>
          </div>

          {/* Right: Interactive Tuition Estimator */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="rounded-xl border border-[#E0D9D2] bg-white p-6">
              <h3 className="font-display text-2xl font-bold tracking-tight text-[#1C1718]">
                Fee Estimator
              </h3>
              <p className="mt-1 text-sm text-[#5C5254]">
                Build your training plan and pre-fill your enrollment inquiry.
              </p>

              <div className="mt-5">
                <label
                  htmlFor="base-program-select"
                  className="block text-xs font-semibold text-[#1C1718]"
                >
                  Select Primary Course or Service
                </label>
                <select
                  id="base-program-select"
                  value={selectedBaseId}
                  onChange={(e) => onBaseChange(e.target.value)}
                  className="mt-1.5 block min-h-[44px] w-full rounded-md border border-[#E0D9D2] bg-[#FAF9F7] px-3 py-2 text-sm font-medium text-[#1C1718] transition-colors focus:border-[#74222D] focus:outline-none"
                >
                  {baseOptions.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.label} — {formatNairaCompact(item.price)}
                    </option>
                  ))}
                  <option value="external-only">Documents / External FRSC Only — ₦0</option>
                </select>
                {activeBase && (
                  <p className="mt-1.5 text-xs text-[#5C5254]">{activeBase.summary}</p>
                )}
              </div>

              <div className="mt-5 border-t border-[#E0D9D2] pt-4">
                <p className="text-xs font-semibold text-[#1C1718]">Registration & Add-ons</p>

                <div className="mt-3 space-y-2">
                  <button
                    type="button"
                    onClick={() => onRegistrationToggle(!includeRegistration)}
                    className={`flex min-h-[42px] w-full items-center justify-between rounded-md border px-3 py-2 text-left text-sm transition-colors ${
                      includeRegistration
                        ? 'border-[#74222D] bg-[#FAF3F4] text-[#1C1718]'
                        : 'border-[#E0D9D2] bg-[#FAF9F7] text-[#5C5254] hover:border-[#74222D]/50'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <span
                        className={`inline-flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                          includeRegistration
                            ? 'border-[#74222D] bg-[#74222D] text-white'
                            : 'border-[#C6BBAE] bg-white'
                        }`}
                      >
                        {includeRegistration && <Check className="h-3 w-3" aria-hidden="true" />}
                      </span>
                      <span className="font-medium">New Student Registration</span>
                    </span>
                    <span className="font-mono-num text-xs font-semibold whitespace-nowrap shrink-0">
                      {formatNairaCompact(SCHOOL_INFO.registrationFee)}
                    </span>
                  </button>

                  {addonOptions.map((addon) => {
                    const checked = selectedAddonIds.includes(addon.id);
                    return (
                      <button
                        key={addon.id}
                        type="button"
                        onClick={() => onAddonToggle(addon.id)}
                        className={`flex min-h-[42px] w-full items-center justify-between gap-2 rounded-md border px-3 py-2 text-left text-sm transition-colors ${
                          checked
                            ? 'border-[#74222D] bg-[#FAF3F4] text-[#1C1718]'
                            : 'border-[#E0D9D2] bg-[#FAF9F7] text-[#5C5254] hover:border-[#74222D]/50'
                        }`}
                      >
                        <span className="flex items-center gap-2.5">
                          <span
                            className={`inline-flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                              checked
                                ? 'border-[#74222D] bg-[#74222D] text-white'
                                : 'border-[#C6BBAE] bg-white'
                            }`}
                          >
                            {checked && <Check className="h-3 w-3" aria-hidden="true" />}
                          </span>
                          <span className="font-medium leading-tight">{addon.label}</span>
                        </span>
                        <span className="font-mono-num text-xs font-semibold whitespace-nowrap shrink-0">
                          {formatNairaCompact(addon.price)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-6 border-t border-[#E0D9D2] pt-5">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-sm font-medium text-[#5C5254]">Estimated Total</span>
                  <span className="font-mono-num text-2xl font-bold text-[#1C1718]">
                    {formatNaira(estimatedTotal)}
                  </span>
                </div>
                <p className="mt-1 text-xs text-[#5C5254]">
                  Based on the official April 2026 schedule. Payable upon confirmation.
                </p>

                <button
                  type="button"
                  onClick={onProceedToForm}
                  className="mt-5 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-md bg-[#74222D] px-5 py-3 text-sm font-semibold text-[#FAF9F7] transition-colors duration-150 hover:bg-[#611C26]"
                >
                  <span>Reserve This Plan</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
