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

export function WhatsAppIcon({
  size = 18,
  colored = false,
}: {
  size?: number;
  colored?: boolean;
}) {
  if (colored) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M12 2C6.48 2 2 6.38 2 11.78c0 1.94.58 3.74 1.57 5.25L2.4 21.6l4.74-1.22A10.1 10.1 0 0 0 12 21.56c5.52 0 10-4.38 10-9.78S17.52 2 12 2Z"
          fill="#25D366"
        />
        <path
          d="M16.92 14.48c-.26-.13-1.56-.77-1.8-.86-.24-.09-.42-.13-.59.13-.18.26-.68.86-.83 1.03-.15.18-.31.2-.57.07-.26-.13-1.11-.41-2.12-1.31-.78-.7-1.31-1.56-1.46-1.82-.15-.26-.02-.4.11-.53.12-.12.26-.31.39-.46.13-.15.17-.26.26-.44.09-.17.04-.33-.02-.46-.07-.13-.59-1.42-.81-1.95-.21-.51-.43-.44-.59-.45h-.5c-.18 0-.46.07-.7.33-.24.26-.92.9-.92 2.19s.94 2.54 1.07 2.71c.13.18 1.85 2.83 4.49 3.96.63.27 1.12.43 1.5.55.63.2 1.2.17 1.65.1.5-.08 1.56-.64 1.78-1.25.22-.62.22-1.15.15-1.25-.06-.11-.24-.18-.5-.31Z"
          fill="#FFFFFF"
        />
      </svg>
    );
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M12 2.2C6.59 2.2 2.2 6.48 2.2 11.78c0 1.92.58 3.7 1.56 5.19L2.6 21.4l4.6-1.18a9.95 9.95 0 0 0 4.8 1.22c5.41 0 9.8-4.28 9.8-9.66S17.41 2.2 12 2.2Z"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinejoin="round"
      />
      <path
        d="M16.45 14.32c-.24-.12-1.42-.7-1.64-.78-.22-.08-.38-.12-.54.12-.16.24-.62.78-.76.94-.14.16-.28.18-.52.06-.24-.12-1.01-.37-1.93-1.19-.71-.64-1.19-1.42-1.33-1.66-.14-.24-.01-.37.1-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.19-.46-.39-.4-.54-.4h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.31.98 2.47c.12.16 1.69 2.58 4.09 3.61.57.25 1.02.39 1.37.5.57.18 1.1.15 1.51.09.46-.07 1.42-.58 1.62-1.14.2-.56.2-1.04.14-1.14-.06-.1-.22-.16-.46-.28Z"
        fill="currentColor"
      />
    </svg>
  );
}
