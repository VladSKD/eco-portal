import Link from 'next/link'
import styles from '../styles/Home.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerContent}>
        <h2>Contact Us</h2>
        <p>Email: info@ecoportal.com</p>
        <p>Phone: +380 50 59 73 562</p>
        <p>Address: 3 Calle de Ayala, Madrid, Spain</p>
        <div className={styles.footerLinks}>
          <Link href="/plants">Plants</Link>
          <Link href="/calculator">Calculator</Link>
          <Link href="/education">Learn</Link>
          <Link href="/renewable">Renewable</Link>
          <Link href="/game">Game</Link>
          <Link href="/contact">Contacts</Link>
        </div>
        <p>© 2025 Eco Portal. All rights reserved. SKD.</p>
      </div>
    </footer>
  )
}
