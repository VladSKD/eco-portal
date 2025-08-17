import Link from 'next/link'
import styles from './PlantCard.module.css'

export default function PlantCard({ name, href, emoji }) {
  return (
    <div className={styles.card}>
      <div className={styles.inner}>
        <div className={styles.front}>
          <span className={styles.emoji}>{emoji}</span>
          <h3 className={styles.title}>{name}</h3>
        </div>
        <div className={styles.back}>
          <h3>{name}</h3>
          <Link href={href}>
            <button className={styles.button}>View Details</button>
          </Link>
        </div>
      </div>
    </div>
  )
}
