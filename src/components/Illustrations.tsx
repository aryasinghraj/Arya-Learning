import React from 'react';

export const StudentAvatarSVG: React.FC<{ className?: string; bg?: string }> = ({
  className = 'w-11 h-11',
  bg = '#EAD8FF'
}) => (
  <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
    <circle cx="32" cy="32" r="32" fill={bg} />
    <ellipse cx="32" cy="56" rx="18" ry="12" fill="#4B6BFB" />
    <rect x="27" y="40" width="10" height="8" rx="4" fill="#F9C9A9" />
    <circle cx="32" cy="29" r="14" fill="#FAD2B4" />
    <path d="M18 27c0-10 7-16 14-16s14 6 14 16c-3-4-8-6-14-6s-11 2-14 6z" fill="#6D442B" />
    <circle cx="26.5" cy="29.5" r="2.2" fill="#1F2937" />
    <circle cx="37.5" cy="29.5" r="2.2" fill="#1F2937" />
    <circle cx="26" cy="29.5" r="4.8" fill="none" stroke="#1F2937" strokeWidth="1.6" />
    <circle cx="38" cy="29.5" r="4.8" fill="none" stroke="#1F2937" strokeWidth="1.6" />
    <line x1="30.8" y1="29.5" x2="33.2" y2="29.5" stroke="#1F2937" strokeWidth="1.6" />
    <path d="M28 36c2 2 6 2 8 0" fill="none" stroke="#B95F4B" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const MiniPeerStack: React.FC<{ label: string }> = ({ label }) => (
  <div className="flex items-center">
    <div className="flex -space-x-2">
      {['#FCD34D', '#F9A8D4', '#A5B4FC'].map((c, idx) => (
        <span
          key={idx}
          className="inline-flex h-6 w-6 items-center justify-center rounded-full border-2 border-white shadow-sm overflow-hidden"
          style={{ backgroundColor: c }}
        >
          <StudentAvatarSVG className="w-6 h-6" bg={c} />
        </span>
      ))}
      <span className="inline-flex h-6 min-w-6 px-1.5 items-center justify-center rounded-full border-2 border-white bg-[#121216] text-[10px] font-bold text-white">
        {label.split(' ')[0]}
      </span>
    </div>
    {label.includes(' ') && (
      <span className="ml-1.5 text-[11px] font-semibold text-[#121216]/75">
        {label.split(' ').slice(1).join(' ')}
      </span>
    )}
  </div>
);

export const WelcomeMascotSVG: React.FC<{ className?: string }> = ({ className = 'w-64 h-64' }) => (
  <svg viewBox="0 0 280 280" className={className} aria-hidden="true">
    {/* Floating ABC outline letters */}
    <text x="198" y="88" transform="rotate(-18 198 88)" fill="none" stroke="#FFFFFF" strokeWidth="2.5" fontSize="34" fontWeight="800" opacity="0.75">A</text>
    <text x="220" y="132" transform="rotate(14 220 132)" fill="none" stroke="#FFFFFF" strokeWidth="2.5" fontSize="34" fontWeight="800" opacity="0.7">B</text>
    <text x="195" y="176" transform="rotate(-10 195 176)" fill="none" stroke="#FFFFFF" strokeWidth="2.5" fontSize="34" fontWeight="800" opacity="0.65">C</text>

    {/* Giant Pencil */}
    <g transform="rotate(-24 145 190)">
      <rect x="42" y="172" width="150" height="36" rx="6" fill="#F59E0B" />
      <rect x="42" y="182" width="150" height="16" fill="#FBBF24" />
      {/* Eraser */}
      <rect x="20" y="172" width="22" height="36" rx="8" fill="#F472B6" />
      <rect x="38" y="172" width="10" height="36" fill="#E5E7EB" />
      {/* Tip */}
      <polygon points="192,172 238,190 192,208" fill="#FDE68A" />
      <polygon points="222,184 238,190 222,196" fill="#1F2937" />
    </g>

    {/* Cheerful Student */}
    <ellipse cx="128" cy="144" rx="28" ry="30" fill="#2563EB" />
    <path d="M116 124l12 18 12-18" fill="#FFFFFF" />
    <path d="M126 128l2 14 2-14" fill="#EF4444" />
    {/* Raised Arm */}
    <path d="M148 134c18-10 24-22 22-34" fill="none" stroke="#2563EB" strokeWidth="14" strokeLinecap="round" />
    <circle cx="169" cy="96" r="8" fill="#FBC9A5" />
    <rect x="166" y="83" width="6" height="14" rx="3" fill="#FBC9A5" />

    {/* Head */}
    <circle cx="124" cy="94" r="34" fill="#FCD0AC" />
    {/* Hair */}
    <path d="M90 88c0-20 16-34 36-34 18 0 32 12 33 29-7-8-18-11-34-10-16 1-27 6-35 15z" fill="#D97706" />
    {/* Eyes */}
    <circle cx="114" cy="94" r="5" fill="#FFFFFF" />
    <circle cx="136" cy="94" r="5" fill="#FFFFFF" />
    <circle cx="115" cy="94" r="3" fill="#1D4ED8" />
    <circle cx="137" cy="94" r="3" fill="#1D4ED8" />
    <circle cx="116" cy="93" r="1.2" fill="#FFFFFF" />
    <circle cx="138" cy="93" r="1.2" fill="#FFFFFF" />
    {/* Smile */}
    <path d="M114 107c6 8 16 8 22 0" fill="#991B1B" />
    <path d="M116 107h18" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />

    {/* Graduation Cap */}
    <polygon points="82,58 130,36 178,58 130,78" fill="#374151" />
    <rect x="104" y="64" width="52" height="14" rx="4" fill="#1F2937" />
    <line x1="168" y1="60" x2="168" y2="86" stroke="#FBBF24" strokeWidth="3" />
    <circle cx="168" cy="88" r="4" fill="#FBBF24" />
    {/* Shoes */}
    <ellipse cx="110" cy="186" rx="13" ry="8" fill="#DC2626" />
    <ellipse cx="144" cy="196" rx="13" ry="8" fill="#DC2626" />
  </svg>
);

export const TrophyBannerGirlSVG: React.FC<{ className?: string }> = ({ className = 'w-28 h-28' }) => (
  <svg viewBox="0 0 140 140" className={className} aria-hidden="true">
    {/* Torso */}
    <path d="M52 88c0-10 8-18 22-18s22 8 22 18v34H52V88z" fill="#60A5FA" />
    <path d="M68 72l6 22 6-22" fill="#FBBF24" />
    <circle cx="74" cy="98" r="6" fill="#F59E0B" />
    {/* Raised left arm holding trophy */}
    <path d="M56 84L38 62" stroke="#60A5FA" strokeWidth="12" strokeLinecap="round" />
    <path d="M92 84L114 60" stroke="#60A5FA" strokeWidth="12" strokeLinecap="round" />
    {/* Gold Trophy */}
    <path d="M24 38h24v12c0 8-5 14-12 14s-12-6-12-14V38z" fill="#FBBF24" stroke="#B45309" strokeWidth="2" />
    <rect x="33" y="64" width="6" height="8" fill="#D97706" />
    <rect x="28" y="72" width="16" height="4" rx="2" fill="#B45309" />
    {/* Head */}
    <circle cx="74" cy="52" r="18" fill="#FAD2B4" />
    <path d="M55 50c2-14 10-20 19-20s17 6 19 20c-4-6-10-8-19-8s-15 2-19 8z" fill="#1F2937" />
    <rect x="57" y="39" width="34" height="5" rx="2.5" fill="#9CA3AF" />
    <circle cx="68" cy="52" r="2.2" fill="#1F2937" />
    <circle cx="80" cy="52" r="2.2" fill="#1F2937" />
    <path d="M68 60c4 4 8 4 12 0" fill="none" stroke="#991B1B" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const OpenBook3DSVG: React.FC<{ className?: string }> = ({ className = 'w-14 h-14' }) => (
  <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
    <path d="M12 22c10-6 22-4 28 3 6-7 18-9 28-3v38c-10-6-22-4-28 3-6-7-18-9-28-3V22z" fill="#A78BFA" />
    <path d="M16 19c10-5 20-3 24 4v36c-6-5-16-7-24-3V19z" fill="#FFFFFF" />
    <path d="M64 19c-10-5-20-3-24 4v36c6-5 16-7 24-3V19z" fill="#F3F4F6" />
    <line x1="22" y1="29" x2="34" y2="30" stroke="#DDD6FE" strokeWidth="2.5" strokeLinecap="round" />
    <line x1="22" y1="37" x2="34" y2="38" stroke="#DDD6FE" strokeWidth="2.5" strokeLinecap="round" />
    <line x1="46" y1="30" x2="58" y2="29" stroke="#DDD6FE" strokeWidth="2.5" strokeLinecap="round" />
    <line x1="46" y1="38" x2="58" y2="37" stroke="#DDD6FE" strokeWidth="2.5" strokeLinecap="round" />
  </svg>
);

export const AlarmClock3DSVG: React.FC<{ className?: string }> = ({ className = 'w-14 h-14' }) => (
  <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
    <ellipse cx="22" cy="22" rx="9" ry="7" transform="rotate(-30 22 22)" fill="#FBBF24" />
    <ellipse cx="58" cy="22" rx="9" ry="7" transform="rotate(30 58 22)" fill="#FBBF24" />
    <line x1="25" y1="60" x2="19" y2="69" stroke="#7C3AED" strokeWidth="5" strokeLinecap="round" />
    <line x1="55" y1="60" x2="61" y2="69" stroke="#7C3AED" strokeWidth="5" strokeLinecap="round" />
    <circle cx="40" cy="43" r="22" fill="#8B5CF6" />
    <circle cx="40" cy="43" r="16" fill="#FFFFFF" />
    <line x1="40" y1="43" x2="40" y2="33" stroke="#1F2937" strokeWidth="3" strokeLinecap="round" />
    <line x1="40" y1="43" x2="49" y2="43" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
    <circle cx="40" cy="43" r="2.5" fill="#1F2937" />
  </svg>
);

export const ChapterDiagramSVG: React.FC<{
  type: 'circuit' | 'cell' | 'optics' | 'equation' | 'atom' | 'triangle';
}> = ({ type }) => {
  if (type === 'circuit') {
    return (
      <svg viewBox="0 0 320 150" className="w-full h-36">
        <rect x="40" y="30" width="240" height="90" rx="14" fill="none" stroke="#121216" strokeWidth="3" />
        {/* Battery */}
        <rect x="26" y="60" width="28" height="30" fill="#F7F5FB" />
        <line x1="32" y1="68" x2="48" y2="68" stroke="#7C3AED" strokeWidth="4" />
        <line x1="36" y1="80" x2="44" y2="80" stroke="#121216" strokeWidth="4" />
        <text x="14" y="55" fontSize="11" fontWeight="700" fill="#121216">V</text>
        {/* Resistor */}
        <rect x="125" y="18" width="70" height="24" rx="6" fill="#FFF099" stroke="#121216" strokeWidth="2.5" />
        <text x="150" y="34" fontSize="12" fontWeight="800" fill="#121216">R (Ω)</text>
        {/* Ammeter */}
        <circle cx="280" cy="75" r="16" fill="#E6D4FF" stroke="#121216" strokeWidth="2.5" />
        <text x="275" y="79" fontSize="13" fontWeight="800" fill="#121216">A</text>
        <text x="122" y="138" fontSize="12" fontWeight="700" fill="#6E6D7A">Ohm's Law: V = I × R</text>
      </svg>
    );
  }
  if (type === 'optics') {
    return (
      <svg viewBox="0 0 320 150" className="w-full h-36">
        <line x1="20" y1="75" x2="300" y2="75" stroke="#9CA3AF" strokeDasharray="5 5" strokeWidth="2" />
        <ellipse cx="160" cy="75" rx="14" ry="52" fill="#E6D4FF" stroke="#7C3AED" strokeWidth="2.5" />
        <path d="M40 42 L160 42 L265 98" fill="none" stroke="#F59E0B" strokeWidth="3" />
        <path d="M40 108 L160 108 L265 52" fill="none" stroke="#EC4899" strokeWidth="3" />
        <circle cx="222" cy="75" r="4" fill="#121216" />
        <text x="215" y="65" fontSize="11" fontWeight="800" fill="#121216">F₂</text>
        <text x="88" y="65" fontSize="11" fontWeight="800" fill="#121216">F₁</text>
      </svg>
    );
  }
  if (type === 'cell') {
    return (
      <svg viewBox="0 0 320 150" className="w-full h-36">
        <ellipse cx="160" cy="75" rx="110" ry="55" fill="#FDF3C4" stroke="#121216" strokeWidth="3" />
        <circle cx="150" cy="75" r="24" fill="#B983FF" stroke="#121216" strokeWidth="2.5" />
        <circle cx="150" cy="75" r="9" fill="#121216" />
        <ellipse cx="215" cy="60" rx="18" ry="9" fill="#F5A6F8" stroke="#121216" strokeWidth="2" />
        <ellipse cx="98" cy="88" rx="16" ry="8" fill="#86EFAC" stroke="#121216" strokeWidth="2" />
        <text x="128" y="114" fontSize="11" fontWeight="700" fill="#121216">Nucleus • Mitochondria • Cytoplasm</text>
      </svg>
    );
  }
  if (type === 'atom') {
    return (
      <svg viewBox="0 0 320 150" className="w-full h-36">
        <ellipse cx="160" cy="75" rx="75" ry="26" transform="rotate(28 160 75)" fill="none" stroke="#8B5CF6" strokeWidth="2.5" />
        <ellipse cx="160" cy="75" rx="75" ry="26" transform="rotate(-28 160 75)" fill="none" stroke="#EC4899" strokeWidth="2.5" />
        <circle cx="160" cy="75" r="14" fill="#FFF099" stroke="#121216" strokeWidth="2.5" />
        <circle cx="95" cy="45" r="5" fill="#121216" />
        <circle cx="225" cy="105" r="5" fill="#121216" />
        <text x="115" y="140" fontSize="11" fontWeight="700" fill="#6E6D7A">Protons + Neutrons in Nucleus</text>
      </svg>
    );
  }
  if (type === 'triangle') {
    return (
      <svg viewBox="0 0 320 150" className="w-full h-36">
        <polygon points="80,120 240,120 240,35" fill="#E6D4FF" stroke="#121216" strokeWidth="3" />
        <rect x="225" y="105" width="15" height="15" fill="none" stroke="#121216" strokeWidth="2" />
        <text x="150" y="137" fontSize="12" fontWeight="800" fill="#121216">Base (b)</text>
        <text x="248" y="82" fontSize="12" fontWeight="800" fill="#121216">Perp (p)</text>
        <text x="125" y="70" fontSize="12" fontWeight="800" fill="#7C3AED">Hypotenuse (h)</text>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 320 150" className="w-full h-36">
      <line x1="30" y1="75" x2="290" y2="75" stroke="#9CA3AF" strokeWidth="2" />
      <line x1="160" y1="15" x2="160" y2="135" stroke="#9CA3AF" strokeWidth="2" />
      <path d="M70 25 Q160 145 250 25" fill="none" stroke="#7C3AED" strokeWidth="3.5" />
      <circle cx="112" cy="75" r="5" fill="#F59E0B" />
      <circle cx="208" cy="75" r="5" fill="#F59E0B" />
      <text x="108" y="140" fontSize="11" fontWeight="700" fill="#121216">y = ax² + bx + c (Roots)</text>
    </svg>
  );
};
