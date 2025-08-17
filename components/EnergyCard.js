import Link from 'next/link'
import styles from './EnergyCard.module.css'

export default function EnergyCard({ name, href, icon }) {
  return (
    <Link href={href} className={styles.card}>
      <div className={styles.icon}>{icon}</div>
      <h3 className={styles.title}>{name}</h3>
      <span className={styles.cta}>Learn more →</span>
    </Link>
  )
}
