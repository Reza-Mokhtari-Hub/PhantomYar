import React from 'react';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showWordmark?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  size = 'md',
  showWordmark = true,
}) => {
  const iconDim = size === 'sm' ? 'w-8 h-8' : size === 'lg' ? 'w-11 h-11' : 'w-9 h-9';

  return (
    <div className="inline-flex items-center gap-2.5 shrink-0">
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${iconDim} shrink-0 rounded-xl`}
        aria-hidden="true"
      >
        <rect width="64" height="64" rx="14" className="fill-[#0F2544] dark:fill-[#163561]" />
        <circle
          cx="32"
          cy="32"
          r="23"
          className="stroke-[#1E3A63] dark:stroke-[#274B7D]"
          strokeWidth="1.2"
          strokeDasharray="2.5 2.5"
        />
        <path
          d="M21.8 19C18.2 19 15.8 21.8 15.8 25.8C15.8 30.5 18.2 34.8 20.2 40.2C21.4 43.5 22.4 47.8 24.9 47.8C27 47.8 27.9 42.5 29.5 39.8C30.4 38.2 31.1 37.8 32 37.8C32.9 37.8 33.6 38.2 34.5 39.8C36.1 42.5 37 47.8 39.1 47.8C41.6 47.8 42.6 43.5 43.8 40.2C45.8 34.8 48.2 30.5 48.2 25.8C48.2 21.8 45.8 19 42.2 19C39 19 36.5 20.8 34 21.2C32.6 21.5 31.4 21.5 30 21.2C27.5 20.8 25 19 21.8 19Z"
          className="fill-slate-50"
        />
        <path
          d="M24.5 25.2C26.5 26.8 29.2 27.5 32 27.5C34.8 27.5 37.5 26.8 39.5 25.2"
          stroke="#0D9488"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M32 22V33.5"
          stroke="#0D9488"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <circle cx="32" cy="27.5" r="2.2" fill="#0F2544" stroke="#14B8A6" strokeWidth="1.2" />
      </svg>

      {showWordmark && (
        <span className="flex flex-col leading-tight whitespace-nowrap">
          <span className="text-base font-bold text-[#0F2544] dark:text-slate-100">
            فانتوم‌یار
          </span>
          <span
            dir="ltr"
            className="text-[11px] font-medium tracking-wide text-teal-700 dark:text-teal-400"
          >
            PhantomYar
          </span>
        </span>
      )}
    </div>
  );
};
