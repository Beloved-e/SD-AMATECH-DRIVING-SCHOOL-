import {useState} from 'react';
import {Menu, X} from 'lucide-react';
import {SCHOOL_INFO} from '../data/schoolData';
import {BrandMark} from './BrandMark';

interface HeaderProps {
  onEnrollClick: () => void;
}

const NAV_LINKS = [
  {label: 'Programs', href: '#programs'},
  {label: 'Pricing', href: '#pricing'},
  {label: 'Licensing', href: '#licensing'},
  {label: 'Contact', href: '#contact'},
];

export function Header({onEnrollClick}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E0D9D2] bg-[#FAF9F7]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-5 py-3.5 sm:px-8">
        <a
          href="#top"
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 text-[#1C1718] focus-visible:rounded-md"
        >
          <BrandMark className="h-7 w-7 shrink-0" />
          <span className="font-display text-2xl font-bold tracking-tight text-[#1C1718] whitespace-nowrap shrink-0">
            {SCHOOL_INFO.shortName}
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-7" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#5C5254] transition-colors duration-150 hover:text-[#74222D] hover:underline hover:underline-offset-4 whitespace-nowrap shrink-0"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onEnrollClick}
            className="hidden sm:inline-flex items-center justify-center rounded-md bg-[#74222D] px-5 py-2.5 text-sm font-semibold text-[#FAF9F7] transition-colors duration-150 hover:bg-[#611C26] whitespace-nowrap shrink-0"
          >
            Enroll Now
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#E0D9D2] text-[#1C1718] transition-colors hover:bg-[#F2EFEA] md:hidden"
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-[#E0D9D2] bg-[#FAF9F7] px-5 py-4 md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-[44px] items-center border-b border-[#E0D9D2]/60 text-base font-medium text-[#1C1718] transition-colors hover:text-[#74222D]"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onEnrollClick();
              }}
              className="mt-3 flex min-h-[44px] w-full items-center justify-center rounded-md bg-[#74222D] px-5 py-2.5 text-sm font-semibold text-[#FAF9F7] transition-colors hover:bg-[#611C26]"
            >
              Enroll Now
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
