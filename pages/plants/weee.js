import Image from 'next/image';
import styles from '/styles/PlantPage.module.css'; // перевір правильність шляху

export default function EWaste() {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>♻️ E-Waste Recovery Plant — Electronic Waste Processing</h1>

      <div className={styles.contentWrapper}>
        <div className={styles.textSection}>
          <p className={styles.intro}>
            The E-Waste Recovery Plant is designed for the treatment of end-of-life electronics such as computers, phones, and household appliances. Equipment is dismantled and shredded, followed by automated separation of plastics, ferrous and non-ferrous metals, and precious elements.
            <br /><br />
            Hydrometallurgical and pyrometallurgical processes recover gold, copper, rare earths, and other critical resources. Hazardous fractions are stabilized or safely disposed of. The plant ensures resource recovery and prevents environmental contamination from electronic waste.
          </p>

          <h2 className={styles.subTitle}>1. E-Waste Recovery Overview</h2>
          <ul className={styles.list}>
            <li><strong>Feedstock:</strong> Obsolete electronics, household appliances.</li>
            <li><strong>Products:</strong> Metals (Au, Cu, REEs), plastics, safe residues.</li>
            <li><strong>Role:</strong> Recovery of critical materials, reduction in raw mining.</li>
            <li><strong>CAPEX:</strong> High (sorting systems, chemical treatment lines).</li>
            <li><strong>OPEX:</strong> High (reagents, safe disposal of residues).</li>
            <li><strong>Eco-effect:</strong> Pollution reduction and resource conservation.</li>
          </ul>
        </div>

        <div className={styles.imageSection}>
          <Image 
            src="/images/ewaste.jpg" // Додай це зображення до /public/images/
            alt="E-Waste Recycling Plant"
            width={400}
            height={300}
            priority
          />
        </div>
      </div>
    </div>
  );
}
