import React from 'react';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showSubtitle?: boolean;
  light?: boolean;
}

export const BanoQabilLogo: React.FC<LogoProps> = ({
  className = '',
  size = 'md',
  showSubtitle = true,
  light = false,
}) => {
  const sizeMap = {
    sm: { icon: 'w-8 h-8', title: 'text-base', sub: 'text-[9px]' },
    md: { icon: 'w-11 h-11', title: 'text-lg', sub: 'text-[10px]' },
    lg: { icon: 'w-14 h-14', title: 'text-2xl', sub: 'text-xs' },
    xl: { icon: 'w-16 h-16', title: 'text-3xl', sub: 'text-sm' },
  };

  const { icon, title, sub } = sizeMap[size];

  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {/* Official Emblem Icon */}
      <div
        className={`${icon} rounded-2xl bg-gradient-to-br from-emerald-600 via-emerald-700 to-teal-800 p-2 flex items-center justify-center text-white shadow-md shadow-emerald-700/25 shrink-0 border border-emerald-400/30 relative overflow-hidden group`}
      >
        {/* Ambient glow highlight */}
        <div className="absolute -top-3 -right-3 w-8 h-8 bg-amber-400/30 rounded-full blur-xs pointer-events-none" />

        {/* Stylized Bano Qabil Cap + Digital Rising Quill SVG */}
        <svg
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full drop-shadow-sm"
        >
          {/* Graduation Mortarboard Top */}
          <path
            d="M24 6L4 16L24 26L44 16L24 6Z"
            fill="currentColor"
            stroke="#ffffff"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          {/* Cap Skull Underneath */}
          <path
            d="M12 20.5V30C12 30 16 35 24 35C32 35 36 30 36 30V20.5"
            stroke="#ffffff"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Tassel Hanging Down with Golden Accent */}
          <path
            d="M38 17.5V33M38 33L36 36M38 33L40 36"
            stroke="#FBBF24"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Rising Digital Star / Dot */}
          <circle cx="24" cy="16" r="2.5" fill="#FBBF24" />
          <path
            d="M20 42C24 40 24 37 24 37C24 37 24 40 28 42"
            stroke="#34D399"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* Typography: Bano Qabil + Urdu Script + Rahim Yar Khan */}
      <div className="flex flex-col leading-none">
        <div className="flex items-center gap-1.5 flex-wrap">
          <span
            className={`font-black tracking-tight ${title} ${
              light ? 'text-white' : 'text-slate-900'
            }`}
          >
            BANO QABIL
          </span>
          <span className="text-emerald-500 font-black text-sm sm:text-base font-serif">
            بنو قابل
          </span>
          <span className="text-[10px] font-extrabold uppercase px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 border border-emerald-200">
            RYK
          </span>
        </div>

        {showSubtitle && (
          <div className="flex items-center gap-1.5 mt-1">
            <span
              className={`font-semibold tracking-wider uppercase ${sub} ${
                light ? 'text-emerald-300' : 'text-emerald-700'
              }`}
            >
              Rahim Yar Khan
            </span>
            <span className={light ? 'text-slate-500' : 'text-slate-300'}>•</span>
            <span
              className={`font-medium ${sub} ${
                light ? 'text-slate-400' : 'text-slate-500'
              }`}
            >
              Alkhidmat Foundation
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
