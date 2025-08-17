import Image from 'next/image'; // ← це обов’язковий правильний імпорт
import styles from '/styles/PlantPage.module.css'; // ← відкоригуй шлях, якщо треба

export default function Biogas() {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>🌱 BioFab — The Factory of Life</h1>

      <div className={styles.contentWrapper}>
        <div className={styles.textSection}>
          <p className={styles.intro}>
           BioFab specializes in the processing of organic waste through anaerobic digestion (AD). Collected biowaste is pre-sorted, shredded, and fed into airtight digesters. Within the reactors, microbial activity breaks down organic material in the absence of oxygen, producing biogas (55–65% methane) and digestate. The biogas is purified to remove CO₂ and hydrogen sulfide, then used to generate electricity, heat, or as a renewable substitute for natural gas. The digestate undergoes stabilization and is converted into organic fertilizer for agriculture. This process reduces landfill volumes, cuts methane emissions from uncontrolled decomposition, and provides a circular solution for municipal organics.
          </p>

          <h2 className={styles.subTitle}>1. BioFab Overview</h2>
          <ul className={styles.list}>
            <li><strong>Feedstock:</strong> Organic waste (food leftovers, green waste, biomass).</li>
            <li><strong>Products:</strong> Biogas, electricity, heat, organic fertilizers.</li>
            <li><strong>Role:</strong> Alternative to AlgaVolt for non-marine regions.</li>
            <li><strong>CAPEX:</strong> Depends on capacity (organic waste per week → reactors).</li>
            <li><strong>OPEX:</strong> Maintenance of bioreactors, sorting of organic matter.</li>
            <li><strong>Eco-effect:</strong> Replacement of fossil gas, reduction of methane emissions.</li>
          </ul>
        </div>

        <div className={styles.imageSection}>
          <Image 
            src="/images/biofab.jpg" // ← шлях до зображення в /public/images/
            alt="BioFab Plant" 
            width={400} 
            height={300} 
            priority
          />
        </div>
      </div>
    </div>
  );
}
