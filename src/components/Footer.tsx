import {SCHOOL_INFO} from '../data/schoolData';
import {BrandMark} from './BrandMark';

export function Footer() {
  return (
    <footer className="bg-[#1C1718] text-[#EAE4DE]">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-14">
        <div className="grid grid-cols-1 gap-10 border-b border-[#FAF9F7]/15 pb-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <a href="#top" className="inline-flex items-center gap-2.5 text-[#FAF9F7]">
              <BrandMark className="h-8 w-8 shrink-0" />
              <span className="font-display text-2xl font-bold tracking-tight">
                {SCHOOL_INFO.name}
              </span>
            </a>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#C6BBAE]">
              {SCHOOL_INFO.accreditation}. Driver training, licence facilitation and renewals,
              vehicle particulars renewal, home services coaching, and corporate seminars.
            </p>
            <p className="mt-2.5 text-xs font-medium text-[#EAE4DE]">
              Open {SCHOOL_INFO.openingDays} · {SCHOOL_INFO.openingHours}
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-semibold text-[#FAF9F7]">Navigation</p>
            <ul className="mt-3 space-y-2 text-sm text-[#C6BBAE]">
              <li>
                <a href="#programs" className="transition-colors hover:text-[#FAF9F7]">
                  Training Programs
                </a>
              </li>
              <li>
                <a href="#pricing" className="transition-colors hover:text-[#FAF9F7]">
                  April 2026 Price List
                </a>
              </li>
              <li>
                <a href="#licensing" className="transition-colors hover:text-[#FAF9F7]">
                  Enrollment & FRSC Path
                </a>
              </li>
              <li>
                <a href="#contact" className="transition-colors hover:text-[#FAF9F7]">
                  Contact & Registration
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-semibold text-[#FAF9F7]">Location & Direct Lines</p>
            <p className="mt-3 text-sm leading-relaxed text-[#C6BBAE]">{SCHOOL_INFO.address}</p>
            <div className="mt-3 space-y-1 text-sm">
              <p className="font-mono-num">
                <a
                  href={`tel:${SCHOOL_INFO.phones[0].raw}`}
                  className="text-[#FAF9F7] transition-colors hover:text-[#C88A2E]"
                >
                  {SCHOOL_INFO.phones[0].display}
                </a>
                <span className="mx-2 text-[#C6BBAE]/50">·</span>
                <a
                  href={`tel:${SCHOOL_INFO.phones[1].raw}`}
                  className="text-[#FAF9F7] transition-colors hover:text-[#C88A2E]"
                >
                  {SCHOOL_INFO.phones[1].display}
                </a>
              </p>
              <p>
                <a
                  href={`mailto:${SCHOOL_INFO.email}`}
                  className="text-[#C6BBAE] transition-colors hover:text-[#FAF9F7]"
                >
                  {SCHOOL_INFO.email}
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-2 pt-6 text-xs text-[#C6BBAE] sm:flex-row sm:items-center">
          <p>© 2026 {SCHOOL_INFO.name}. All rights reserved.</p>
          <p>Port Harcourt, Rivers State, Nigeria</p>
        </div>
      </div>
    </footer>
  );
}
