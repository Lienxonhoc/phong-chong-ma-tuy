import React from 'react';
import type { ComicScenePreset } from '../types';

interface SceneIllustrationProps {
  preset: ComicScenePreset;
  mood?: 'bright' | 'tense' | 'danger' | 'warm' | 'hopeful';
  label?: string;
  customImageUrl?: string;
  className?: string;
  compact?: boolean;
}

const MOOD_BG: Record<string, [string, string, string]> = {
  bright: ['#E0F2FE', '#BAE6FD', '#DCFCE7'],
  tense: ['#FEF3C7', '#FDE68A', '#E2E8F0'],
  danger: ['#FEE2E2', '#FECACA', '#F1F5F9'],
  warm: ['#ECFDF5', '#D1FAE5', '#DBEAFE'],
  hopeful: ['#DBEAFE', '#BFDBFE', '#D1FAE5'],
};

const Person: React.FC<{
  x: number;
  y: number;
  shirt: string;
  hair?: string;
  skin?: string;
  expression?: 'happy' | 'worried' | 'firm' | 'shady';
  scale?: number;
}> = ({
  x,
  y,
  shirt,
  hair = '#1E293B',
  skin = '#FCD5B5',
  expression = 'happy',
  scale = 1,
}) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    {/* Body / Shoulders */}
    <path d="M-28 52 C-28 18, 28 18, 28 52 L28 74 L-28 74 Z" fill={shirt} />
    <path d="M-8 24 L0 36 L8 24" fill="none" stroke="#FFFFFF" strokeWidth="2.5" opacity="0.7" />
    {/* Neck */}
    <rect x="-7" y="10" width="14" height="15" rx="5" fill={skin} />
    {/* Head */}
    <circle cx="0" cy="-6" r="22" fill={skin} />
    {/* Hair */}
    {expression === 'shady' ? (
      <>
        <path d="M-23 -12 C-20 -34, 20 -34, 23 -12 Z" fill="#334155" />
        <rect x="-26" y="-14" width="52" height="5" rx="2.5" fill="#1E293B" />
      </>
    ) : (
      <path d="M-22 -8 C-22 -30, 22 -30, 22 -8 C16 -18, -12 -18, -22 -8 Z" fill={hair} />
    )}
    {/* Eyes */}
    {expression === 'shady' ? (
      <>
        <rect x="-14" y="-10" width="11" height="6" rx="2" fill="#0F172A" />
        <rect x="3" y="-10" width="11" height="6" rx="2" fill="#0F172A" />
        <line x1="-3" y1="-7" x2="3" y2="-7" stroke="#0F172A" strokeWidth="2" />
      </>
    ) : (
      <>
        <circle cx="-8" cy="-7" r="2.6" fill="#0F172A" />
        <circle cx="8" cy="-7" r="2.6" fill="#0F172A" />
        {expression === 'firm' && (
          <>
            <line x1="-13" y1="-13" x2="-4" y2="-11" stroke="#0F172A" strokeWidth="2" strokeLinecap="round" />
            <line x1="13" y1="-13" x2="4" y2="-11" stroke="#0F172A" strokeWidth="2" strokeLinecap="round" />
          </>
        )}
      </>
    )}
    {/* Mouth */}
    {expression === 'happy' && (
      <path d="M-7 3 Q0 10 7 3" fill="none" stroke="#991B1B" strokeWidth="2.4" strokeLinecap="round" />
    )}
    {expression === 'worried' && (
      <path d="M-6 6 Q0 1 6 6" fill="none" stroke="#991B1B" strokeWidth="2.3" strokeLinecap="round" />
    )}
    {expression === 'firm' && (
      <line x1="-6" y1="5" x2="6" y2="5" stroke="#0F172A" strokeWidth="2.4" strokeLinecap="round" />
    )}
    {expression === 'shady' && (
      <path d="M-5 5 Q2 8 8 3" fill="none" stroke="#475569" strokeWidth="2.2" strokeLinecap="round" />
    )}
  </g>
);

export const SceneIllustration: React.FC<SceneIllustrationProps> = ({
  preset,
  mood = 'bright',
  label,
  customImageUrl,
  className = '',
  compact = false,
}) => {
  if (customImageUrl) {
    return (
      <div className={`relative overflow-hidden bg-slate-100 ${className}`}>
        <img
          src={customImageUrl}
          alt={label || 'Hình ảnh minh họa'}
          className="h-full w-full object-cover"
        />
        {label && !compact && (
          <div className="absolute bottom-2 left-2 rounded-full bg-slate-900/75 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
            {label}
          </div>
        )}
      </div>
    );
  }

  const [bg1, bg2, ground] = MOOD_BG[mood] || MOOD_BG.bright;
  const gradId = `scene-grad-${preset}-${mood}`;

  return (
    <div className={`relative overflow-hidden select-none ${className}`}>
      <svg
        viewBox="0 0 640 360"
        className="h-full w-full object-cover"
        role="img"
        aria-label={label || preset}
      >
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={bg1} />
            <stop offset="100%" stopColor={bg2} />
          </linearGradient>
        </defs>

        {/* Sky / Room Backdrop */}
        <rect width="640" height="360" fill={`url(#${gradId})`} />
        {/* Soft Sun/Ambient Glow */}
        <circle cx="545" cy="70" r="46" fill="#FFFFFF" opacity="0.45" />
        <circle cx="95" cy="85" r="28" fill="#FFFFFF" opacity="0.3" />
        {/* Ground / Floor */}
        <rect y="255" width="640" height="105" fill={ground} />
        <line x1="0" y1="255" x2="640" y2="255" stroke="#0F172A" strokeOpacity="0.08" strokeWidth="2" />

        {/* Scene-specific Vector Art */}
        {preset === 'school-gate-candy' && (
          <g>
            {/* School gate */}
            <rect x="40" y="95" width="190" height="160" rx="8" fill="#FFFFFF" stroke="#1D6FD8" strokeWidth="3" />
            <rect x="40" y="95" width="190" height="34" rx="6" fill="#0B4F8C" />
            <text x="135" y="117" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="700">
              TRƯỜNG HỌC AN TOÀN
            </text>
            {[75, 110, 145, 180].map((gx) => (
              <line key={gx} x1={gx} y1="135" x2={gx} y2="255" stroke="#93C5FD" strokeWidth="4" />
            ))}
            {/* Suspicious stranger offering colorful candy bag */}
            <Person x={495} y={195} shirt="#475569" expression="shady" scale={1.15} />
            <g transform="translate(415, 175)">
              <rect x="-24" y="-26" width="48" height="54" rx="8" fill="#F43F5E" stroke="#881337" strokeWidth="2.5" />
              <text x="0" y="-4" textAnchor="middle" fill="#FFF" fontSize="11" fontWeight="800">
                KẸO LẠ?
              </text>
              <text x="0" y="16" textAnchor="middle" fill="#FEF08A" fontSize="16" fontWeight="800">
                !
              </text>
            </g>
            {/* Two cautious students */}
            <Person x={275} y={205} shirt="#1D6FD8" expression="worried" />
            <Person x={335} y={210} shirt="#10B981" expression="firm" scale={0.95} />
          </g>
        )}

        {preset === 'party-peer-pressure' && (
          <g>
            {/* Party banner & dim neon lights */}
            <rect x="0" y="0" width="640" height="255" fill="#1E293B" opacity="0.22" />
            <path d="M40 35 Q320 95 600 35" fill="none" stroke="#F59E0B" strokeWidth="3" strokeDasharray="8 6" />
            <circle cx="150" cy="60" r="14" fill="#3B82F6" opacity="0.7" />
            <circle cx="320" cy="76" r="14" fill="#10B981" opacity="0.7" />
            <circle cx="490" cy="60" r="14" fill="#F43F5E" opacity="0.7" />
            {/* Table with suspicious drink */}
            <rect x="215" y="218" width="210" height="45" rx="8" fill="#334155" />
            <g transform="translate(320, 186)">
              <path d="M-16 -22 L16 -22 L11 26 L-11 26 Z" fill="#EC4899" opacity="0.85" stroke="#831843" strokeWidth="2.5" />
              <circle cx="0" cy="-34" r="14" fill="#FEF2F2" stroke="#DC2626" strokeWidth="2.5" />
              <text x="0" y="-29" textAnchor="middle" fill="#DC2626" fontSize="15" fontWeight="900">
                !
              </text>
            </g>
            <Person x={170} y={195} shirt="#64748B" expression="shady" />
            <Person x={470} y={195} shirt="#1D6FD8" expression="firm" />
          </g>
        )}

        {preset === 'vape-hidden-danger' && (
          <g>
            {/* Stylized Vape / Pod with warning prohibition ring */}
            <g transform="translate(320, 160)">
              <circle cx="0" cy="0" r="96" fill="#FFFFFF" opacity="0.92" />
              {/* Pod device */}
              <rect x="-18" y="-50" width="36" height="96" rx="12" fill="#334155" />
              <rect x="-10" y="-64" width="20" height="18" rx="4" fill="#0F172A" />
              <rect x="-12" y="-28" width="24" height="42" rx="6" fill="#F59E0B" />
              {/* Toxic smoke puffs */}
              <circle cx="28" cy="-64" r="15" fill="#94A3B8" opacity="0.75" />
              <circle cx="48" cy="-78" r="19" fill="#64748B" opacity="0.6" />
              {/* Red prohibition symbol */}
              <circle cx="0" cy="0" r="88" fill="none" stroke="#DC2626" strokeWidth="12" />
              <line x1="-60" y1="-60" x2="60" y2="60" stroke="#DC2626" strokeWidth="12" strokeLinecap="round" />
            </g>
            <Person x={125} y={205} shirt="#0E9F6E" expression="firm" />
            <Person x={515} y={205} shirt="#1D6FD8" expression="worried" />
            <rect x="195" y="278" width="250" height="34" rx="17" fill="#DC2626" />
            <text x="320" y="300" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="700">
              CẤM THUỐC LÁ ĐIỆN TỬ TỪ 2025
            </text>
          </g>
        )}

        {preset === 'say-no-courage' && (
          <g>
            {/* Giant Protective Shield + Bold "KHÔNG!" badge */}
            <g transform="translate(320, 155)">
              <path
                d="M0 -98 L82 -64 L82 14 C82 68 42 102 0 116 C-42 102 -82 68 -82 14 L-82 -64 Z"
                fill="#0B4F8C"
                stroke="#FFFFFF"
                strokeWidth="6"
              />
              <path
                d="M0 -80 L66 -52 L66 10 C66 54 34 82 0 94 C-34 82 -66 54 -66 10 L-66 -52 Z"
                fill="#1D6FD8"
              />
              <text x="0" y="-6" textAnchor="middle" fill="#FFFFFF" fontSize="28" fontWeight="800">
                NÓI
              </text>
              <text x="0" y="32" textAnchor="middle" fill="#6EE7B7" fontSize="34" fontWeight="900">
                KHÔNG!
              </text>
            </g>
            <Person x={135} y={205} shirt="#10B981" expression="firm" scale={1.1} />
            <Person x={505} y={205} shirt="#0B4F8C" expression="happy" scale={1.1} />
          </g>
        )}

        {preset === 'health-damage' && (
          <g>
            {/* Brain / Heart medical alert panel */}
            <rect x="145" y="55" width="350" height="190" rx="18" fill="#FFFFFF" stroke="#DC2626" strokeWidth="3" />
            <rect x="145" y="55" width="350" height="38" rx="15" fill="#DC2626" />
            <text x="320" y="79" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="700">
              CẢNH BÁO TÁC HẠI LÊN NÃO BỘ & TIM MẠCH
            </text>
            {/* Stylized Brain icon */}
            <g transform="translate(245, 165)">
              <circle cx="-16" cy="-8" r="24" fill="#FEE2E2" stroke="#EF4444" strokeWidth="3" />
              <circle cx="16" cy="-8" r="24" fill="#FEE2E2" stroke="#EF4444" strokeWidth="3" />
              <circle cx="-12" cy="14" r="18" fill="#FEE2E2" stroke="#EF4444" strokeWidth="3" />
              <circle cx="12" cy="14" r="18" fill="#FEE2E2" stroke="#EF4444" strokeWidth="3" />
              <path d="M-8 -18 L4 0 L-6 4 L8 22" fill="none" stroke="#B91C1C" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
            </g>
            {/* ECG waveform */}
            <path
              d="M320 165 L350 165 L364 128 L378 198 L394 148 L408 165 L455 165"
              fill="none"
              stroke="#DC2626"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <text x="385" y="218" textAnchor="middle" fill="#475569" fontSize="12" fontWeight="600">
              Ảo giác • Loạn thần • Sốc thuốc
            </text>
          </g>
        )}

        {preset === 'laughing-gas-warning' && (
          <g>
            {/* Balloon + Warning */}
            <g transform="translate(260, 145)">
              <ellipse cx="0" cy="-10" rx="52" ry="62" fill="#F59E0B" stroke="#B45309" strokeWidth="3" />
              <text x="0" y="-12" textAnchor="middle" fill="#FFFFFF" fontSize="22" fontWeight="900">
                N2O
              </text>
              <text x="0" y="12" textAnchor="middle" fill="#FEF3C7" fontSize="12" fontWeight="700">
                BÓNG CƯỜI
              </text>
              <path d="M0 52 Q12 85 -6 112" fill="none" stroke="#78350F" strokeWidth="3" />
              {/* Cross */}
              <line x1="-58" y1="-58" x2="58" y2="58" stroke="#DC2626" strokeWidth="10" strokeLinecap="round" />
              <line x1="58" y1="-58" x2="-58" y2="58" stroke="#DC2626" strokeWidth="10" strokeLinecap="round" />
            </g>
            {/* Warning card */}
            <rect x="355" y="95" width="225" height="135" rx="14" fill="#FFFFFF" stroke="#DC2626" strokeWidth="2.5" />
            <text x="468" y="128" textAnchor="middle" fill="#DC2626" fontSize="15" fontWeight="800">
              KHÔNG HỀ VÔ HẠI!
            </text>
            <text x="468" y="156" textAnchor="middle" fill="#334155" fontSize="12.5" fontWeight="600">
              • Tổn thương tủy sống
            </text>
            <text x="468" y="180" textAnchor="middle" fill="#334155" fontSize="12.5" fontWeight="600">
              • Tê liệt dây thần kinh
            </text>
            <text x="468" y="204" textAnchor="middle" fill="#334155" fontSize="12.5" fontWeight="600">
              • Ngừng thở do thiếu oxy
            </text>
          </g>
        )}

        {preset === 'family-embrace' && (
          <g>
            {/* Warm Home Roof */}
            <path d="M130 145 L320 45 L510 145 Z" fill="#0B4F8C" />
            <rect x="165" y="145" width="310" height="120" fill="#FFFFFF" stroke="#0B4F8C" strokeWidth="3" />
            {/* Heart above family */}
            <path
              d="M320 112 C320 96, 295 92, 295 108 C295 122, 320 135, 320 135 C320 135, 345 122, 345 108 C345 92, 320 96, 320 112 Z"
              fill="#10B981"
            />
            <Person x={245} y={195} shirt="#1D6FD8" expression="happy" scale={1.08} />
            <Person x={320} y={208} shirt="#10B981" expression="happy" scale={0.86} />
            <Person x={395} y={195} shirt="#0EA5E9" expression="happy" scale={1.04} />
          </g>
        )}

        {preset === 'safe-school' && (
          <g>
            {/* School Building */}
            <rect x="120" y="98" width="400" height="158" rx="10" fill="#FFFFFF" stroke="#1D6FD8" strokeWidth="3" />
            <polygon points="105,102 320,38 535,102" fill="#0B4F8C" />
            <rect x="275" y="185" width="90" height="71" rx="6" fill="#DBEAFE" stroke="#1D6FD8" strokeWidth="2.5" />
            {[160, 215, 425, 480].map((wx) => (
              <rect key={wx} x={wx - 18} y="128" width="36" height="36" rx="4" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2" />
            ))}
            <rect x="200" y="72" width="240" height="30" rx="15" fill="#10B981" />
            <text x="320" y="92" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="800">
              TRƯỜNG HỌC KHÔNG MA TÚY
            </text>
            <Person x={200} y={215} shirt="#1D6FD8" expression="happy" scale={0.85} />
            <Person x={440} y={215} shirt="#0E9F6E" expression="happy" scale={0.85} />
          </g>
        )}

        {preset === 'helpline-support' && (
          <g>
            {/* Emergency Hotline Cards */}
            <rect x="85" y="65" width="215" height="150" rx="18" fill="#FFFFFF" stroke="#0E9F6E" strokeWidth="3.5" />
            <rect x="85" y="65" width="215" height="40" rx="14" fill="#0E9F6E" />
            <text x="192" y="91" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="700">
              BẢO VỆ TRẺ EM 24/7
            </text>
            <text x="192" y="158" textAnchor="middle" fill="#065F46" fontSize="54" fontWeight="900">
              111
            </text>
            <text x="192" y="192" textAnchor="middle" fill="#475569" fontSize="12" fontWeight="600">
              Miễn phí • Bảo mật
            </text>

            <rect x="340" y="65" width="215" height="150" rx="18" fill="#FFFFFF" stroke="#0B4F8C" strokeWidth="3.5" />
            <rect x="340" y="65" width="215" height="40" rx="14" fill="#0B4F8C" />
            <text x="448" y="91" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="700">
              CẢNH SÁT KHẨN CẤP
            </text>
            <text x="448" y="158" textAnchor="middle" fill="#0B4F8C" fontSize="54" fontWeight="900">
              113
            </text>
            <text x="448" y="192" textAnchor="middle" fill="#475569" fontSize="12" fontWeight="600">
              Tố giác tội phạm ma túy
            </text>
          </g>
        )}

        {preset === 'fresh-start' && (
          <g>
            {/* Sunrise & Winding Path */}
            <circle cx="320" cy="215" r="76" fill="#FDE68A" opacity="0.85" />
            <circle cx="320" cy="215" r="52" fill="#FBBF24" opacity="0.85" />
            <path d="M0 255 Q160 205 320 245 T640 230 L640 360 L0 360 Z" fill="#10B981" opacity="0.35" />
            <path d="M270 360 Q305 290 320 255 Q335 290 370 360 Z" fill="#FFFFFF" opacity="0.85" />
            <Person x={320} y={195} shirt="#0B4F8C" expression="happy" scale={1.15} />
            <rect x="195" y="55" width="250" height="36" rx="18" fill="#0E9F6E" />
            <text x="320" y="78" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="800">
              KHỞI ĐẦU MỚI • KHÔNG KỲ THỊ
            </text>
          </g>
        )}

        {preset === 'worried-talk' && (
          <g>
            {/* Thought cloud & tension lines */}
            <rect x="195" y="45" width="250" height="72" rx="36" fill="#FFFFFF" stroke="#F59E0B" strokeWidth="3" />
            <text x="320" y="78" textAnchor="middle" fill="#B45309" fontSize="15" fontWeight="800">
              CẢNH GIÁC & SUY NGHĨ KỸ!
            </text>
            <text x="320" y="100" textAnchor="middle" fill="#64748B" fontSize="12.5" fontWeight="600">
              Đừng để áp lực đánh lừa bạn
            </text>
            <Person x={225} y={200} shirt="#1D6FD8" expression="worried" scale={1.1} />
            <Person x={415} y={200} shirt="#0E9F6E" expression="firm" scale={1.1} />
          </g>
        )}

        {preset === 'teacher-guidance' && (
          <g>
            {/* Classroom Chalkboard */}
            <rect x="115" y="48" width="410" height="145" rx="12" fill="#065F46" stroke="#92400E" strokeWidth="8" />
            <text x="320" y="95" textAnchor="middle" fill="#FFFFFF" fontSize="18" fontWeight="800">
              KIẾN THỨC PHÒNG, CHỐNG MA TÚY
            </text>
            <text x="320" y="128" textAnchor="middle" fill="#A7F3D0" fontSize="14" fontWeight="600">
              1. Nhận diện sớm  •  2. Nói KHÔNG  •  3. Báo người tin cậy
            </text>
            <text x="320" y="158" textAnchor="middle" fill="#FEF08A" fontSize="13" fontWeight="600">
              Luật Phòng, chống ma túy & Kỹ năng tự bảo vệ
            </text>
            <Person x={175} y={208} shirt="#0B4F8C" expression="happy" scale={1.05} />
            <Person x={465} y={214} shirt="#10B981" expression="happy" scale={0.95} />
          </g>
        )}

        {preset === 'police-community' && (
          <g>
            {/* Civic Shield & Community */}
            <g transform="translate(320, 122)">
              <path d="M0 -68 L58 -44 L58 10 C58 48 30 72 0 82 C-30 72 -58 48 -58 10 L-58 -44 Z" fill="#0B4F8C" stroke="#FBBF24" strokeWidth="4" />
              <polygon points="0,-24 8,-4 29,-4 12,9 18,29 0,17 -18,29 -12,9 -29,-4 -8,-4" fill="#FBBF24" />
            </g>
            <Person x={165} y={205} shirt="#15803D" expression="happy" scale={1.05} />
            <Person x={475} y={205} shirt="#1D6FD8" expression="happy" scale={1.05} />
            <rect x="135" y="278" width="370" height="34" rx="17" fill="#0B4F8C" />
            <text x="320" y="300" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="700">
              NHÀ TRƯỜNG – GIA ĐÌNH – CÔNG AN ĐỒNG HÀNH
            </text>
          </g>
        )}

        {preset === 'happy-victory' && (
          <g>
            {/* Celebration stars & ribbons */}
            <circle cx="110" cy="85" r="8" fill="#F59E0B" />
            <circle cx="530" cy="80" r="10" fill="#10B981" />
            <circle cx="215" cy="52" r="6" fill="#3B82F6" />
            <circle cx="425" cy="52" r="7" fill="#0EA5E9" />
            <g transform="translate(320, 108)">
              <rect x="-200" y="-26" width="400" height="52" rx="26" fill="#0E9F6E" stroke="#FFFFFF" strokeWidth="4" />
              <text x="0" y="6" textAnchor="middle" fill="#FFFFFF" fontSize="15.5" fontWeight="800">
                VÌ CỘNG ĐỒNG KHỎE MẠNH, AN TOÀN
              </text>
            </g>
            <Person x={210} y={205} shirt="#1D6FD8" expression="happy" scale={1.05} />
            <Person x={320} y={195} shirt="#10B981" expression="happy" scale={1.12} />
            <Person x={430} y={205} shirt="#0EA5E9" expression="happy" scale={1.05} />
          </g>
        )}
      </svg>

      {label && !compact && (
        <div className="absolute bottom-2.5 left-2.5 rounded-full bg-slate-900/75 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
          {label}
        </div>
      )}
    </div>
  );
};
