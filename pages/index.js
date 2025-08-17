import Link from 'next/link'

import Footer from '../components/Footer'
import Section from '../components/Section'
import styles from '../styles/Home.module.css'


export default function Home() {
  return (
    <div className={styles.container}>
      

      {/* Hero Section */}
      <header className={styles.hero}>
        

        <div className={styles.heroButtons}>
          <Link href="/plants"><button className={styles.pulse}>Explore Plants</button></Link>
          <Link href="/calculator"><button className={styles.pulse}>Calculator</button></Link>
          <Link href="/education"><button className={styles.pulse}>Learn</button></Link>
          <Link href="/renewable"><button className={styles.pulse}>Renewable Energy</button></Link>
          <Link href="/game"><button className={styles.pulse}>Eco Game</button></Link>
        </div>

        
      </header>

      {/* Sections */}
      <Section 
        title="Plants"
        link="/plants"
      />
      <Section 
        title="Calculator"
        link="/calculator"
        reverse
      />
      <Section 
        title="Education"
        link="/education"
      />
      <Section 
        title="Renewable Energy"
        link="/renewable"
        reverse
      />
      <Section 
        title="Game"
        link="/game"
      />

    </div>
  )
}
