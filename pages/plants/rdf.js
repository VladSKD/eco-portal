import Image from 'next/image';
import styles from '/styles/PlantPage.module.css'; // онови шлях, якщо інший

export default function RDF() {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>🔥 RDF Plant — Energy from Waste</h1>

      <div className={styles.contentWrapper}>
        <div className={styles.textSection}>
          <p className={styles.intro}>
            The RDF Plant converts non-recyclable municipal solid waste into refuse-derived fuel (RDF). Waste is pre-treated to remove recyclables and inert materials. The combustible fraction (plastics, textiles, paper residues) is shredded, dried, and homogenized into a fuel with stable calorific value. RDF serves as a substitute for coal in cement kilns, power plants, and industrial boilers. This reduces fossil fuel consumption and lowers CO₂ emissions. The plant is equipped with emission control systems to ensure compliance with environmental standards. It plays a key role in diverting waste from landfills and providing industries with alternative energy sources.
          </p>

          <h2 className={styles.subTitle}>1. RDF Overview</h2>
          <ul className={styles.list}>
            <li><strong>Feedstock:</strong> Residual MSW after sorting or mechanical-biological treatment (MBT).</li>
            <li><strong>Products:</strong> Refuse-Derived Fuel (RDF) used in cement plants and CHP facilities.</li>
            <li><strong>Role:</strong> Replacement for coal and heavy oil in industry.</li>
            <li><strong>CAPEX:</strong> Moderate (shredders, drying, compacting units).</li>
            <li><strong>OPEX:</strong> Relatively low.</li>
            <li><strong>Eco-effect:</strong> Energy recovery from leftovers without landfilling.</li>
          </ul>
        </div>

        <div className={styles.imageSection}>
          <Image 
            src="/images/rdf.jpg" // поклади фото в public/images/
            alt="RDF Plant" 
            width={400} 
            height={300} 
            priority
          />
        </div>
      </div>
    </div>
  );
}
