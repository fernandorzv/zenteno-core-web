import { Link } from 'react-router'
import { Button } from '../../components/Button'
import { Reveal } from '../../components/Reveal'
import { Section } from '../../components/Section'
import { SectionHeading } from '../../components/SectionHeading'
import { paths } from '../../data/site'
import type { PathCardKind } from '../../data/types'
import styles from './PathSection.module.css'

function PathVisual({ kind }: { kind: PathCardKind }) {
  if (kind === 'modernization') {
    return (
      <svg
        aria-hidden="true"
        className={styles.visualSvg}
        viewBox="0 0 280 110"
      >
        <line
          x1="20"
          y1="86"
          x2="260"
          y2="86"
          stroke="rgb(255 255 255 / 10%)"
          strokeWidth="1"
        />
        <line
          x1="20"
          y1="56"
          x2="260"
          y2="56"
          stroke="rgb(255 255 255 / 10%)"
          strokeWidth="1"
        />
        <line
          x1="20"
          y1="24"
          x2="260"
          y2="24"
          stroke="rgb(255 255 255 / 10%)"
          strokeWidth="1"
        />
        <path
          d="M36 86 L136 56 L236 24"
          fill="none"
          stroke="var(--color-white)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={styles.drawLine}
        />
        <circle
          cx="36"
          cy="86"
          r="7"
          fill="var(--color-petrol)"
          stroke="var(--color-white)"
          strokeWidth="2.5"
        />
        <circle
          cx="136"
          cy="56"
          r="8"
          fill="var(--color-petrol)"
          stroke="var(--color-white)"
          strokeWidth="2.5"
        />
        <circle
          cx="236"
          cy="24"
          r="18"
          fill="var(--color-accent)"
          fillOpacity="0.22"
        />
        <circle cx="236" cy="24" r="10" fill="var(--color-accent)" />
      </svg>
    )
  }

  return (
    <svg aria-hidden="true" className={styles.visualSvg} viewBox="0 0 280 110">
      <circle
        cx="140"
        cy="55"
        r="46"
        fill="none"
        stroke="rgb(255 255 255 / 14%)"
        strokeWidth="1"
      />
      <g className={styles.orbitGroup}>
        <circle cx="140" cy="9" r="3.5" fill="var(--color-accent)" />
        <circle cx="186" cy="55" r="3" fill="var(--color-white)" />
        <circle cx="140" cy="101" r="3.5" fill="var(--color-accent)" />
        <circle cx="94" cy="55" r="3" fill="var(--color-white)" />
      </g>
      <circle
        cx="140"
        cy="55"
        r="32"
        fill="none"
        stroke="rgb(255 255 255 / 16%)"
        strokeWidth="5"
      />
      <circle
        cx="140"
        cy="55"
        r="32"
        fill="none"
        stroke="var(--color-accent)"
        strokeWidth="5"
        strokeLinecap="round"
        strokeDasharray="150.8 201.06"
        transform="rotate(-90 140 55)"
      />
      <path
        d="M128 55l8 8 16-18"
        fill="none"
        stroke="var(--color-white)"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function PathSection() {
  return (
    <Section tone="dark" id="caminos" labelledBy="path-title">
      <div className={styles.layout}>
        <Reveal className={styles.intro}>
          <SectionHeading id="path-title" label={paths.label} onDark>
            {paths.title}
          </SectionHeading>
          <p className={styles.lead}>{paths.text}</p>
          <div className={styles.action}>
            <Button to={paths.allProductsTo} variant="light">
              {paths.allProductsCta}
            </Button>
          </div>
        </Reveal>

        <div className={styles.grid}>
          {paths.cards.map((card, index) => (
            <Reveal key={card.key} delay={index as 0 | 1}>
              <Link to={card.to} className={styles.cardOuter}>
                <div className={styles.cardInner}>
                  <div className={styles.visual}>
                    <PathVisual kind={card.kind} />
                  </div>
                  <p className={styles.cardKey}>{card.key}</p>
                  <h3 className={styles.cardTitle}>
                    <span className={styles.wide}>{card.title}</span>
                    <span className={styles.phone}>{card.phoneTitle}</span>
                  </h3>
                  <p className={styles.cardLine}>
                    <span className={styles.wide}>{card.line}</span>
                    <span className={styles.phone}>{card.phoneLine}</span>
                  </p>
                  <ul className={styles.products}>
                    {card.products.map((product) => (
                      <li key={product} className={styles.productChip}>
                        {product}
                      </li>
                    ))}
                  </ul>
                  <span className={styles.cardCta}>
                    {card.cta} <span aria-hidden="true">→</span>
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  )
}
