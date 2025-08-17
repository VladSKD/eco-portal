import Image from 'next/image';
import styles from '/styles/PlantPage.module.css'; // ← переконайся, що шлях правильний

export default function AlgaVolt() {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>🌊 AlgaVolt — Algal Bioenergy Production</h1>

      <div className={styles.contentWrapper}>
        <div className={styles.textSection}>
          <p className={styles.intro}>
            The AlgaVolt facility utilizes microalgae cultivation for renewable fuel production. Microalgae grow in photobioreactors or open ponds, capturing CO₂ and sunlight. Biomass is harvested and processed via hydrothermal liquefaction to bio-oil or anaerobic digestion to biogas. 
            <br /><br />
            Residues serve as fertilizers, feed additives, or soil enhancers. AlgaVolt contributes to carbon capture, sustainable fuel production, and resource-efficient bioenergy — all while using marine or non-arable land resources.
          </p>

          <h2 className={styles.subTitle}>1. AlgaVolt Overview</h2>
          <ul className={styles.list}>
            <li><strong>Feedstock:</strong> Microalgae, CO₂, sunlight, nutrients.</li>
            <li><strong>Products:</strong> Bio-oil, biogas, fertilizers, feed additives.</li>
            <li><strong>Role:</strong> Replacing fossil fuels from marine-based renewable resources.</li>
            <li><strong>CAPEX:</strong> High (photobioreactors, harvesting and processing systems).</li>
            <li><strong>OPEX:</strong> Medium (nutrient supply, energy for processing).</li>
            <li><strong>Eco-effect:</strong> CO₂ capture, renewable energy without competing for land.</li>
          </ul>
        </div>

        <div className={styles.imageSection}>
          <Image 
            src="/images/algavolt.jpg" // ← додай відповідне зображення в /public/images/
            alt="AlgaVolt Bioenergy Plant" 
            width={400} 
            height={300} 
            priority
          />
        </div>
      </div>
    </div>
  );
}
