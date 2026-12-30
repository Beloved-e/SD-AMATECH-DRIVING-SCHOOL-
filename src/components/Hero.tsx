import {useRef, useState} from 'react';
import {ArrowRight, Pause, Phone, Play} from 'lucide-react';
import {SCHOOL_INFO, formatNairaCompact} from '../data/schoolData';

interface HeroProps {
  onViewPricing: () => void;
  onStartEnrollment: () => void;
}

export function Hero({onViewPricing, onStartEnrollment}: HeroProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  const togglePlayback = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      el.play().catch(() => setIsPlaying(false));
    } else {
      el.pause();
    }
  };

  return (
    <section id="top" className="border-b border-[#E0D9D2] bg-[#FAF9F7]">
      <div className="mx-auto max-w-6xl px-5 pt-10 pb-12 sm:px-8 lg:pt-14 lg:pb-16">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="mb-4 text-sm font-medium text-[#74222D]">
                {SCHOOL_INFO.accreditation} · {SCHOOL_INFO.cityState}
              </p>

              <h1
                className="font-display font-bold tracking-tight text-[#1C1718] leading-[1.02]"
                style={{fontSize: 'clamp(2.75rem, 5vw, 4.35rem)'}}
              >
                {SCHOOL_INFO.name}
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#5C5254] sm:text-lg">
                Driver training, driver’s licence facilitation and renewal, renewal of vehicle
                particulars, home services coaching, and corporate seminars—at Jesus Plaza, by
                Deeper Life Junction, Rumuagholu.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-[#E0D9D2]">
              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onStartEnrollment}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md bg-[#74222D] px-6 py-3 text-sm font-semibold text-[#FAF9F7] transition-colors duration-150 hover:bg-[#611C26] whitespace-nowrap shrink-0"
                >
                  <span>Start Registration</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={onViewPricing}
                  className="inline-flex min-h-[46px] items-center justify-center rounded-md border border-[#1C1718]/20 bg-transparent px-6 py-3 text-sm font-semibold text-[#1C1718] transition-colors duration-150 hover:border-[#74222D] hover:text-[#74222D] whitespace-nowrap shrink-0"
                >
                  View April 2026 Fees
                </button>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[#5C5254]">
                <a
                  href={`tel:${SCHOOL_INFO.phones[0].raw}`}
                  className="inline-flex items-center gap-1.5 font-medium text-[#1C1718] transition-colors hover:text-[#74222D]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#74222D]" aria-hidden="true" />
                  <span className="font-mono-num">{SCHOOL_INFO.phones[0].display}</span>
                </a>
                <span aria-hidden="true" className="text-[#C6BBAE]">
                  ·
                </span>
                <a
                  href={`tel:${SCHOOL_INFO.phones[1].raw}`}
                  className="font-mono-num font-medium text-[#1C1718] transition-colors hover:text-[#74222D]"
                >
                  {SCHOOL_INFO.phones[1].display}
                </a>
              </div>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-xl border border-[#E0D9D2] bg-[#290B10] lg:col-span-6 min-h-[300px] sm:min-h-[380px] lg:min-h-[460px]">
            {!videoFailed ? (
              <video
                ref={videoRef}
                poster={SCHOOL_INFO.assets.carPoster}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                onError={() => setVideoFailed(true)}
                className="h-full w-full object-cover"
                aria-label="S.D. Amatech Driving School branded maroon manual training vehicle"
              >
                <source src={SCHOOL_INFO.assets.carVideoOptimized} type="video/mp4" />
                <source src={SCHOOL_INFO.assets.carVideo} type="video/mp4" />
              </video>
            ) : (
              <img
                src={SCHOOL_INFO.assets.carPoster}
                alt="S.D. Amatech Driving School branded maroon manual training vehicle"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            )}

            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1C1718]/85 via-[#1C1718]/20 to-transparent" />

            <div className="absolute right-0 bottom-0 left-0 flex items-end justify-between gap-4 p-5 sm:p-6">
              <div>
                <p className="font-display text-2xl font-bold tracking-tight text-[#FAF9F7]">
                  S.D. Amatech Training Fleet
                </p>
                <p className="mt-0.5 text-sm text-[#EAE4DE]">
                  Manual car lessons · Practical daily sessions
                </p>
              </div>

              {!videoFailed && (
                <button
                  type="button"
                  onClick={togglePlayback}
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-[#FAF9F7]/30 bg-[#1C1718]/65 text-[#FAF9F7] backdrop-blur-sm transition-colors hover:bg-[#74222D]"
                  aria-label={isPlaying ? 'Pause training vehicle video' : 'Play training vehicle video'}
                >
                  {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Full-width 4-column summary strip */}
        <div className="mt-10 grid grid-cols-2 divide-y divide-[#E0D9D2] rounded-lg border border-[#E0D9D2] bg-[#F2EFEA] sm:mt-12 md:grid-cols-4 md:divide-x md:divide-y-0">
          <div className="p-5 sm:p-6">
            <p className="text-xs font-medium text-[#5C5254]">Opening Days</p>
            <p className="mt-1.5 text-lg font-semibold text-[#1C1718] sm:text-xl">
              {SCHOOL_INFO.openingDays}
            </p>
          </div>
          <div className="p-5 sm:p-6">
            <p className="text-xs font-medium text-[#5C5254]">Time of Operation</p>
            <p className="font-mono-num mt-1.5 text-lg font-semibold text-[#1C1718] sm:text-xl">
              9am – 5pm
            </p>
          </div>
          <div className="p-5 sm:p-6">
            <p className="text-xs font-medium text-[#5C5254]">Registration Fee</p>
            <p className="font-mono-num mt-1.5 text-lg font-semibold text-[#1C1718] sm:text-xl">
              {formatNairaCompact(SCHOOL_INFO.registrationFee)}
            </p>
          </div>
          <div className="p-5 sm:p-6">
            <p className="text-xs font-medium text-[#5C5254]">Status</p>
            <p className="mt-1.5 text-lg font-semibold text-[#1C1718] sm:text-xl">
              FG Approved School
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
