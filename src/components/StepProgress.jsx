const STEPS = ['Start', 'Size', 'Paper', 'Cover', 'Binding', 'Review']

export function StepProgress({ current }) {
  return (
    <div className="mb-8">
      <div className="flex items-center gap-2 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {STEPS.map((label, i) => {
          const n = i + 1
          const active = n === current
          const done = n < current
          return (
            <div key={label} className="flex shrink-0 items-center gap-2">
              <div
                className={[
                  'flex h-9 min-w-[2.25rem] items-center justify-center rounded-full px-3 text-sm font-semibold transition-colors',
                  active
                    ? 'bg-[var(--amber)] text-[var(--ink)]'
                    : done
                      ? 'bg-[var(--spine)] text-[var(--white)]'
                      : 'bg-[var(--paper-gray)] text-[var(--spine)]',
                ].join(' ')}
              >
                {n}
              </div>
              <span
                className={[
                  'text-sm font-medium',
                  active ? 'text-[var(--ink)]' : 'text-[var(--spine)] opacity-70',
                ].join(' ')}
              >
                {label}
              </span>
              {n < STEPS.length && <span className="px-1 text-[var(--paper-gray)]">·</span>}
            </div>
          )
        })}
      </div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--paper-gray)]">
        <div
          className="h-full rounded-full bg-[var(--amber)] transition-all duration-500"
          style={{ width: `${((current - 1) / (STEPS.length - 1)) * 100}%` }}
        />
      </div>
    </div>
  )
}
