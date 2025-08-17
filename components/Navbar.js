import Link from 'next/link'
import Image from 'next/image'
import styles from '../styles/Home.module.css'

export default function Navbar() {
  return (
    <nav className={styles.navbar}>
      <Link href="/" className={styles.logoLink}>
        <div className={styles.logoContainer}>
          <Image
            src="/logo.png"
            alt="Eco Portal Logo"
            width={32}
            height={32}
            priority
          />
          <span className={styles.logoText}>Eco Portal</span>
        </div>
      </Link>
      <div className={styles.navLinks}>
        <Link href="/plants" className={styles.navLink}>Plants</Link>
        <Link href="/calculator" className={styles.navLink}>Calculator</Link>
        <Link href="/education" className={styles.navLink}>Education</Link>
        <Link href="/renewable" className={styles.navLink}>Renewable</Link>
        <Link href="/game" className={styles.navLink}>Game</Link>
        <Link href="/contact" className={styles.navLink}>Contacts</Link>
      </div>
    </nav>
  )
}



