interface BrandMarkProps {
  className?: string;
}

export function BrandMark({className = 'h-8 w-8'}: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="40" height="40" rx="8" fill="#74222D" />
      <circle cx="20" cy="20" r="11" stroke="#FAF9F7" strokeWidth="2.5" />
      <circle cx="20" cy="20" r="2.75" fill="#FAF9F7" />
      <path d="M9.5 18.5H17.2" stroke="#FAF9F7" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M22.8 18.5H30.5" stroke="#FAF9F7" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M20 22.8V30.5" stroke="#FAF9F7" strokeWidth="2.5" strokeLinecap="round" />
      <rect x="18" y="6" width="4" height="2.2" rx="1" fill="#C88A2E" />
    </svg>
  );
}
