import Image from 'next/image';
import styles from '/styles/PlantPage.module.css'; // переконайся, що шлях правильний

export default function MetalReclaim() {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>🪙 MetalReclaim Centre — Metal Recovery and Recycling</h1>

      <div className={styles.contentWrapper}>
        <div className={styles.textSection}>
          <p className={styles.intro}>
            The MetalReclaim Centre focuses on the extraction and recycling of ferrous and non-ferrous metals from municipal solid waste (MSW) and industrial residues. Advanced separation technologies such as magnetic separators, eddy current separators, and sensor-based sorting are applied to isolate steel, aluminum, copper, and other valuable metals. 
            <br /><br />
            Recovered metals are cleaned, compacted, and sent to smelters or directly reused in manufacturing. This process significantly reduces the need for virgin mining, lowers energy consumption compared to primary metal production, and provides high-value secondary raw materials.
          </p>

          <h2 className={styles.subTitle}>1. MetalReclaim Overview</h2>
          <ul className={styles.list}>
            <li><strong>Feedstock:</strong> Waste streams rich in metals (post-MRF MSW, WEEE, industrial residues).</li>
            <li><strong>Products:</strong> Ferrous and non-ferrous metals (steel, aluminum, copper).</li>
            <li><strong>Role:</strong> Metal recovery for reuse, reduction of ore mining and import dependence.</li>
            <li><strong>CAPEX:</strong> Medium (separators, sensor lines, compactors).</li>
            <li><strong>OPEX:</strong> Low.</li>
            <li><strong>Eco-effect:</strong> Reduced mining, up to 90% energy savings (aluminum), landfill volume reduction.</li>
          </ul>
        </div>

        <div className={styles.imageSection}>
          <Image 
            src="/images/metal.jpg" // ← додай відповідне зображення в /public/images/
            alt="MetalReclaim Recycling Plant" 
            width={400} 
            height={300} 
            priority
          />
        </div>
      </div>
    </div>
  );
}
