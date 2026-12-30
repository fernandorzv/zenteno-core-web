import { useRef } from 'react'
import { Reveal } from '../../components/Reveal'
import { RouteLine } from '../../components/RouteLine'
import { Section } from '../../components/Section'
import { SectionHeading } from '../../components/SectionHeading'
import { steps, stepsIntro } from '../../data/site'
import styles from './StepsSection.module.css'

export function StepsSection() {
  const routeRef = useRef<HTMLDivElement>(null)
  const nodeRefs = useRef<Array<HTMLSpanElement | null>>([])

  return (
    <Section tone="white" labelledBy="steps-title">
      <Reveal className={styles.head}>
        <div>
          <SectionHeading id="steps-title" label={stepsIntro.label}>
            {stepsIntro.title}
          </SectionHeading>
        </div>
        <div className={styles.headSide}>
          <p className={styles.lead}>{stepsIntro.text}</p>
        </div>
      </Reveal>

      <div ref={routeRef} className={styles.route}>
        <RouteLine containerRef={routeRef} nodeRefs={nodeRefs} />
        <ol className={styles.steps}>
          {steps.map((step, index) => (
            <li key={step.title} className={styles.step}>
              <Reveal delay={(index % 3) as 0 | 1 | 2}>
                <span
                  ref={(el) => {
                    nodeRefs.current[index] = el
                  }}
                  className={[
                    styles.node,
                    index === steps.length - 1 ? styles.nodeFinal : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                  aria-hidden="true"
                >
                  <span className={styles.nodeNumber}>
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  {index === steps.length - 1 && (
                    <svg className={styles.nodeCheck} viewBox="0 0 24 24">
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                  )}
                </span>
                <div className={styles.cardOuter}>
                  <div className={styles.cardInner}>
                    <p className={styles.stepLabel}>Paso {index + 1}</p>
                    <h3 className={styles.title}>{step.title}</h3>
                    <p className={styles.description}>{step.description}</p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  )
}
