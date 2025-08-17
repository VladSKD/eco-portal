import Link from 'next/link'
import styles from '../styles/Section.module.css'

export default function Section({ title, link, reverse }) {
  return (
    <div className={styles.section}>
      <div className={styles.greenLine}></div>
      <div className={`${styles.content} ${reverse ? styles.reverse : ''}`}>
        <div className={styles.text}>
          <Link href={link}><h2 className={styles.title}>{title}</h2></Link>
        </div>
      </div>
    </div>
  )
}


