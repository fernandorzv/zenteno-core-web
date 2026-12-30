import { useState } from 'react'
import type {
  Mission,
  ProductivityProduct,
  ProductsPageLegendItem,
  ProductTag,
} from '../../data/types'
import { ProductIcon } from '../../components/ProductIcon'
import styles from './ProductsMobile.module.css'

/* Phone cards for the products carousels (no illustrations, so each card fits on screen). */

export function MissionSlide({ mission }: { mission: Mission }) {
  return (
    <>
      <div className={styles.head}>
        <span className={styles.iconTile}>
          <ProductIcon id={mission.id} size={44} />
        </span>
        <div className={styles.headText}>
          <p className={styles.eyebrow}>Misión {mission.step}</p>
          <h3 className={styles.name}>
            <span className={styles.srOnly}>Zenteno </span>
            {shortName(mission.name)}
          </h3>
        </div>
      </div>
      <p className={styles.hook}>{mission.hook}</p>
      <span className={styles.audience}>{mission.tag}</span>
      <p className={styles.summary}>{mission.summary}</p>
    </>
  )
}

/** Cards show the product name without the brand prefix so every title fits on one line. */
const shortName = (name: string) => name.replace(/^Zenteno\s+/, '')

const statusClass: Partial<Record<ProductTag, string>> = {
  PRÓXIMAMENTE: styles.soon,
  BETA: styles.beta,
}

type ProductSlideProps = {
  product: ProductivityProduct
  legend: ProductsPageLegendItem[]
  onInterest: () => void
}

export function ProductSlide({
  product,
  legend,
  onInterest,
}: ProductSlideProps) {
  const [showType, setShowType] = useState(false)
  const [kind, ...status] = product.tags
  const type = legend.find((item) => item.term.toUpperCase() === kind)
  const typeId = `type-${product.id}`

  return (
    <>
      <ol className={styles.beats}>
        <li className={`${styles.beat} ${styles.today}`}>
          <span className={styles.node} aria-hidden="true">
            !
          </span>
          <p className={styles.text}>
            <span className={styles.srOnly}>Hoy: </span>
            {product.question}
          </p>
        </li>
        <li className={`${styles.beat} ${styles.action}`}>
          <span className={styles.node} aria-hidden="true">
            <ProductIcon id={product.id} size={28} />
          </span>
          <div>
            <p className={styles.kicker}>Lo resolvemos con Zenteno</p>
            <div className={styles.productRow}>
              <p className={`${styles.text} ${styles.product}`}>
                <span className={styles.srOnly}>Zenteno </span>
                {shortName(product.name)}
              </p>
              <button
                type="button"
                className={styles.type}
                aria-expanded={showType}
                aria-controls={typeId}
                onClick={() => setShowType((open) => !open)}
              >
                {type?.term ?? kind}
                {status.map((tag) => (
                  <span
                    key={tag}
                    className={`${styles.status} ${statusClass[tag] ?? ''}`}
                  >
                    {tag.charAt(0) + tag.slice(1).toLowerCase()}
                  </span>
                ))}
                <span className={styles.info} aria-hidden="true">
                  ⓘ
                </span>
              </button>
            </div>
            {type && (
              <p id={typeId} className={styles.typeText} hidden={!showType}>
                <strong>{type.term}</strong> · {type.text}
              </p>
            )}
          </div>
        </li>
        <li className={`${styles.beat} ${styles.result}`}>
          <span className={styles.node} aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="M5 12.5l4.5 4.5L19 7.5" />
            </svg>
          </span>
          <div className={styles.resultBox}>
            <p className={styles.kicker}>Resultado</p>
            <p className={styles.text}>{product.result}</p>
          </div>
        </li>
      </ol>

      <button type="button" className={styles.cta} onClick={onInterest}>
        {product.ctaShort ?? product.cta} <span aria-hidden="true">→</span>
      </button>
    </>
  )
}
