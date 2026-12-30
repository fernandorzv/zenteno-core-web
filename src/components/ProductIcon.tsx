import type { Mission, ProductivityProduct } from '../data/types'

export type ProductIconId = Mission['id'] | ProductivityProduct['id']

type ProductIconProps = {
  id: ProductIconId
  size?: number
  /** Dark-surface variant (only the Modernization icons have one). */
  night?: boolean
  className?: string
}

const NIGHT_VARIANTS: ReadonlySet<ProductIconId> = new Set([
  'ignition',
  'launchbase',
  'oberon',
])

/** Product icon from the Zenteno Core icon family (decorative). */
export function ProductIcon({
  id,
  size = 48,
  night = false,
  className,
}: ProductIconProps) {
  const file = night && NIGHT_VARIANTS.has(id) ? `${id}-night` : id
  return (
    <img
      src={`${import.meta.env.BASE_URL}icons/products/${file}.svg`}
      alt=""
      aria-hidden="true"
      width={size}
      height={size}
      decoding="async"
      className={className}
    />
  )
}
