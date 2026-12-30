import {ExternalLink, MapPin} from 'lucide-react';
import {ENROLLMENT_STEPS, SCHOOL_INFO} from '../data/schoolData';

export function JourneyAndFleet() {
  return (
    <section id="licensing" className="scroll-mt-20 border-b border-[#E0D9D2] bg-[#FAF9F7] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="text-sm font-medium text-[#74222D]">Enrollment & Licensing Path</p>
              <h2
                className="font-display mt-2 font-bold tracking-tight text-[#1C1718] leading-[1.06]"
                style={{fontSize: 'clamp(2rem, 3.6vw, 3rem)'}}
              >
                Three clear steps from first day to licence processing.
              </h2>
              <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#5C5254] sm:text-base">
                Whether you are learning from scratch or registering externally for your FRSC
                certificate, every stage is guided directly by our instructors at Rumuagholu.
              </p>

              <div className="mt-8 divide-y divide-[#E0D9D2] border-t border-b border-[#E0D9D2]">
                {ENROLLMENT_STEPS.map((item) => (
                  <div key={item.step} className="grid grid-cols-12 gap-4 py-5">
                    <span className="font-mono-num col-span-2 text-sm font-semibold text-[#74222D]">
                      {item.step}.
                    </span>
                    <div className="col-span-10">
                      <h3 className="text-base font-semibold text-[#1C1718]">{item.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#5C5254]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-lg border border-[#E0D9D2] bg-[#F2EFEA] p-5">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#74222D]" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-[#1C1718]">Training Location</p>
                  <p className="mt-0.5 text-sm text-[#5C5254]">{SCHOOL_INFO.address}</p>
                  <p className="mt-1 text-xs font-medium text-[#74222D]">
                    {SCHOOL_INFO.openingDays} · {SCHOOL_INFO.openingHours}
                  </p>
                </div>
              </div>
              <a
                href={SCHOOL_INFO.mapsQueryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#74222D] transition-colors hover:text-[#4A151D] whitespace-nowrap shrink-0"
              >
                <span>Open Directions</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="flex flex-col gap-5 lg:col-span-6">
            <div className="relative flex-1 overflow-hidden rounded-xl border border-[#E0D9D2] bg-[#290B10] min-h-[280px]">
              <img
                src={SCHOOL_INFO.assets.carPoster}
                alt="Side branding of the maroon S.D. Amatech Driving School training car showing phone numbers 08025789274 and 08068350942"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1C1718]/80 via-transparent to-transparent" />
              <div className="absolute right-0 bottom-0 left-0 p-5">
                <p className="text-xs font-medium text-[#EAE4DE]/85">Official Branded Vehicle</p>
                <p className="mt-0.5 text-base font-semibold text-[#FAF9F7]">
                  Easy to spot around Deeper Life Junction & Rumuagholu
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-lg border border-[#E0D9D2] bg-white p-5">
                <p className="text-xs font-semibold text-[#74222D]">For New Students</p>
                <p className="mt-2 text-sm leading-relaxed text-[#5C5254]">
                  Practical manual lessons run Monday to Friday (5 days per week). Bring comfortable
                  flat shoes for smooth clutch and brake feel.
                </p>
              </div>
              <div className="rounded-lg border border-[#E0D9D2] bg-white p-5">
                <p className="text-xs font-semibold text-[#74222D]">External Candidates</p>
                <p className="mt-2 text-sm leading-relaxed text-[#5C5254]">
                  Already driving? Call ahead to process FRSC certificate registration for licence
                  applications (₦10,000 external rate).
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
