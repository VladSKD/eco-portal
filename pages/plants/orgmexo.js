import Image from 'next/image';
import styles from '/styles/PlantPage.module.css'; 

export default function MBO() {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>🔄 OrgMexo — Mechanical-Biological Treatment</h1>

      <div className={styles.contentWrapper}>
        <div className={styles.textSection}>
          <p className={styles.intro}>
           The Mechanical-Biological Treatment (MBO) plant combines sorting with biological stabilization of mixed waste. Mechanical equipment (screens, shredders, magnets, air classifiers) separates recyclables and high-calorific fractions. The organic-rich fraction is biologically treated via aerobic composting or anaerobic digestion, reducing its biodegradability before landfilling. Outputs include recyclables, RDF, biogas, and stabilized organic material. This reduces landfill volume, controls methane emissions, and improves overall waste management efficiency.
          </p>

          <h2 className={styles.subTitle}>1. OrgMexo  Overview</h2>
          <ul className={styles.list}>
            <li><strong>Feedstock:</strong> Mixed municipal solid waste (MSW).</li>
            <li><strong>Products:</strong> Separated organic fraction (for BioFab), RDF (alternative fuel), recyclables (plastics, metals, glass).</li>
            <li><strong>Role:</strong> First stage of integrated waste processing.</li>
            <li><strong>CAPEX:</strong> High (sorting lines + bio-module).</li>
            <li><strong>OPEX:</strong> Medium (electricity, personnel).</li>
            <li><strong>Eco-effect:</strong> Reduces landfill waste by 60–70%.</li>
          </ul>
        </div>

        <div className={styles.imageSection}>
          <Image 
            src="/images/orgmexo.jpg" // поклади зображення сюди: public/images/mbo.jpg
            alt="MBO Plant" 
            width={400} 
            height={300} 
            priority
          />
        </div>
      </div>
    </div>
  );
}
