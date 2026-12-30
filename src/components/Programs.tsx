import {ArrowUpRight} from 'lucide-react';
import {OFFICIAL_SERVICES, PRICE_LIST, formatNairaCompact} from '../data/schoolData';

interface ProgramsProps {
  selectedBaseId: string;
  onSelectCourseAndScroll: (courseId: string) => void;
  onInquireService: (serviceLabel: string) => void;
}

const MANUAL_TRACKS = PRICE_LIST.filter(
  (item) => item.category === 'training' && item.selectableAsBase,
);

export function Programs({
  selectedBaseId,
  onSelectCourseAndScroll,
  onInquireService,
}: ProgramsProps) {
  const handleServiceAction = (targetId: string, title: string) => {
    if (targetId === 'licence-renewal' || targetId === 'vehicle-particulars') {
      onInquireService(title);
      return;
    }
    if (targetId === 'licence-services') {
      onSelectCourseAndScroll('external-only');
      return;
    }
    onSelectCourseAndScroll(targetId);
  };

  return (
    <section
      id="programs"
      className="scroll-mt-20 border-b border-[#E0D9D2] bg-[#FAF9F7] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#E0D9D2] pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#74222D]">What We Do · 6 Core Services</p>
            <h2
              className="font-display mt-2 font-bold tracking-tight text-[#1C1718] leading-[1.06]"
              style={{fontSize: 'clamp(2rem, 3.6vw, 3rem)'}}
            >
              Complete driver training and licensing services.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#5C5254]">
            A Federal Government Approved driving school handling practical training, licence
            facilitation, renewals, vehicle particulars, home coaching, and corporate seminars.
          </p>
        </div>

        {/* Clean 6-item official service directory */}
        <div className="mt-8 grid grid-cols-1 divide-y divide-[#E0D9D2] border-b border-[#E0D9D2] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-3">
          {OFFICIAL_SERVICES.map((service) => (
            <button
              key={service.number}
              type="button"
              onClick={() => handleServiceAction(service.targetId, service.title)}
              className="group flex flex-col justify-between gap-3 py-5 pr-5 text-left transition-colors duration-150 sm:border-b sm:border-[#E0D9D2] sm:py-6 hover:bg-[#F2EFEA]/60 sm:px-4"
            >
              <div>
                <div className="flex items-baseline justify-between gap-3">
                  <span className="font-mono-num text-xs font-semibold text-[#74222D]">
                    {service.number}.
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 text-[#786D6F] transition-colors group-hover:text-[#74222D]"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="font-display mt-2 text-xl font-bold tracking-tight text-[#1C1718] sm:text-2xl">
                  {service.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#5C5254]">
                  {service.description}
                </p>
              </div>
            </button>
          ))}
        </div>

        {/* Asymmetric editorial breakdown of training tracks */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* 01. Manual Car Training — wide focal card */}
          <div className="flex flex-col justify-between rounded-xl border border-[#E0D9D2] bg-white p-6 sm:p-8 lg:col-span-2">
            <div>
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-display text-2xl font-bold tracking-tight text-[#1C1718] sm:text-3xl">
                  We Train Drivers — Manual Car Tracks
                </h3>
                <span className="text-xs font-medium text-[#5C5254] whitespace-nowrap shrink-0">
                  5 to 25 learning days
                </span>
              </div>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#5C5254] sm:text-base">
                Hands-on manual transmission instruction covering clutch balancing, smooth gear
                progression, hill starts, reversing, parallel parking, and active traffic judgment
                around Rumuagholu and greater Port Harcourt.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-5">
                {MANUAL_TRACKS.map((track) => {
                  const isActive = selectedBaseId === track.id;
                  const shortWeeks = track.label.replace(' (', '\n').replace(')', '').split('\n')[0];
                  const shortDays = track.durationLabel.replace(' learning', '');
                  return (
                    <button
                      key={track.id}
                      type="button"
                      onClick={() => onSelectCourseAndScroll(track.id)}
                      className={`flex flex-col items-start rounded-lg border p-3.5 text-left transition-colors duration-150 ${
                        isActive
                          ? 'border-[#74222D] bg-[#FAF3F4]'
                          : 'border-[#E0D9D2] bg-[#FAF9F7] hover:border-[#74222D]/60'
                      }`}
                    >
                      <span className="text-xs font-semibold text-[#1C1718]">{shortWeeks}</span>
                      <span className="mt-0.5 text-xs text-[#5C5254]">{shortDays}</span>
                      <span className="font-mono-num mt-3 text-sm font-semibold text-[#74222D]">
                        {formatNairaCompact(track.price)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#E0D9D2] pt-5 text-sm">
              <span className="text-[#5C5254]">
                Vehicle provided · Registration fee of{' '}
                <strong className="font-mono-num font-semibold text-[#1C1718]">₦4,000</strong> applies
                to new students
              </span>
              <button
                type="button"
                onClick={() => onSelectCourseAndScroll('four-weeks')}
                className="inline-flex items-center gap-1 font-semibold text-[#74222D] transition-colors hover:text-[#4A151D] whitespace-nowrap shrink-0"
              >
                <span>Below is our price list</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* 02. Home Services Coaching */}
          <div className="flex flex-col justify-between rounded-xl border border-[#E0D9D2] bg-[#4A151D] p-6 text-[#FAF9F7] sm:p-8">
            <div>
              <p className="text-xs font-medium text-[#EAE4DE]/80">Private Doorstep Track</p>
              <h3 className="font-display mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
                Home Services Coaching
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#EAE4DE]">
                Prefer to learn directly from your neighbourhood? An instructor meets you for two
                full weeks of one-on-one practical sessions.
              </p>

              <div className="mt-6 divide-y divide-[#FAF9F7]/15 border-t border-b border-[#FAF9F7]/15">
                <button
                  type="button"
                  onClick={() => onSelectCourseAndScroll('home-own-car')}
                  className="flex w-full items-center justify-between gap-3 py-3.5 text-left transition-colors hover:text-[#F4E8EA]"
                >
                  <div>
                    <p className="text-sm font-semibold">With Your Car</p>
                    <p className="text-xs text-[#EAE4DE]/75">Two weeks · Private vehicle</p>
                  </div>
                  <span className="font-mono-num text-base font-semibold whitespace-nowrap shrink-0">
                    ₦50,000
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => onSelectCourseAndScroll('home-school-car')}
                  className="flex w-full items-center justify-between gap-3 py-3.5 text-left transition-colors hover:text-[#F4E8EA]"
                >
                  <div>
                    <p className="text-sm font-semibold">With School Car</p>
                    <p className="text-xs text-[#EAE4DE]/75">Two weeks · Branded fleet</p>
                  </div>
                  <span className="font-mono-num text-base font-semibold whitespace-nowrap shrink-0">
                    ₦60,000
                  </span>
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onSelectCourseAndScroll('home-school-car')}
              className="mt-6 inline-flex items-center justify-between rounded-md bg-[#FAF9F7] px-4 py-2.5 text-sm font-semibold text-[#4A151D] transition-colors hover:bg-[#F4E8EA]"
            >
              <span>Select Home Service</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* 03. Licensing, Renewals & Vehicle Particulars */}
          <div className="flex flex-col justify-between rounded-xl border border-[#E0D9D2] bg-[#F2EFEA] p-6 sm:p-8">
            <div>
              <p className="text-xs font-medium text-[#5C5254]">Licensing & Renewals</p>
              <h3 className="font-display mt-2 text-2xl font-bold tracking-tight text-[#1C1718] sm:text-3xl">
                Licences & Vehicle Particulars
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#5C5254]">
                Assistance with new driver’s licences, licence renewals, and vehicle particulars—call
                or message us for current renewal documentation requirements.
              </p>
              <ul className="mt-5 space-y-2.5 text-sm text-[#1C1718]">
                <li className="flex items-center justify-between border-b border-[#E0D9D2] pb-2">
                  <span>Facilitating of Driver’s Licence</span>
                  <span className="text-xs font-medium text-[#74222D]">FRSC Reg.</span>
                </li>
                <li className="flex items-center justify-between border-b border-[#E0D9D2] pb-2">
                  <span>Renewal of Driver’s Licence</span>
                  <span className="text-xs font-medium text-[#5C5254]">Call for fee</span>
                </li>
                <li className="flex items-center justify-between border-b border-[#E0D9D2] pb-2">
                  <span>Renewal of Vehicle Particulars</span>
                  <span className="text-xs font-medium text-[#5C5254]">Call for fee</span>
                </li>
                <li className="flex items-center justify-between pb-1">
                  <span>FRSC Reg. (Student / External)</span>
                  <span className="font-mono-num font-medium">₦8k / ₦10k</span>
                </li>
              </ul>
            </div>
            <button
              type="button"
              onClick={() => onInquireService("Driver's Licence / Vehicle Particulars Renewal")}
              className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-[#74222D] transition-colors hover:text-[#4A151D]"
            >
              <span>Inquire about renewals</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* 04. Corporate Driving Seminars */}
          <div className="flex flex-col justify-between rounded-xl border border-[#E0D9D2] bg-white p-6 sm:p-8 lg:col-span-2">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-start">
              <div className="md:col-span-8">
                <p className="text-xs font-medium text-[#74222D]">Corporate Organizations</p>
                <h3 className="font-display mt-2 text-2xl font-bold tracking-tight text-[#1C1718] sm:text-3xl">
                  Corporate Seminar for Corporate Organizations
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#5C5254] sm:text-base">
                  A focused two-hour seminar designed for corporate organizations, operations teams,
                  and company drivers in Rivers State. Covers defensive driving habits, accident
                  prevention, traffic law compliance, and practical vehicle inspection routines.
                </p>
              </div>
              <div className="rounded-lg border border-[#E0D9D2] bg-[#FAF9F7] p-5 md:col-span-4">
                <p className="text-xs font-medium text-[#5C5254]">Standard Session Fee</p>
                <p className="font-mono-num mt-1 text-2xl font-semibold text-[#1C1718]">₦400,000</p>
                <p className="mt-1 text-xs text-[#5C5254]">Two hours · On-site or arranged venue</p>
                <button
                  type="button"
                  onClick={() => onSelectCourseAndScroll('corporate-seminar')}
                  className="mt-4 inline-flex w-full items-center justify-center rounded-md bg-[#1C1718] px-4 py-2.5 text-sm font-semibold text-[#FAF9F7] transition-colors hover:bg-[#74222D] whitespace-nowrap"
                >
                  Book Corporate Seminar
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
