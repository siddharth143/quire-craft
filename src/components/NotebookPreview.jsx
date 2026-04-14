import { COVER_ART_SEEDS } from '../data/coverArtSeeds'
import { templateCoverUrl } from '../data/templates'

function RulingPeek({ ruling, pageColor }) {
  const bg = {
    white: '#fdfaf5',
    cream: '#f5ecd5',
    gray: '#e8e0d0',
    pink: '#f8e4ec',
    blue: '#e4eef8',
    yellow: '#f8f4d9',
  }[pageColor] ?? '#f5ecd5'

  const stroke = 'rgba(44,31,20,0.18)'

  if (ruling === 'ruled') {
    return (
      <svg className="h-full w-full" viewBox="0 0 200 40" preserveAspectRatio="none">
        <rect width="200" height="40" fill={bg} />
        {Array.from({ length: 8 }).map((_, i) => (
          <line key={i} x1="8" y1={6 + i * 4.5} x2="192" y2={6 + i * 4.5} stroke={stroke} strokeWidth="0.6" />
        ))}
      </svg>
    )
  }
  if (ruling === 'dotted') {
    return (
      <svg className="h-full w-full" viewBox="0 0 200 40">
        <rect width="200" height="40" fill={bg} />
        {Array.from({ length: 9 }).map((_, r) =>
          Array.from({ length: 24 }).map((__, c) => (
            <circle key={`${r}-${c}`} cx={10 + c * 7.5} cy={6 + r * 4} r="0.55" fill={stroke} />
          )),
        )}
      </svg>
    )
  }
  if (ruling === 'grid') {
    return (
      <svg className="h-full w-full" viewBox="0 0 200 40" preserveAspectRatio="none">
        <rect width="200" height="40" fill={bg} />
        {Array.from({ length: 10 }).map((_, i) => (
          <line key={`v-${i}`} x1={8 + i * 19} y1="4" x2={8 + i * 19} y2="36" stroke={stroke} strokeWidth="0.5" />
        ))}
        {Array.from({ length: 8 }).map((_, i) => (
          <line key={`h-${i}`} x1="8" y1={6 + i * 4.5} x2="192" y2={6 + i * 4.5} stroke={stroke} strokeWidth="0.5" />
        ))}
      </svg>
    )
  }
  if (ruling === 'mixed') {
    return (
      <svg className="h-full w-full" viewBox="0 0 200 40">
        <rect width="200" height="40" fill={bg} />
        <rect x="8" y="6" width="90" height="28" fill="none" stroke={stroke} strokeWidth="0.5" />
        {Array.from({ length: 6 }).map((_, i) => (
          <line key={i} x1="110" y1={8 + i * 5} x2="190" y2={8 + i * 5} stroke={stroke} strokeWidth="0.55" />
        ))}
      </svg>
    )
  }
  return (
    <svg className="h-full w-full" viewBox="0 0 200 40">
      <rect width="200" height="40" fill={bg} />
    </svg>
  )
}

export function NotebookPreview({ config, className = '' }) {
  const spine =
    config.coverMaterial === 'leatherette'
      ? 'linear-gradient(180deg, #4a3424 0%, #2c1f14 100%)'
      : 'linear-gradient(180deg, #6b4f35 0%, #4a3626 100%)'

  let coverBg = config.coverColor
  if (config.coverMode === 'upload' && config.coverUploadName) {
    coverBg = 'linear-gradient(135deg, #fef3e2, #e8e0d0)'
  } else if (config.coverMode === 'templateArt') {
    const seed = COVER_ART_SEEDS[config.coverArtIndex % COVER_ART_SEEDS.length]
    coverBg = `url(${templateCoverUrl(seed, 600, 800)}) center/cover no-repeat`
  }

  const landscape = config.orientation === 'landscape'
  const aspectClass = landscape ? 'aspect-[5/3] w-full max-w-2xl' : 'aspect-[4/5] w-full max-w-md'

  return (
    <div
      className={`card relative overflow-hidden transition-all duration-300 ease-out ${aspectClass} ${className}`}
      style={{ borderRadius: 'var(--radius-lg)' }}
    >
      <div
        className={`flex h-full ${landscape ? 'flex-row' : 'flex-row'}`}
        style={{
          boxShadow: 'var(--shadow-lift)',
          transition: 'all 0.3s ease',
        }}
      >
        <div className="w-[12px] shrink-0" style={{ background: spine }} />
        <div className="relative min-h-0 flex-1">
          <div
            className="absolute inset-0"
            style={{
              background: coverBg,
              transition: 'background 0.3s ease',
            }}
          />
          {config.coverMode === 'upload' && (
            <div className="absolute inset-0 flex items-center justify-center bg-[rgba(253,250,245,0.65)] p-4 text-center text-sm font-medium text-[var(--spine)]">
              {config.coverUploadName ? `Design: ${config.coverUploadName}` : 'Upload your cover art'}
            </div>
          )}
          <div className="absolute bottom-3 right-3 rounded-full bg-[rgba(253,250,245,0.85)] px-2 py-1 text-[10px] font-semibold tracking-wide text-[var(--ink)]">
            <span style={{ fontFamily: "'Playfair Display', serif" }}>Quire</span>
            <span style={{ color: 'var(--amber)', fontFamily: "'Playfair Display', serif" }}>craft</span>
          </div>
        </div>
      </div>
      <div className="border-t border-[var(--paper-gray)] bg-[var(--white)] p-2">
        <div className="h-10 overflow-hidden rounded-md border border-[var(--paper-gray)]">
          <RulingPeek ruling={config.ruling} pageColor={config.pageColor} />
        </div>
      </div>
    </div>
  )
}
