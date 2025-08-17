import Image from 'next/image';
import styles from '/styles/PlantPage.module.css'; // переконайся, що шлях правильний

export default function TextileLoop() {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>👕 TextileLoop Facility — Textile Recycling and Fiber Recovery</h1>

      <div className={styles.contentWrapper}>
        <div className={styles.textSection}>
          <p className={styles.intro}>
            The TextileLoop Facility processes post-consumer textiles and production scraps into reusable fibers and secondary raw materials. Textiles are sorted by composition (cotton, polyester, blends), shredded, and cleaned.
            <br /><br />
            Pure fibers are mechanically recycled into yarns or insulation, while blended fabrics undergo chemical treatment to extract cellulose or polymer monomers. This enables the production of high-quality secondary fibers while diverting textiles from landfills. The facility reduces the demand for virgin fibers and minimizes environmental impacts from textile production.
          </p>

          <h2 className={styles.subTitle}>1. TextileLoop Overview</h2>
          <ul className={styles.list}>
            <li><strong>Feedstock:</strong> Used clothes, textile waste.</li>
            <li><strong>Products:</strong> Recycled fibers, secondary polymers, insulation materials.</li>
            <li><strong>Role:</strong> Reduces textile landfilling and demand for virgin fibers.</li>
            <li><strong>CAPEX:</strong> Medium (sorting lines, shredders, chemical modules).</li>
            <li><strong>OPEX:</strong> Medium (energy, reagents, personnel).</li>
            <li><strong>Eco-effect:</strong> Waste reduction and resource savings (water, energy, land).</li>
          </ul>
        </div>

        <div className={styles.imageSection}>
          <Image 
            src="/images/textile.jpg" // Додай фото до /public/images/
            alt="Textile Recycling Plant"
            width={400}
            height={300}
            priority
          />
        </div>
      </div>
    </div>
  );
}
