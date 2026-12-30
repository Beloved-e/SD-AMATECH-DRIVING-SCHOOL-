import {ArrowUpRight} from 'lucide-react';
import {PRICE_LIST, formatNairaCompact} from '../data/schoolData';

interface ProgramsProps {
  selectedBaseId: string;
  onSelectCourseAndScroll: (courseId: string) => void;
}

const MANUAL_TRACKS = PRICE_LIST.filter(
  (item) => item.category === 'training' && item.selectableAsBase,
);

export function Programs({selectedBaseId, onSelectCourseAndScroll}: ProgramsProps) {
  return (
    <section id="programs" className="scroll-mt-20 border-b border-[#E0D9D2] bg-[#FAF9F7] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#E0D9D2] pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#74222D]">Training Programs</p>
            <h2
              className="font-display mt-2 font-bold tracking-tight text-[#1C1718] leading-[1.06]"
              style={{fontSize: 'clamp(2rem, 3.6vw, 3rem)'}}
            >
              Structured lessons built for everyday Nigerian roads.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#5C5254]">
            Choose a pace that matches your experience level—from a 5-day refresher to a full 25-day
            manual driving foundation or private doorstep lessons.
          </p>
        </div>

        {/* Asymmetric editorial bento grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* 01. Manual Car Training — wide focal card */}
          <div className="flex flex-col justify-between rounded-xl border border-[#E0D9D2] bg-white p-6 sm:p-8 lg:col-span-2">
            <div>
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-display text-2xl font-bold tracking-tight text-[#1C1718] sm:text-3xl">
                  01. Practical Manual Car Training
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
                <span>Estimate tuition</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* 02. Home Service Coaching */}
          <div className="flex flex-col justify-between rounded-xl border border-[#E0D9D2] bg-[#4A151D] p-6 text-[#FAF9F7] sm:p-8">
            <div>
              <p className="text-xs font-medium text-[#EAE4DE]/80">Private Doorstep Track</p>
              <h3 className="font-display mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
                02. Two-Week Home Service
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

          {/* 03. Permits & FRSC Documentation */}
          <div className="flex flex-col justify-between rounded-xl border border-[#E0D9D2] bg-[#F2EFEA] p-6 sm:p-8">
            <div>
              <p className="text-xs font-medium text-[#5C5254]">Compliance & Papers</p>
              <h3 className="font-display mt-2 text-2xl font-bold tracking-tight text-[#1C1718] sm:text-3xl">
                03. Permits & FRSC Licensing
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#5C5254]">
                Complete preparation from your first day on the road to your driver’s licence
                application—available to both enrolled students and external candidates.
              </p>
              <ul className="mt-5 space-y-2.5 text-sm text-[#1C1718]">
                <li className="flex items-center justify-between border-b border-[#E0D9D2] pb-2">
                  <span>Training Manual</span>
                  <span className="font-mono-num font-medium">₦6,000</span>
                </li>
                <li className="flex items-center justify-between border-b border-[#E0D9D2] pb-2">
                  <span>L Emblem (A Pair)</span>
                  <span className="font-mono-num font-medium">₦2,000</span>
                </li>
                <li className="flex items-center justify-between border-b border-[#E0D9D2] pb-2">
                  <span>Learner’s Permit</span>
                  <span className="font-mono-num font-medium">₦8,000</span>
                </li>
                <li className="flex items-center justify-between border-b border-[#E0D9D2] pb-2">
                  <span>School Certificate</span>
                  <span className="font-mono-num font-medium">₦2,000</span>
                </li>
                <li className="flex items-center justify-between pb-1">
                  <span>FRSC Reg. (Student / External)</span>
                  <span className="font-mono-num font-medium">₦8k / ₦10k</span>
                </li>
              </ul>
            </div>
          </div>

          {/* 04. Corporate Driving Seminars */}
          <div className="flex flex-col justify-between rounded-xl border border-[#E0D9D2] bg-white p-6 sm:p-8 lg:col-span-2">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-start">
              <div className="md:col-span-8">
                <p className="text-xs font-medium text-[#74222D]">Fleet & Staff Safety</p>
                <h3 className="font-display mt-2 text-2xl font-bold tracking-tight text-[#1C1718] sm:text-3xl">
                  04. Corporate Driving Seminar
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
                  Book Organization Seminar
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
