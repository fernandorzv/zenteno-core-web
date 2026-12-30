import { useRef, useState, type KeyboardEvent } from 'react'
import { useAssistant } from '../../assistant/assistantContext'
import { Button } from '../../components/Button'
import { ProductIcon } from '../../components/ProductIcon'
import { Reveal } from '../../components/Reveal'
import { RouteLine } from '../../components/RouteLine'
import { Section } from '../../components/Section'
import { SectionHeading } from '../../components/SectionHeading'
import {
  missions,
  pageIntros,
  productivity,
  productsCta,
  productsPage,
} from '../../data/site'
import type { ProductivityProduct, ProductTag } from '../../data/types'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import { PageIntro } from '../../layout/PageIntro'
import { CtaSection } from '../home/CtaSection'
import { ProductsCarousel } from './ProductsCarousel'
import { MissionSlide, ProductSlide } from './ProductsMobile'
import styles from './ProductsPage.module.css'

const tagClass: Record<ProductTag, string> = {
  PROYECTO: styles.tagAqua,
  MENSUAL: styles.tagAqua,
  APP: styles.tagApp,
  PRÓXIMAMENTE: styles.tagSoon,
  BETA: styles.tagBeta,
}

const stageOffsetClass = [
  styles.stageOffset1,
  styles.stageOffset2,
  styles.stageOffset3,
]

function ProductPanelContent({
  product,
  onInterest,
}: {
  product: ProductivityProduct
  onInterest: () => void
}) {
  return (
    <div key={product.id} className={styles.panelContent}>
      <div className={styles.panelVisual}>
        <ProductIcon id={product.id} size={112} />
      </div>
      <h3 className={styles.panelName}>{product.name}</h3>
      <p className={styles.panelLine}>{product.line}</p>
      <div className={styles.tags}>
        {product.tags.map((tag) => (
          <span key={tag} className={`${styles.tag} ${tagClass[tag]}`}>
            {tag}
          </span>
        ))}
      </div>
      <div className={styles.panelAction}>
        <Button onClick={onInterest}>{product.cta}</Button>
      </div>
    </div>
  )
}

export function ProductsPage() {
  const { open } = useAssistant()
  const isDesktop = useMediaQuery('(min-width: 900px)')
  const [selectedId, setSelectedId] = useState<ProductivityProduct['id']>(
    productivity[0].id,
  )

  const routeRef = useRef<HTMLDivElement>(null)
  const nodeRefs = useRef<Array<HTMLSpanElement | null>>([])
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([])

  const activeProduct =
    productivity.find((item) => item.id === selectedId) ?? productivity[0]

  const selectAndFocus = (index: number) => {
    const next = productivity[index]
    if (!next) {
      return
    }
    setSelectedId(next.id)
    tabRefs.current[index]?.focus()
  }

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    const lastIndex = productivity.length - 1
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      selectAndFocus(index === lastIndex ? 0 : index + 1)
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      selectAndFocus(index === 0 ? lastIndex : index - 1)
    } else if (event.key === 'Home') {
      event.preventDefault()
      selectAndFocus(0)
    } else if (event.key === 'End') {
      event.preventDefault()
      selectAndFocus(lastIndex)
    }
  }

  return (
    <>
      <PageIntro {...pageIntros.productos} layout="split">
        <nav aria-label="Secciones de productos" className={styles.anchors}>
          {productsPage.anchors.map((anchor) => (
            <a key={anchor.href} href={anchor.href} className={styles.anchor}>
              <span className={styles.anchorNum}>{anchor.num}</span>
              <span>{anchor.label}</span>
              <span aria-hidden="true">↓</span>
            </a>
          ))}
        </nav>
      </PageIntro>

      <Section
        tone="white"
        id="modernizacion"
        labelledBy="modernizacion-title"
        className={styles.anchorSection}
      >
        <Reveal className={styles.sectionHeader}>
          <div className={styles.headerHeading}>
            <SectionHeading
              id="modernizacion-title"
              label={productsPage.modernization.label}
            >
              {productsPage.modernization.title}
            </SectionHeading>
          </div>
          <p className={styles.headerText}>{productsPage.modernization.text}</p>
        </Reveal>

        {isDesktop ? (
          <div ref={routeRef} className={styles.route}>
            <RouteLine containerRef={routeRef} nodeRefs={nodeRefs} />
            <ol className={styles.stages}>
              {missions.map((mission, index) => (
                <li
                  key={mission.id}
                  className={[styles.stage, stageOffsetClass[index]]
                    .filter(Boolean)
                    .join(' ')}
                >
                  <Reveal delay={(index % 3) as 0 | 1 | 2}>
                    <span
                      ref={(el) => {
                        nodeRefs.current[index] = el
                      }}
                      className={[
                        styles.node,
                        index === 2 ? styles.nodeFinal : '',
                      ]
                        .filter(Boolean)
                        .join(' ')}
                      aria-hidden="true"
                    >
                      {mission.step}
                    </span>

                    <article className={styles.stageCardOuter}>
                      <div className={styles.stageCardInner}>
                        <div className={styles.missionVisual}>
                          <ProductIcon id={mission.id} size={80} night />
                        </div>
                        <p className={styles.missionStep}>
                          Misión {mission.step}
                        </p>
                        <h3 className={styles.missionName}>{mission.name}</h3>
                        <p className={styles.missionHook}>{mission.hook}</p>
                        <span className={styles.missionTag}>{mission.tag}</span>
                        <p className={styles.missionSummary}>
                          {mission.summary}
                        </p>
                      </div>
                    </article>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        ) : (
          <div className={styles.missionCarousel} data-assistant-clear>
            <ProductsCarousel
              label="Misiones de modernización"
              variant="route"
              chips={missions.map((mission) =>
                mission.name.replace('Zenteno ', ''),
              )}
              steps={missions.map((mission) => mission.step)}
              renderCard={(index) => <MissionSlide mission={missions[index]} />}
            />
          </div>
        )}

        <a href="#productividad" className={styles.nextLink}>
          Siguiente: Productividad <span aria-hidden="true">↓</span>
        </a>
      </Section>

      <Section
        tone="aqua"
        id="productividad"
        labelledBy="productividad-title"
        className={styles.anchorSection}
      >
        <Reveal className={styles.sectionHeader}>
          <div className={styles.headerHeading}>
            <SectionHeading
              id="productividad-title"
              label={productsPage.productivity.label}
            >
              {productsPage.productivity.title}
            </SectionHeading>
          </div>
          <p className={`${styles.headerText} ${styles.headerTextWide}`}>
            {productsPage.productivity.text}
          </p>
        </Reveal>

        {isDesktop ? (
          <div className={styles.selector}>
            <div
              role="tablist"
              aria-orientation="vertical"
              aria-label={productsPage.productivity.title}
              className={styles.tabList}
            >
              {productivity.map((product, index) => {
                const isSelected = product.id === activeProduct.id
                return (
                  <button
                    key={product.id}
                    ref={(el) => {
                      tabRefs.current[index] = el
                    }}
                    type="button"
                    role="tab"
                    id={`tab-${product.id}`}
                    aria-selected={isSelected}
                    aria-controls={`panel-${product.id}`}
                    tabIndex={isSelected ? 0 : -1}
                    onClick={() => setSelectedId(product.id)}
                    onKeyDown={(event) => handleTabKeyDown(event, index)}
                    className={[styles.tab, isSelected ? styles.tabActive : '']
                      .filter(Boolean)
                      .join(' ')}
                  >
                    <ProductIcon
                      id={product.id}
                      size={40}
                      className={styles.tabIcon}
                    />
                    <span className={styles.tabText}>
                      <span>{product.question}</span>
                      <span className={styles.tabProduct}>{product.name}</span>
                    </span>
                    {isSelected && (
                      <span className={styles.tabArrow} aria-hidden="true">
                        →
                      </span>
                    )}
                  </button>
                )
              })}
            </div>

            <div
              role="tabpanel"
              id={`panel-${activeProduct.id}`}
              aria-labelledby={`tab-${activeProduct.id}`}
              className={styles.panel}
            >
              <ProductPanelContent product={activeProduct} onInterest={open} />
            </div>
          </div>
        ) : (
          <div className={styles.productCarousel} data-assistant-clear>
            <ProductsCarousel
              label="Productos de productividad"
              variant="goals"
              chipsHeading="Quiero…"
              chips={productivity.map((product) => product.goal)}
              renderCard={(index) => (
                <ProductSlide
                  product={productivity[index]}
                  legend={productsPage.legend}
                  onInterest={open}
                />
              )}
            />
          </div>
        )}

        <ul className={styles.legend}>
          {productsPage.legend.map((item) => (
            <li key={item.term}>
              <strong className={styles.legendTerm}>{item.term}</strong> ·{' '}
              {item.text}
            </li>
          ))}
        </ul>
      </Section>

      <CtaSection content={productsCta} />
    </>
  )
}
