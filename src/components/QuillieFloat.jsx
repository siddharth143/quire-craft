import { AnimatePresence, motion } from 'framer-motion'
import { useMemo, useState } from 'react'
import { Quillie } from './Quillie'

const DIALOGUE = {
  1: 'Pick a starting point — or start from scratch, I won’t judge!',
  2: 'How big should your book be? A5 is our most-loved everyday size.',
  3: 'What’s inside matters most. Higher GSM means richer writing.',
  4: 'Your cover is the first hello your book gives the world.',
  5: 'Spiral lay-flat is my personal favourite for journaling — little extras help too.',
  6: 'Look at what you made. This doesn’t exist anywhere else.',
}

const TIPS = {
  1: ['Templates speed things up without locking you in.', 'Scratch builds are perfect when you already know the specs.', 'You can change anything later in the wizard.'],
  2: ['A6 fits pockets; A4 loves desks and studios.', 'Landscape shines for sketches and spreads.', 'Dimensions update instantly in your preview.'],
  3: ['70 GSM is featherlight; 100 GSM loves markers.', 'Mixed ruling is lovely for notes + sketches.', 'Pastel pages soften bright inks beautifully.'],
  4: ['Leatherette deepens the spine tone automatically.', '300 DPI artwork prints crisply at size.', 'Matte stays subtle; soft-touch feels velvety.'],
  5: ['Hardcover adds heirloom weight — worth it for gifts.', 'Ribbons are surprisingly delightful every day.', 'Dedications print on page one when selected.'],
  6: ['Your total updates live with every choice.', 'Delivery is typically 3–5 working days.', 'We’ll WhatsApp you when it ships.'],
}

function moodForStep(step, config) {
  if (step === 3) {
    if (config.gsm === 70) return 'thinking'
    if (config.gsm === 100) return 'excited'
    return 'happy'
  }
  if (step === 4) return 'excited'
  if (step === 6) return 'excited'
  if (step === 2 || step === 5) return 'happy'
  return 'happy'
}

export function QuillieFloat({ step, config }) {
  const [open, setOpen] = useState(false)
  const mood = useMemo(() => moodForStep(step, config), [step, config])
  const line = DIALOGUE[step] ?? DIALOGUE[1]
  const tips = TIPS[step] ?? TIPS[1]

  return (
    <div className="pointer-events-auto absolute bottom-2 left-2 z-20 sm:bottom-4 sm:left-4">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.98 }}
            transition={{ duration: 0.25 }}
            className="card mb-3 max-w-[min(92vw,280px)] cursor-default p-4 text-sm text-[var(--ink)] shadow-lg"
            role="dialog"
            aria-label="Quillie tips"
          >
            <p className="mb-2 font-semibold text-[var(--spine)]">A tiny nudge from Quillie</p>
            <ul className="list-disc space-y-1 pl-4">
              {tips.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        layout
        onClick={() => setOpen((o) => !o)}
        className="flex max-w-[min(92vw,320px)] items-end gap-2 rounded-2xl bg-transparent text-left"
        aria-expanded={open}
      >
        <div className="relative rounded-2xl bg-[rgba(253,250,245,0.92)] p-2 shadow-md ring-1 ring-[var(--paper-gray)]">
          <div className="absolute -right-1 top-6 h-3 w-3 rotate-45 rounded-sm bg-[rgba(253,250,245,0.92)] ring-1 ring-[var(--paper-gray)]" />
          <p className="relative z-10 pl-1 pr-2 text-sm font-medium leading-snug text-[var(--ink)]">{line}</p>
        </div>
        <div className="quillie-float-bounce shrink-0 rounded-full bg-[rgba(253,250,245,0.9)] p-1 shadow-md ring-1 ring-[var(--paper-gray)]">
          <Quillie mood={mood} size={72} />
        </div>
      </motion.button>
    </div>
  )
}
