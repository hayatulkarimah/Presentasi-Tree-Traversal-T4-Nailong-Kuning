import React from 'react';

export type NailongMood = 'happy' | 'wave' | 'think' | 'celebrate';

interface NailongMascotProps {
  mood?: NailongMood;
  size?: number;
  className?: string;
  label?: string;
}

/**
 * Ilustrasi maskot naga/dinosaurus kuning gemoy orisinal (inline SVG).
 * Catatan: Jika nantinya ingin mengganti dengan file stiker PNG lokal,
 * cukup letakkan file di `/public/assets/nailong-<mood>.png` lalu ubah
 * return JSX komponen ini menjadi `<img src={`/assets/nailong-${mood}.png`} ... />`.
 */
export const NailongMascot: React.FC<NailongMascotProps> = ({
  mood = 'happy',
  size = 120,
  className = '',
  label = 'Maskot Kelompok Nailong Kuning',
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 180 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label={label}
    >
      {/* Bayangan lembut di bawah kaki */}
      <ellipse cx="90" cy="162" rx="44" ry="8" fill="#D9A01C" fillOpacity="0.22" />

      {/* Ekor gemoy di sisi kanan belakang */}
      <path
        d="M126 128C144 128 156 116 156 105C156 100 151 98 147 101C143 104 139 111 124 114"
        fill="#FFD43B"
        stroke="#6B4214"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Jambul kecil di punggung ekor */}
      <circle cx="147" cy="106" r="4" fill="#F59E0B" />

      {/* Jambul kepala naga bulat */}
      <path
        d="M72 34C74 22 83 21 86 30"
        fill="#F59E0B"
        stroke="#6B4214"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M90 30C94 18 105 20 105 32"
        fill="#F59E0B"
        stroke="#6B4214"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Lengan kiri */}
      {mood === 'wave' || mood === 'celebrate' ? (
        <path
          d="M46 104C29 94 25 76 34 69C41 64 50 75 56 91"
          fill="#FFD43B"
          stroke="#6B4214"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ) : (
        <path
          d="M48 106C35 110 31 124 38 131C44 136 53 128 56 118"
          fill="#FFD43B"
          stroke="#6B4214"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}

      {/* Lengan kanan */}
      {mood === 'celebrate' ? (
        <path
          d="M134 104C151 94 155 76 146 69C139 64 130 75 124 91"
          fill="#FFD43B"
          stroke="#6B4214"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ) : mood === 'think' ? (
        <path
          d="M126 110C136 102 128 91 114 95"
          fill="#FFD43B"
          stroke="#6B4214"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ) : (
        <path
          d="M132 106C145 110 149 124 142 131C136 136 127 128 124 118"
          fill="#FFD43B"
          stroke="#6B4214"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}

      {/* Kaki kiri & kanan */}
      <ellipse cx="70" cy="152" rx="16" ry="10" fill="#FFD43B" stroke="#6B4214" strokeWidth="3.5" />
      <ellipse cx="110" cy="152" rx="16" ry="10" fill="#FFD43B" stroke="#6B4214" strokeWidth="3.5" />

      {/* Tubuh & kepala bulat gemoy */}
      <path
        d="M90 30C55 30 38 56 38 88C38 122 52 152 90 152C128 152 142 122 142 88C142 56 125 30 90 30Z"
        fill="#FFD43B"
        stroke="#6B4214"
        strokeWidth="3.5"
      />

      {/* Perut krem lembut */}
      <ellipse cx="90" cy="120" rx="34" ry="25" fill="#FFF7D6" stroke="#EAB308" strokeWidth="2" />

      {/* Pipi merona peach */}
      <ellipse cx="59" cy="84" rx="9.5" ry="6" fill="#FF9E80" fillOpacity="0.6" />
      <ellipse cx="121" cy="84" rx="9.5" ry="6" fill="#FF9E80" fillOpacity="0.6" />

      {/* Highlight dahi halus */}
      <ellipse cx="69" cy="46" rx="12" ry="5" transform="rotate(-20 69 46)" fill="#FFFDF2" fillOpacity="0.6" />

      {/* Mata sesuai ekspresi */}
      {mood === 'celebrate' ? (
        <>
          <path d="M63 72C66 66 74 66 77 72" stroke="#3F2A14" strokeWidth="4" strokeLinecap="round" />
          <path d="M103 72C106 66 114 66 117 72" stroke="#3F2A14" strokeWidth="4" strokeLinecap="round" />
        </>
      ) : (
        <>
          <circle cx="70" cy="71" r="7" fill="#3F2A14" />
          <circle cx="110" cy="71" r="7" fill="#3F2A14" />
          {/* Kilau mata */}
          <circle cx="67.5" cy="68.5" r="2.6" fill="#FFFFFF" />
          <circle cx="107.5" cy="68.5" r="2.6" fill="#FFFFFF" />
          <circle cx="72.5" cy="73.5" r="1.2" fill="#FFFFFF" fillOpacity="0.7" />
          <circle cx="112.5" cy="73.5" r="1.2" fill="#FFFFFF" fillOpacity="0.7" />
        </>
      )}

      {/* Lubang hidung mungil */}
      <circle cx="85" cy="79" r="1.6" fill="#6B4214" />
      <circle cx="95" cy="79" r="1.6" fill="#6B4214" />

      {/* Mulut sesuai mood */}
      {mood === 'think' ? (
        <path d="M84 89C87 86 92 86 96 89" stroke="#3F2A14" strokeWidth="3.2" strokeLinecap="round" />
      ) : mood === 'celebrate' ? (
        <path
          d="M78 86C81 97 99 97 102 86Z"
          fill="#E86A5A"
          stroke="#3F2A14"
          strokeWidth="3"
          strokeLinejoin="round"
        />
      ) : (
        <path d="M80 86C85 93 95 93 100 86" stroke="#3F2A14" strokeWidth="3.2" strokeLinecap="round" />
      )}

      {/* Tanda tanya / kilau semangat untuk mood think / celebrate */}
      {mood === 'think' && (
        <g>
          <circle cx="144" cy="40" r="14" fill="#FFFDF2" stroke="#F59E0B" strokeWidth="2.5" />
          <text
            x="144"
            y="46"
            textAnchor="middle"
            fontFamily="Fredoka, sans-serif"
            fontSize="18"
            fontWeight="700"
            fill="#B45309"
          >
            ?
          </text>
        </g>
      )}
      {mood === 'celebrate' && (
        <g>
          <path d="M30 40L33 47L40 50L33 53L30 60L27 53L20 50L27 47Z" fill="#F59E0B" />
          <path d="M150 38L152.5 43.5L158 46L152.5 48.5L150 54L147.5 48.5L142 46L147.5 43.5Z" fill="#F59E0B" />
        </g>
      )}
    </svg>
  );
};
