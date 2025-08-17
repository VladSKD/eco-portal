import Image from 'next/image';
import styles from '/styles/PlantPage.module.css'; // переконайся, що шлях правильний

export default function SolarPower() {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>☀️ Solar Power Plant — Capturing the Sun's Energy for a Sustainable Future</h1>

      <div className={styles.contentWrapper}>

        <div className={styles.imageSection}>
          <Image 
            src="/images/solar-power.jpg" // додай відповідне зображення у /public/images/
            alt="Solar Power Plant" 
            width={400} 
            height={300} 
            priority
          />
        </div>

        <div className={styles.textSection}>
          <p className={styles.intro}>
            The Solar Power Plant converts sunlight directly into electricity using photovoltaic (PV) panels or concentrated solar power (CSP) technologies. Solar energy is abundant, clean, and increasingly cost-effective, making it a cornerstone of renewable energy strategies worldwide.
            <br /><br />
            Harnessing solar power helps reduce reliance on fossil fuels, lowers greenhouse gas emissions, and promotes energy independence for communities globally.
          </p>

          <h2 className={styles.subTitle}>1. Solar Power Plant Overview</h2>
          <ul className={styles.list}>
            <li><strong>Energy Source:</strong> Sunlight (solar radiation).</li>
            <li><strong>Technology:</strong> Photovoltaic panels, concentrated solar power systems.</li>
            <li><strong>Output:</strong> Clean, renewable electricity for residential, commercial, and industrial use.</li>
            <li><strong>CAPEX:</strong> Medium to high (solar panels, inverters, installation).</li>
            <li><strong>OPEX:</strong> Low (minimal maintenance required).</li>
            <li><strong>Eco-effect:</strong> Zero emissions, reduces carbon footprint, supports sustainable development.</li>
          </ul>

          <h2 className={styles.subTitle}>2. Key Benefits</h2>
          <ul className={styles.list}>
            <li>Renewable and virtually limitless energy source.</li>
            <li>Reduces electricity bills and dependence on grid power.</li>
            <li>Scalable technology — from small rooftop systems to large solar farms.</li>
            <li>Supports job creation in manufacturing, installation, and maintenance sectors.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
