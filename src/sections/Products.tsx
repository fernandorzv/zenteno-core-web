import type { SiteContent } from '../data/types'
import styles from './Products.module.css'

interface ProductsProps {
  products: SiteContent['products']
}

export function Products({ products }: ProductsProps) {
  return (
    <section
      id="productos"
      className={styles.section}
      aria-labelledby="productos-title"
    >
      <div className="container">
        <h2 id="productos-title" className={styles.title}>
          {products.title}
        </h2>
        <div className={styles.grid}>
          {products.items.map((product) => (
            <article key={product.name} className={styles.card}>
              <p className={styles.step}>{product.step}</p>
              <h3 className={styles.name}>{product.name}</h3>
              <p>{product.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
