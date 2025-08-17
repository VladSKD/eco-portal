import Image from 'next/image';
import styles from '/styles/PlantPage.module.css'; // переконайся, що шлях правильний

export default function TidalPower() {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>🌊 Tidal Power Plant — Harnessing the Energy of Ocean Tides</h1>

      <div className={styles.contentWrapper}>

        <div className={styles.imageSection}>
          <Image 
            src="/images/tidal-power.jpg" // додай відповідне зображення у /public/images/
            alt="Tidal Power Plant" 
            width={400} 
            height={300} 
            priority
          />
        </div>

        <div className={styles.textSection}>
          <p className={styles.intro}>
            The Tidal Power Plant captures energy from the rise and fall of ocean tides using tidal barrages, underwater turbines, or tidal lagoons. This renewable energy source provides predictable and sustainable electricity generation with minimal environmental impact.
            <br /><br />
            Tidal energy helps reduce dependence on fossil fuels and supports the transition to a low-carbon energy system.
          </p>

          <h2 className={styles.subTitle}>1. Tidal Power Plant Overview</h2>
          <ul className={styles.list}>
            <li><strong>Energy Source:</strong> Gravitational pull of the moon and sun causing ocean tides.</li>
            <li><strong>Technology:</strong> Tidal barrages, underwater turbines, tidal lagoons.</li>
            <li><strong>Output:</strong> Reliable and predictable clean electricity.</li>
            <li><strong>CAPEX:</strong> High (infrastructure and marine construction).</li>
            <li><strong>OPEX:</strong> Moderate (maintenance of marine equipment).</li>
            <li><strong>Eco-effect:</strong> Zero emissions, renewable, minimal impact on marine ecosystems when designed properly.</li>
          </ul>

          <h2 className={styles.subTitle}>2. Key Benefits</h2>
          <ul className={styles.list}>
            <li>Predictable and consistent energy source based on tidal cycles.</li>
            <li>Long lifespan of tidal energy infrastructure.</li>
            <li>Supports coastal energy independence and resilience.</li>
            <li>Minimal greenhouse gas emissions and pollution.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
