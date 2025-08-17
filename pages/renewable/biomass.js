import Image from 'next/image';
import styles from '/styles/PlantPage.module.css'; // переконайся, що шлях правильний

export default function BiomassEnergy() {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>🌿 Biomass Energy Plant — Renewable Power from Organic Materials</h1>

      <div className={styles.contentWrapper}>

        <div className={styles.imageSection}>
          <Image 
            src="/images/biomass-energy.jpg" // додай відповідне зображення у /public/images/
            alt="Biomass Energy Plant" 
            width={400} 
            height={300} 
            priority
          />
        </div>

        <div className={styles.textSection}>
          <p className={styles.intro}>
            The Biomass Energy Plant converts organic materials such as agricultural residues, wood chips, and organic waste into electricity, heat, or biofuels. This renewable energy source helps reduce landfill waste and provides a sustainable alternative to fossil fuels.
            <br /><br />
            By utilizing biomass, communities can lower carbon emissions and promote circular economy principles.
          </p>

          <h2 className={styles.subTitle}>1. Biomass Energy Plant Overview</h2>
          <ul className={styles.list}>
            <li><strong>Energy Source:</strong> Organic materials (agricultural waste, wood, organic residues).</li>
            <li><strong>Technology:</strong> Combustion, gasification, anaerobic digestion, pyrolysis.</li>
            <li><strong>Output:</strong> Electricity, heat, and biofuels.</li>
            <li><strong>CAPEX:</strong> Medium (processing equipment, reactors, turbines).</li>
            <li><strong>OPEX:</strong> Moderate (feedstock supply, maintenance).</li>
            <li><strong>Eco-effect:</strong> Reduces landfill waste, lowers greenhouse gas emissions, supports sustainable resource use.</li>
          </ul>

          <h2 className={styles.subTitle}>2. Key Benefits</h2>
          <ul className={styles.list}>
            <li>Utilizes waste materials, reducing environmental pollution.</li>
            <li>Provides stable and dispatchable energy supply.</li>
            <li>Supports rural economies and creates jobs.</li>
            <li>Contributes to carbon neutrality when managed sustainably.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
