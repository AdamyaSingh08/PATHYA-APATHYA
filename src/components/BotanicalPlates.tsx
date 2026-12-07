import React from 'react';

/**
 * Refined botanical ink-line illustrations & educational diagrams.
 * Designed in muted forest green, sage, olive, and terracotta to complement warm ivory.
 */

export const BotanicalSprig: React.FC<{ className?: string }> = ({ className = 'w-28 h-28' }) => (
  <svg
    viewBox="0 0 160 160"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Main curved botanical stem */}
    <path
      d="M26 138 C52 108, 76 74, 128 28"
      stroke="#1A5653"
      strokeWidth="1.2"
      strokeLinecap="round"
    />
    {/* Leaves along stem (Neem/Tulsi herbarium plate style) */}
    <path
      d="M52 106 C38 96, 30 78, 36 66 C48 72, 56 88, 52 106 Z"
      fill="#4E7A5B"
      fillOpacity="0.16"
      stroke="#1A5653"
      strokeWidth="1.1"
    />
    <path d="M51 105 L38 72" stroke="#1A5653" strokeWidth="0.7" strokeOpacity="0.6" />
    <path
      d="M66 90 C84 94, 98 106, 100 118 C84 118, 70 106, 66 90 Z"
      fill="#4E7A5B"
      fillOpacity="0.14"
      stroke="#1A5653"
      strokeWidth="1.1"
    />
    <path d="M67 91 L96 114" stroke="#1A5653" strokeWidth="0.7" strokeOpacity="0.6" />
    <path
      d="M84 72 C68 62, 62 44, 68 32 C80 38, 88 54, 84 72 Z"
      fill="#3B5978"
      fillOpacity="0.16"
      stroke="#1A5653"
      strokeWidth="1.1"
    />
    <path d="M83 71 L70 38" stroke="#1A5653" strokeWidth="0.7" strokeOpacity="0.6" />
    <path
      d="M100 54 C118 56, 134 66, 138 78 C122 80, 108 68, 100 54 Z"
      fill="#4E7A5B"
      fillOpacity="0.16"
      stroke="#1A5653"
      strokeWidth="1.1"
    />
    <path d="M101 55 L133 74" stroke="#1A5653" strokeWidth="0.7" strokeOpacity="0.6" />
    {/* Delicate berries / Amla buds */}
    <circle cx="114" cy="36" r="5" fill="#B94E3E" fillOpacity="0.2" stroke="#B94E3E" strokeWidth="1" />
    <circle cx="128" cy="24" r="3.5" fill="#B94E3E" fillOpacity="0.2" stroke="#B94E3E" strokeWidth="1" />
    <circle cx="44" cy="122" r="3.5" fill="#9F7126" fillOpacity="0.2" stroke="#9F7126" strokeWidth="1" />
  </svg>
);

export const HerbariumDivider: React.FC<{ className?: string }> = ({ className = 'w-full h-6' }) => (
  <svg
    viewBox="0 0 400 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <line x1="0" y1="12" x2="168" y2="12" stroke="#DCE3DD" strokeWidth="1" />
    <path d="M186 12 C192 5, 198 5, 200 12 C202 19, 208 19, 214 12" stroke="#4E7A5B" strokeWidth="1.2" />
    <circle cx="200" cy="12" r="2.2" fill="#1A5653" />
    <line x1="232" y1="12" x2="400" y2="12" stroke="#DCE3DD" strokeWidth="1" />
  </svg>
);

export const ShadRasaWheel: React.FC<{ lang: 'en' | 'hi' }> = ({ lang }) => {
  const tastes = [
    {
      en: 'Madhura',
      subEn: 'Sweet',
      hi: 'मधुर (मीठा)',
      effectEn: 'Vata↓ Pitta↓ Kapha↑',
      effectHi: 'वात↓ पित्त↓ कफ↑',
      angle: -90,
      color: '#1A5653',
    },
    {
      en: 'Amla',
      subEn: 'Sour',
      hi: 'अम्ल (खट्टा)',
      effectEn: 'Vata↓ Pitta↑ Kapha↑',
      effectHi: 'वात↓ पित्त↑ कफ↑',
      angle: -30,
      color: '#9F7126',
    },
    {
      en: 'Lavana',
      subEn: 'Salty',
      hi: 'लवण (नमकीन)',
      effectEn: 'Vata↓ Pitta↑ Kapha↑',
      effectHi: 'वात↓ पित्त↑ कफ↑',
      angle: 30,
      color: '#B94E3E',
    },
    {
      en: 'Katu',
      subEn: 'Pungent',
      hi: 'कटु (तीखा)',
      effectEn: 'Vata↑ Pitta↑ Kapha↓',
      effectHi: 'वात↑ पित्त↑ कफ↓',
      angle: 90,
      color: '#B94E3E',
    },
    {
      en: 'Tikta',
      subEn: 'Bitter',
      hi: 'तिक्त (कड़वा)',
      effectEn: 'Vata↑ Pitta↓ Kapha↓',
      effectHi: 'वात↑ पित्त↓ कफ↓',
      angle: 150,
      color: '#4E7A5B',
    },
    {
      en: 'Kashaya',
      subEn: 'Astringent',
      hi: 'कषाय (कसैला)',
      effectEn: 'Vata↑ Pitta↓ Kapha↓',
      effectHi: 'वात↑ पित्त↓ कफ↓',
      angle: 210,
      color: '#3B5978',
    },
  ];

  return (
    <svg viewBox="0 0 420 340" className="w-full max-w-md mx-auto" role="img" aria-label="Shad-Rasa Six Tastes Diagram">
      <circle cx="210" cy="170" r="112" fill="#F9F6EE" stroke="#DCE3DD" strokeWidth="1.2" strokeDasharray="4 4" />
      <circle cx="210" cy="170" r="52" fill="#FFFFFF" stroke="#1A5653" strokeWidth="1.2" />
      <text x="210" y="165" textAnchor="middle" className="fill-[#1A5653] text-[13px] font-semibold" style={{ fontFamily: 'Fraunces, serif' }}>
        {lang === 'hi' ? 'षड्रस' : 'Shad-Rasa'}
      </text>
      <text x="210" y="184" textAnchor="middle" className="fill-[#4B5854] text-[10px]">
        {lang === 'hi' ? 'छह मूल स्वाद' : 'Six Classical Tastes'}
      </text>

      {tastes.map((taste) => {
        const rad = (taste.angle * Math.PI) / 180;
        const x = 210 + Math.cos(rad) * 112;
        const y = 170 + Math.sin(rad) * 112;
        const lx = 210 + Math.cos(rad) * 60;
        const ly = 170 + Math.sin(rad) * 60;
        return (
          <g key={taste.en}>
            <line x1={lx} y1={ly} x2={x} y2={y} stroke="#CFC6B5" strokeWidth="1" />
            <circle cx={x} cy={y} r="36" fill="#FFFFFF" stroke={taste.color} strokeWidth="1.2" />
            <text x={x} y={y - 6} textAnchor="middle" className="fill-[#222B29] text-[11px] font-semibold">
              {lang === 'hi' ? taste.hi.split(' ')[0] : taste.en}
            </text>
            <text x={x} y={y + 8} textAnchor="middle" className="fill-[#4B5854] text-[9.5px]">
              {lang === 'hi' ? taste.hi.split(' ')[1] || '' : taste.subEn}
            </text>
            <text x={x} y={y + 21} textAnchor="middle" fill={taste.color} className="text-[8.5px] font-medium">
              {lang === 'hi' ? taste.effectHi : taste.effectEn}
            </text>
          </g>
        );
      })}
    </svg>
  );
};

export const AgniFlowDiagram: React.FC<{ lang: 'en' | 'hi' }> = ({ lang }) => (
  <svg viewBox="0 0 520 180" className="w-full" role="img" aria-label="Agni and Pathya Digestion Diagram">
    <rect x="12" y="24" width="142" height="126" rx="8" fill="#FFFFFF" stroke="#DCE3DD" strokeWidth="1.2" />
    <text x="83" y="52" textAnchor="middle" className="fill-[#1A5653] text-[12px] font-semibold">
      {lang === 'hi' ? '1. आहार व संस्कार' : '1. Food & Samskara'}
    </text>
    <text x="83" y="76" textAnchor="middle" className="fill-[#4B5854] text-[10px]">
      {lang === 'hi' ? 'रस · गुण · वीर्य · मात्रा' : 'Rasa · Guna · Virya · Matra'}
    </text>
    <text x="83" y="98" textAnchor="middle" className="fill-[#6B7873] text-[9.5px]">
      {lang === 'hi' ? 'ताज़ा व परिस्थिति-अनुकूल' : 'Fresh & context-matched'}
    </text>

    <path d="M162 87 L186 87" stroke="#1A5653" strokeWidth="1.4" markerEnd="url(#arrow)" />

    <rect x="192" y="16" width="136" height="142" rx="8" fill="#E8F2EB" stroke="#1A5653" strokeWidth="1.2" />
    <text x="260" y="48" textAnchor="middle" className="fill-[#1A5653] text-[13px] font-semibold">
      {lang === 'hi' ? '2. अग्नि (पाचन)' : '2. Agni (Transform)'}
    </text>
    <text x="260" y="72" textAnchor="middle" className="fill-[#222B29] text-[10px]">
      {lang === 'hi' ? 'समाग्नि = स्वच्छ पाचन' : 'Samagni = Clean digestion'}
    </text>
    <text x="260" y="94" textAnchor="middle" className="fill-[#4B5854] text-[9.5px]">
      {lang === 'hi' ? 'मंदाग्नि = सुस्त भारीपन' : 'Mandagni = Sluggish'}
    </text>
    <text x="260" y="114" textAnchor="middle" className="fill-[#B94E3E] text-[9.5px]">
      {lang === 'hi' ? 'तीक्ष्णाग्नि = अम्ल/जलन' : 'Tikshnagni = Sharp/Acid'}
    </text>

    <path d="M336 60 L362 48" stroke="#1A5653" strokeWidth="1.4" />
    <path d="M336 112 L362 124" stroke="#B94E3E" strokeWidth="1.4" />

    <rect x="366" y="18" width="142" height="62" rx="8" fill="#FFFFFF" stroke="#1A5653" strokeWidth="1.2" />
    <text x="437" y="44" textAnchor="middle" className="fill-[#1A5653] text-[11px] font-semibold">
      {lang === 'hi' ? 'पथ्य परिणाम: सार पोषण' : 'Pathya Result: Clean Rasa'}
    </text>
    <text x="437" y="63" textAnchor="middle" className="fill-[#4B5854] text-[9.5px]">
      {lang === 'hi' ? 'हल्कापन, ऊर्जा व स्पष्ट स्रोतस' : 'Clarity, steady energy'}
    </text>

    <rect x="366" y="96" width="142" height="62" rx="8" fill="#FCECE9" stroke="#B94E3E" strokeWidth="1.2" />
    <text x="437" y="122" textAnchor="middle" className="fill-[#B94E3E] text-[11px] font-semibold">
      {lang === 'hi' ? 'अपथ्य परिणाम: आम संचय' : 'Apathya Result: Ama'}
    </text>
    <text x="437" y="141" textAnchor="middle" className="fill-[#4B5854] text-[9.5px]">
      {lang === 'hi' ? 'भारीपन, अम्लता व अवरोध' : 'Sluggishness, acidity'}
    </text>
  </svg>
);
