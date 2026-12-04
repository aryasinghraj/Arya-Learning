import React from 'react';
import { ArrowUpRight, BookOpen, Download, FlaskConical, Home, CheckSquare, User, ArrowRight, ChevronRight } from 'lucide-react';
import { Language, MainTab } from '../../types';
import { AssetIcon, AssetName } from './AssetIcon';

/** Double-ringed circular black action button matching the reference UI */
export const CircleArrowButton: React.FC<{
  onClick?: (e: React.MouseEvent) => void;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'arrow' | 'download';
  ariaLabel?: string;
}> = ({ onClick, size = 'md', variant = 'arrow', ariaLabel = 'Open' }) => {
  const outer =
    size === 'sm' ? 'h-9 w-9 p-[2.5px]' : size === 'lg' ? 'h-14 w-14 p-[3px]' : 'h-11 w-11 p-[3px]';
  const iconCls = size === 'sm' ? 'h-3.5 w-3.5' : size === 'lg' ? 'h-5 w-5' : 'h-4 w-4';
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      className={`${outer} shrink-0 rounded-full bg-[#0C0910] shadow-md transition-transform hover:scale-105 active:scale-95 inline-flex items-center justify-center`}
    >
      <span className="h-full w-full rounded-full border-[1.8px] border-white/90 flex items-center justify-center text-white">
        {variant === 'download' ? <Download className={iconCls} /> : <ArrowUpRight className={iconCls} />}
      </span>
    </button>
  );
};

/** Notched top-left corner card matching My Classes / Subjects / Teacher Dashboard / Virtual Lab Categories */
export const NotchedCard: React.FC<{
  bgColor: string;
  asset: AssetName;
  onClick?: () => void;
  children: React.ReactNode;
  className?: string;
}> = ({ bgColor, asset, onClick, children, className = '' }) => (
  <div
    onClick={onClick}
    className={`relative rounded-[24px] p-4 pt-12 transition-transform ${
      onClick ? 'cursor-pointer hover:-translate-y-0.5 active:scale-[0.99]' : ''
    } shadow-soft ${className}`}
    style={{ backgroundColor: bgColor }}
  >
    {/* Top-left notch cutout effect */}
    <div className="absolute -top-1 -left-1 h-14 w-14 rounded-br-[24px] bg-[#F1F2F5] flex items-center justify-center p-1.5">
      <div className="h-11 w-11 rounded-full bg-white shadow-sm flex items-center justify-center overflow-hidden">
        <AssetIcon name={asset} className="w-8 h-8 object-contain" />
      </div>
    </div>
    {/* Top-right diagonal arrow */}
    <span className="absolute top-3.5 right-4 text-[#0C0910] font-bold">
      <ArrowUpRight className="h-4 w-4" />
    </span>
    {children}
  </div>
);

/** Language Switch matching P2_04_Notes_Hindi / P2_05_Notes_English */
export const LanguageSwitch: React.FC<{
  language: Language;
  onChange: (lang: Language) => void;
  fullWidth?: boolean;
}> = ({ language, onChange, fullWidth = false }) => (
  <div
    role="group"
    aria-label="Language switcher"
    className={`inline-flex items-center rounded-full border-[1.5px] border-[#0C0910] bg-white p-1 ${
      fullWidth ? 'w-full' : ''
    }`}
  >
    <button
      type="button"
      onClick={() => onChange('hi')}
      className={`${fullWidth ? 'flex-1' : 'px-3.5'} rounded-full py-1.5 text-xs font-bold transition-colors ${
        language === 'hi' ? 'bg-[#EA9BFB] text-[#0C0910]' : 'text-[#0C0910] hover:bg-[#F1F2F5]'
      }`}
    >
      हिंदी
    </button>
    <button
      type="button"
      onClick={() => onChange('en')}
      className={`${fullWidth ? 'flex-1' : 'px-3.5'} rounded-full py-1.5 text-xs font-bold transition-colors ${
        language === 'en' ? 'bg-[#EA9BFB] text-[#0C0910]' : 'text-[#0C0910] hover:bg-[#F1F2F5]'
      }`}
    >
      English
    </button>
  </div>
);

/** Black Pill Action CTA with pink circle arrow on left & >>> chevrons on right */
export const BlackPillCTA: React.FC<{
  label: string;
  onClick?: () => void;
  type?: 'button' | 'submit';
}> = ({ label, onClick, type = 'button' }) => (
  <button
    type={type}
    onClick={onClick}
    className="w-full flex items-center justify-between rounded-full bg-[#0C0910] p-2 pr-5 text-white shadow-pill transition-transform active:scale-[0.98] hover:opacity-95"
  >
    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#EA9BFB] text-[#0C0910]">
      <ArrowRight className="h-4 w-4" />
    </span>
    <span className="text-sm font-bold tracking-wide">{label}</span>
    <span className="flex items-center text-white/75">
      <ChevronRight className="h-4 w-4 -mr-2.5" />
      <ChevronRight className="h-4 w-4 -mr-2.5" />
      <ChevronRight className="h-4 w-4" />
    </span>
  </button>
);

/** Hatched Progress Bar matching P1_08_Learning_Plan & P5_06_Profile_and_Analytics */
export const HatchedProgressBar: React.FC<{ percent: number; reverseTrack?: boolean }> = ({
  percent,
  reverseTrack = false
}) => {
  const clamped = Math.max(8, Math.min(96, percent));
  return (
    <div className="relative h-7 w-full rounded-full bg-hatched-track overflow-visible flex items-center">
      <div
        className="h-full rounded-full transition-all duration-300"
        style={{
          width: `${clamped}%`,
          background: reverseTrack
            ? 'linear-gradient(90deg, #CDB8F0 0%, #FFF1A8 50%, #EA9BFB 100%)'
            : 'linear-gradient(90deg, #CDB8F0 0%, #FFF1A8 45%, #EA9BFB 100%)'
        }}
      />
      <div
        className="absolute top-1/2 -translate-y-1/2 h-8 w-8 rounded-full border-[3.5px] border-[#C66DF2] bg-white shadow-md transition-all duration-300"
        style={{ left: `calc(${clamped}% - 16px)` }}
      />
    </div>
  );
};

/** Capsule Striped Weekly Progress Chart matching P1_08_Learning_Plan */
export const WeeklyProgressChart: React.FC<{
  weeklyMinutes: number[];
  selectedDay?: number;
}> = ({ weeklyMinutes, selectedDay = 4 }) => {
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const maxVal = Math.max(...weeklyMinutes, 270);
  return (
    <div className="relative pt-10 pb-1">
      {/* Subtle dashed gridlines */}
      <div className="pointer-events-none absolute inset-x-0 top-12 bottom-7 flex flex-col justify-between">
        <div className="border-t border-dashed border-[#E5E7EB]" />
        <div className="border-t border-dashed border-[#E5E7EB]" />
        <div className="border-t border-dashed border-[#E5E7EB]" />
      </div>

      <div className="relative z-10 flex items-end justify-between gap-2">
        {days.map((day, idx) => {
          const mins = weeklyMinutes[idx] ?? 0;
          const heightPct = Math.max(26, Math.round((mins / maxVal) * 100));
          const isPeak = idx === selectedDay;
          const hrs = (mins / 60).toFixed(1);
          return (
            <div key={day} className="relative flex flex-1 flex-col items-center gap-2">
              {isPeak && (
                <div className="absolute -top-9 z-20 flex flex-col items-center">
                  <span className="rounded-full bg-[#0C0910] px-2.5 py-0.5 text-[11px] font-bold text-white shadow">
                    {hrs}hr
                  </span>
                  <span className="h-0 w-0 border-x-4 border-x-transparent border-t-[5px] border-t-[#0C0910]" />
                </div>
              )}
              <div className="flex h-32 w-full items-end justify-center">
                <div
                  className={`w-full max-w-[36px] rounded-full border-[1.8px] border-[#0C0910] p-[2px] transition-all duration-300 ${
                    isPeak ? 'bg-white shadow-sm' : 'bg-white'
                  }`}
                  style={{ height: `${heightPct}%` }}
                  title={`${day}: ${mins} min`}
                >
                  <div
                    className={`h-full w-full rounded-full ${
                      isPeak ? 'bg-hatched-bar-pink' : 'bg-hatched-bar-grey'
                    }`}
                  />
                </div>
              </div>
              <span className={`text-[11px] font-semibold ${isPeak ? 'text-[#0C0910] font-bold' : 'text-[#6E6D7A]'}`}>
                {day}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/** Overlapping 3D Avatar Stack (30+ / 40+) using real PNG avatar assets */
export const AvatarPeerStack: React.FC<{ badge: string }> = ({ badge }) => (
  <div className="inline-flex items-center -space-x-2">
    {(['glasses', 'pony', 'curly'] as AssetName[]).map((av) => (
      <span
        key={av}
        className="inline-flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-[#F1F2F5] overflow-hidden shadow-sm"
      >
        <AssetIcon name={av} className="w-7 h-7 object-cover" />
      </span>
    ))}
    <span className="inline-flex h-7 min-w-7 px-1.5 items-center justify-center rounded-full border-2 border-white bg-[#0C0910] text-[10px] font-bold text-white">
      {badge}
    </span>
  </div>
);

/** Raised Pink Active Circle Bottom Navigation matching all UI_v3 mobile screens */
export const BottomPillNav: React.FC<{
  activeTab: MainTab;
  onSelect: (tab: MainTab) => void;
  language: Language;
}> = ({ activeTab, onSelect, language }) => {
  const tabs: { id: MainTab; label: string; hi: string; icon: React.ReactNode }[] = [
    { id: 'home', label: 'Home', hi: 'होम', icon: <Home className="h-5 w-5" /> },
    { id: 'learn', label: 'Learn', hi: 'सीखें', icon: <BookOpen className="h-5 w-5" /> },
    { id: 'lab', label: 'Lab', hi: 'लैब', icon: <FlaskConical className="h-5 w-5" /> },
    { id: 'exams', label: 'Exams', hi: 'परीक्षा', icon: <CheckSquare className="h-5 w-5" /> },
    { id: 'profile', label: 'Profile', hi: 'प्रोफ़ाइल', icon: <User className="h-5 w-5" /> }
  ];

  return (
    <nav
      aria-label="Primary Bottom Navigation"
      className="fixed bottom-3 left-1/2 z-40 -translate-x-1/2 md:hidden"
    >
      <div className="flex items-center gap-2 rounded-full bg-[#0C0910] px-2.5 py-2 shadow-pill">
        {tabs.map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onSelect(tab.id)}
              aria-label={language === 'hi' ? tab.hi : tab.label}
              title={language === 'hi' ? tab.hi : tab.label}
              className={`relative flex flex-col items-center justify-center rounded-full transition-all duration-200 ${
                active
                  ? 'h-14 w-14 -my-2 bg-[#EA9BFB] text-[#0C0910] ring-[4px] ring-white shadow-md scale-105'
                  : 'h-12 w-12 bg-[#1D1B22] text-white/90 hover:bg-[#2B2833]'
              }`}
            >
              {tab.icon}
              {active && <span className="mt-0.5 h-1.5 w-1.5 rounded-full bg-white" />}
            </button>
          );
        })}
      </div>
    </nav>
  );
};
