import Image from 'next/image';
import styles from '/styles/PlantPage.module.css'; // переконайся, що шлях правильний

export default function Hydropower() {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>💧 Hydropower Plant — Generating Clean Energy from Water Flow</h1>

      <div className={styles.contentWrapper}>

        <div className={styles.imageSection}>
          <Image 
            src="/images/hydropower.jpg" // додай відповідне зображення у /public/images/
            alt="Hydropower Plant" 
            width={400} 
            height={300} 
            priority
          />
        </div>

        <div className={styles.textSection}>
          <p className={styles.intro}>
            The Hydropower Plant harnesses the energy of flowing or falling water to produce electricity through turbines and generators. It is one of the oldest and most reliable renewable energy sources, providing consistent and flexible power supply.
            <br /><br />
            Hydropower helps reduce reliance on fossil fuels, decreases greenhouse gas emissions, and supports grid stability with its ability to quickly respond to electricity demand changes.
          </p>

          <h2 className={styles.subTitle}>1. Hydropower Plant Overview</h2>
          <ul className={styles.list}>
            <li><strong>Energy Source:</strong> Flowing or falling water (rivers, dams, tides).</li>
            <li><strong>Technology:</strong> Turbines (Francis, Kaplan, Pelton), generators, dams or run-of-river systems.</li>
            <li><strong>Output:</strong> Reliable, clean electricity with high capacity factor.</li>
            <li><strong>CAPEX:</strong> High (infrastructure, dam construction, turbines).</li>
            <li><strong>OPEX:</strong> Low to moderate (maintenance and operational costs).</li>
            <li><strong>Eco-effect:</strong> Zero emissions, renewable, supports water management and flood control.</li>
          </ul>

          <h2 className={styles.subTitle}>2. Key Benefits</h2>
          <ul className={styles.list}>
            <li>Provides large-scale, reliable, and flexible power generation.</li>
            <li>Supports grid stability and energy storage through pumped-storage hydropower.</li>
            <li>Reduces greenhouse gas emissions and dependence on fossil fuels.</li>
            <li>Supports irrigation, flood control, and water supply management.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
