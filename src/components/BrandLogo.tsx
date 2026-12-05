interface BrandLogoProps {
  tone?: 'dark' | 'light';
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export function BrandLogo({ tone = 'dark', className = '', size = 'md' }: BrandLogoProps) {
  const heightClass = size === 'sm' ? 'h-5' : size === 'lg' ? 'h-9 sm:h-11' : 'h-6 sm:h-7';
  const base = import.meta.env.BASE_URL;
  const src =
    tone === 'dark'
      ? `${base}images/legavyne-logo-dark.png`
      : `${base}images/legavyne-logo-light.png`;

  return (
    <span className={`inline-flex items-center select-none ${heightClass} ${className}`}>
      <img
        src={src}
        alt="LEGAVYNE"
        className="h-full w-auto object-contain"
        draggable={false}
      />
    </span>
  );
}

export function InstagramIcon({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}
