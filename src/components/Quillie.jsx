export function Quillie({ mood = 'happy', size = 80, className = '' }) {
  const height = size
  const width = (size * 100) / 120

  return (
    <svg
      className={className}
      width={width}
      height={height}
      viewBox="0 0 100 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="quillFeather" x1="18" y1="10" x2="72" y2="96" gradientUnits="userSpaceOnUse">
          <stop stopColor="#C99563" />
          <stop offset="1" stopColor="#B07D4A" />
        </linearGradient>
        <linearGradient id="quillSpineGrad" x1="44" y1="8" x2="44" y2="102" gradientUnits="userSpaceOnUse">
          <stop stopColor="#8A5E30" />
          <stop offset="1" stopColor="#6B4F35" />
        </linearGradient>
      </defs>

      <path
        d="M46 108C38 104 30 98 26 90C22 82 24 72 30 62C36 52 44 42 50 32C56 22 60 12 62 6C63 3 65 2 68 3C71 4 72 7 71 10C69 18 65 28 60 38C55 48 48 58 44 66C40 74 38 82 40 88C42 94 48 98 54 100C56 101 58 103 57 105C56 107 54 108 52 108C50 108 48 108 46 108Z"
        fill="url(#quillFeather)"
      />
      <path
        d="M68 3C66 8 64 16 61 26C58 36 54 46 50 54C46 62 44 70 44 78C44 86 47 94 52 100"
        stroke="url(#quillSpineGrad)"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path d="M26 90C22 96 18 104 16 112C15 114 16 116 18 116H32C34 116 35 114 34 112C32 104 30 96 26 90Z" fill="#E8E0D0" stroke="#6B4F35" strokeWidth="1.2" />
      <path d="M22 112H28" stroke="#6B4F35" strokeWidth="1.4" strokeLinecap="round" />

      {mood === 'thinking' && (
        <g opacity="0.9">
          <circle cx="78" cy="18" r="7" fill="var(--white, #FDFAF5)" stroke="#6B4F35" strokeWidth="1.2" />
          <circle cx="84" cy="10" r="4" fill="var(--white, #FDFAF5)" stroke="#6B4F35" strokeWidth="1" />
          <circle cx="88" cy="5" r="2.2" fill="var(--white, #FDFAF5)" stroke="#6B4F35" strokeWidth="0.8" />
        </g>
      )}

      {mood === 'excited' && (
        <g fill="#F5ECD5" stroke="#B07D4A" strokeWidth="0.9">
          <path d="M82 8L84 12L88 11L85 14L87 18L83 15L80 19L80 14L76 13L80 12L82 8Z" />
          <path d="M14 22L15.5 25L19 24.2L16.8 27L18.5 30L15.2 28.2L13 31L13.2 27L10 26L13.5 25.2L14 22Z" />
        </g>
      )}

      {mood === 'happy' && (
        <>
          <circle cx="40" cy="52" r="3.2" fill="#2C1F14" />
          <circle cx="54" cy="52" r="3.2" fill="#2C1F14" />
          <path d="M42 60C44 63 48 65 52 63" stroke="#2C1F14" strokeWidth="1.4" strokeLinecap="round" />
        </>
      )}

      {mood === 'thinking' && (
        <>
          <circle cx="40" cy="52" r="3.2" fill="#2C1F14" />
          <path d="M52 50C54 51 55 53 54.5 55.5" stroke="#2C1F14" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M42 60C44 62 47 63 50 62" stroke="#2C1F14" strokeWidth="1.3" strokeLinecap="round" />
        </>
      )}

      {mood === 'excited' && (
        <>
          <ellipse cx="40" cy="52" rx="3.8" ry="4.4" fill="#2C1F14" />
          <ellipse cx="54" cy="52" rx="3.8" ry="4.4" fill="#2C1F14" />
          <path d="M41 61C44 65 50 66 55 62" stroke="#2C1F14" strokeWidth="1.5" strokeLinecap="round" />
        </>
      )}
    </svg>
  )
}
