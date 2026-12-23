import type { Mission } from '../data/types'

const ACCENT = 'var(--color-accent)'
const PETROL = 'var(--color-petrol)'

/** Small line drawing for each mission: map pin, mail and a rising 5-stage path. */
export function MissionVisual({ id }: { id: Mission['id'] }) {
  return (
    <svg
      aria-hidden="true"
      width="120"
      height="84"
      viewBox="0 0 120 84"
      fill="none"
      stroke={ACCENT}
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {id === 'ignition' && (
        <>
          <path d="M34 70s-18-18-18-32a18 18 0 0 1 36 0c0 14-18 32-18 32z" />
          <circle cx="34" cy="38" r="6" />
          <rect x="62" y="16" width="50" height="30" rx="12" />
          <path d="M70 46l-6 10 12-10M74 28h26M74 35h16" />
          <path d="M10 78h50" strokeDasharray="3 5" />
        </>
      )}
      {id === 'launchbase' && (
        <>
          <rect x="8" y="24" width="60" height="42" rx="6" />
          <path d="M8 30l30 20 30-20" />
          <rect x="72" y="8" width="42" height="28" rx="12" />
          <path d="M80 36l-4 9 12-9" />
          <circle cx="85" cy="22" r="1.8" fill={ACCENT} />
          <circle cx="93" cy="22" r="1.8" fill={ACCENT} />
          <circle cx="101" cy="22" r="1.8" fill={ACCENT} />
        </>
      )}
      {id === 'oberon' && (
        <>
          <path d="M10 72L34 58L58 48L82 30L108 12" />
          {[
            [10, 72],
            [34, 58],
            [58, 48],
            [82, 30],
          ].map(([cx, cy]) => (
            <circle key={cx} cx={cx} cy={cy} r="5" fill={PETROL} />
          ))}
          <circle cx="108" cy="12" r="6" fill={ACCENT} />
          <path d="M10 80h100" strokeDasharray="3 5" />
        </>
      )}
    </svg>
  )
}
