interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showTagline?: boolean;
  align?: 'center' | 'left';
  compact?: boolean;
}

export function BrandLogo({
  size = 'md',
  showTagline = true,
  align = 'center',
  compact = false,
}: BrandLogoProps) {
  const iconDimensions =
    size === 'lg' ? 'h-14 w-14' : size === 'sm' ? 'h-9 w-9' : 'h-11 w-11';
  const titleSize =
    size === 'lg'
      ? 'text-[1.75rem] leading-tight'
      : size === 'sm'
        ? 'text-lg leading-tight'
        : 'text-xl leading-tight';

  return (
    <div
      className={`flex ${
        align === 'center' ? 'flex-col items-center text-center' : 'flex-row items-center text-left gap-3'
      }`}
    >
      <div
        className={`${iconDimensions} shrink-0 rounded-2xl bg-white/90 border border-[#E0E7FF] shadow-[0_8px_24px_-8px_rgba(99,102,241,0.28)] flex items-center justify-center`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 64 64" fill="none" className="w-[74%] h-[74%]">
          <path
            d="M32 6L11 14.5V30.5C11 44.1 20.1 56.5 32 60C43.9 56.5 53 44.1 53 30.5V14.5L32 6Z"
            fill="#EEF2FF"
            stroke="#6366F1"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <rect x="21" y="19" width="22" height="24" rx="4" fill="#FFFFFF" stroke="#C7D2FE" strokeWidth="2" />
          <path d="M25.5 26H38.5M25.5 31.5H34.5" stroke="#818CF8" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="42" cy="41.5" r="10.5" fill="#6366F1" />
          <path
            d="M37.5 41.5L40.5 44.5L46.5 38.5"
            stroke="#FFFFFF"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {!compact && (
        <div className={align === 'center' ? 'mt-3.5' : 'min-w-0'}>
          <div
            className={`${titleSize} font-bold tracking-tight text-[#1E293B] select-none`}
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Notice<span className="text-[#6366F1]">Proof</span>
          </div>
          {showTagline && (
            <p className="mt-0.5 text-xs sm:text-[13px] font-medium text-[#64748B] tracking-wide">
              Verify Before You Apply
            </p>
          )}
        </div>
      )}
    </div>
  );
}
