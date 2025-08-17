import Image from 'next/image';
import styles from '/styles/PlantPage.module.css'; // переконайся, що шлях правильний

export default function GeothermalEnergy() {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>🌋 Geothermal Energy Plant — Tapping Earth's Natural Heat</h1>

      <div className={styles.contentWrapper}>

        <div className={styles.imageSection}>
          <Image 
            src="/images/geothermal-energy.jpg" // додай відповідне зображення у /public/images/
            alt="Geothermal Energy Plant" 
            width={400} 
            height={300} 
            priority
          />
        </div>

        <div className={styles.textSection}>
          <p className={styles.intro}>
            The Geothermal Energy Plant harnesses heat from beneath the Earth's surface to generate electricity and provide heating. Using geothermal reservoirs and advanced drilling techniques, this renewable energy source offers a reliable and sustainable alternative to fossil fuels.
            <br /><br />
            Geothermal energy systems have low emissions, provide continuous power, and contribute significantly to reducing carbon footprints.
          </p>

          <h2 className={styles.subTitle}>1. Geothermal Energy Plant Overview</h2>
          <ul className={styles.list}>
            <li><strong>Energy Source:</strong> Thermal energy from Earth's internal heat.</li>
            <li><strong>Technology:</strong> Geothermal reservoirs, steam turbines, binary cycle power plants.</li>
            <li><strong>Output:</strong> Clean, baseload electricity and direct heating applications.</li>
            <li><strong>CAPEX:</strong> Medium to high (exploration, drilling, plant construction).</li>
            <li><strong>OPEX:</strong> Low to moderate (maintenance and well management).</li>
            <li><strong>Eco-effect:</strong> Low emissions, sustainable energy, reduces fossil fuel use.</li>
          </ul>

          <h2 className={styles.subTitle}>2. Key Benefits</h2>
          <ul className={styles.list}>
            <li>Provides reliable, 24/7 baseload power with minimal environmental impact.</li>
            <li>Reduces greenhouse gas emissions and dependence on fossil fuels.</li>
            <li>Supports direct heating applications, including district heating and agriculture.</li>
            <li>Has a small land footprint compared to other renewables.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
