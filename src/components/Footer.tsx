import styles from './Footer.module.css'

interface FooterProps {
  name: string
  founder: string
}

export function Footer({ name, founder }: FooterProps) {
  const year = new Date().getFullYear()

  return (
    <footer className={styles.footer}>
      <p>
        © {year} {name} · Fundada por {founder}
      </p>
    </footer>
  )
}
