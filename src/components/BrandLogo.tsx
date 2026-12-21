interface BrandLogoProps {
  variant?: 'full' | 'icon';
  tone?: 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg';
  showEnglish?: boolean;
}

export function BrandLogo({
  variant = 'full',
  tone = 'dark',
  size = 'md',
  showEnglish = false,
}: BrandLogoProps) {
  const iconDims = size === 'sm' ? 'h-8 w-8' : size === 'lg' ? 'h-11 w-11' : 'h-9 w-9';
  const titleSize = size === 'sm' ? 'text-base' : size === 'lg' ? 'text-xl' : 'text-[17px]';
  const textColor = tone === 'light' ? 'text-white' : 'text-[#0B1F3A]';
  const subColor = tone === 'light' ? 'text-sky-200/80' : 'text-slate-500';
  const shieldFill = tone === 'light' ? '#102B50' : '#0B1F3A';
  const strokeAccent = tone === 'light' ? '#22D3EE' : '#06B6D4';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none">
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${iconDims} shrink-0`}
        aria-hidden="true"
      >
        <path
          d="M32 4L9 13.5V29.5C9 44.6 18.8 57.3 32 60.5C45.2 57.3 55 44.6 55 29.5V13.5L32 4Z"
          fill={shieldFill}
        />
        <path
          d="M32 9.5L13.8 17V29.5C13.8 41.8 21.4 52.1 32 54.9C42.6 52.1 50.2 41.8 50.2 29.5V17L32 9.5Z"
          stroke={strokeAccent}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M21 24H16.5M47.5 24H43"
          stroke={strokeAccent}
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="21" cy="24" r="1.8" fill={strokeAccent} />
        <circle cx="43" cy="24" r="1.8" fill={strokeAccent} />
        <rect x="23" y="29" width="18" height="14" rx="3" fill={strokeAccent} />
        <path
          d="M27 29V25.2C27 22.4 29.2 20.2 32 20.2C34.8 20.2 37 22.4 37 25.2V29"
          stroke={strokeAccent}
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <circle cx="32" cy="35.3" r="2.1" fill={shieldFill} />
        <path d="M32 37.2V40" stroke={shieldFill} strokeWidth="2.1" strokeLinecap="round" />
      </svg>
      {variant === 'full' && (
        <span className="flex flex-col leading-none">
          <span className={`${titleSize} font-bold tracking-tight ${textColor}`}>
            Lá Chắn Số
          </span>
          {showEnglish && (
            <span className={`mt-1 text-[11px] font-medium tracking-wide ${subColor}`}>
              Digital Shield Academy
            </span>
          )}
        </span>
      )}
    </span>
  );
}
