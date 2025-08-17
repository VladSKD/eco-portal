import Image from 'next/image';
import styles from '/styles/PlantPage.module.css'; // переконайся, що шлях правильний

export default function WindEnergy() {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>🌬️ Wind Energy Plant — Harnessing the Power of the Wind</h1>

      <div className={styles.contentWrapper}>

        <div className={styles.imageSection}>
          <Image 
            src="/images/wind-energy.jpg" // додай відповідне зображення у /public/images/
            alt="Wind Energy Turbines" 
            width={400} 
            height={300} 
            priority
          />
        </div>

        <div className={styles.textSection}>
          <p className={styles.intro}>
            The Wind Energy Plant converts kinetic energy from wind into electricity using wind turbines. This clean and renewable energy source plays a vital role in reducing carbon emissions and supporting sustainable energy grids worldwide.
            <br /><br />
            Wind power is scalable and can be deployed onshore and offshore, providing flexible solutions for different geographic and climatic conditions.
          </p>

          <h2 className={styles.subTitle}>1. Wind Energy Plant Overview</h2>
          <ul className={styles.list}>
            <li><strong>Energy Source:</strong> Kinetic energy of wind.</li>
            <li><strong>Technology:</strong> Horizontal and vertical axis wind turbines.</li>
            <li><strong>Output:</strong> Clean electricity generation with no direct emissions.</li>
            <li><strong>CAPEX:</strong> Medium to high (turbines, towers, installation).</li>
            <li><strong>OPEX:</strong> Moderate (regular maintenance required).</li>
            <li><strong>Eco-effect:</strong> Zero greenhouse gas emissions, reduces fossil fuel use, supports energy independence.</li>
          </ul>

          <h2 className={styles.subTitle}>2. Key Benefits</h2>
          <ul className={styles.list}>
            <li>Renewable, abundant, and cost-competitive energy source.</li>
            <li>Rapid installation and scalability — from small community projects to large wind farms.</li>
            <li>Supports rural economic development and job creation.</li>
            <li>Minimal water usage compared to conventional power plants.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
