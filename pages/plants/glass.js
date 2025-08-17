import Image from 'next/image';
import styles from '/styles/PlantPage.module.css'; // ← переконайся, що шлях правильний

export default function GlassRenew() {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>🟢 GlassRenew Factory — Glass Recycling Plant</h1>

      <div className={styles.contentWrapper}>
        <div className={styles.textSection}>
          <p className={styles.intro}>
            GlassRenew Factory is dedicated to recycling container glass and flat glass. Collected cullet is cleaned from ceramics, metals, and plastics, then crushed and melted in high-temperature furnaces (up to 1,500°C). The molten glass is reshaped into bottles, jars, and other glass products with no loss in material quality.
            <br /><br />
            Since cullet melts at lower temperatures than virgin raw materials (sand, soda ash, limestone), the process saves up to 30% of energy and significantly reduces CO₂ emissions. This infinite recyclability of glass makes the plant a backbone of sustainable packaging industries.
          </p>

          <h2 className={styles.subTitle}>1. GlassRenew Overview</h2>
          <ul className={styles.list}>
            <li><strong>Feedstock:</strong> Glass cullet (waste glass).</li>
            <li><strong>Products:</strong> New glass, construction materials.</li>
            <li><strong>Role:</strong> Reduces demand for virgin quartz sand.</li>
            <li><strong>CAPEX:</strong> Relatively low (mainly furnaces and cleaning lines).</li>
            <li><strong>OPEX:</strong> Electricity for melting furnaces.</li>
            <li><strong>Eco-effect:</strong> 100% recycling cycle with no loss in quality.</li>
          </ul>
        </div>

        <div className={styles.imageSection}>
          <Image 
            src="/images/glass.jpg" // 📸 Поклади зображення у public/images/
            alt="GlassRenew Factory" 
            width={400} 
            height={300} 
            priority
          />
        </div>
      </div>
    </div>
  );
}
