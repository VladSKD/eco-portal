import Image from 'next/image';
import styles from '/styles/PlantPage.module.css'; // ← переконайся, що шлях правильний

export default function RubberRevive() {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>♻️ RubberRevive Centre — Tire and Rubber Recycling Plant</h1>

      <div className={styles.contentWrapper}>
        <div className={styles.textSection}>
          <p className={styles.intro}>
            RubberRevive Centre specializes in the recycling of end-of-life tires (ELT) and industrial rubber waste. Tires are mechanically shredded and granulated into rubber crumbs of various sizes. Steel wires and textile fibers are separated during processing.
            <br /><br />
            The recovered rubber granules are used in asphalt modification, sports surfaces, playgrounds, and molded rubber products. Advanced lines also use devulcanization or pyrolysis to break down rubber polymers into oils, carbon black, and gas for industrial reuse. This plant addresses one of the most problematic waste streams while supporting circular use of elastomers.
          </p>

          <h2 className={styles.subTitle}>1. RubberRevive Overview</h2>
          <ul className={styles.list}>
            <li><strong>Feedstock:</strong> End-of-life tires, rubber products.</li>
            <li><strong>Products:</strong> Rubber crumbs, sports flooring, road materials.</li>
            <li><strong>Role:</strong> Recycling of complex waste streams.</li>
            <li><strong>CAPEX:</strong> Medium (shredders, granulators).</li>
            <li><strong>OPEX:</strong> Moderate (energy and maintenance).</li>
            <li><strong>Eco-effect:</strong> Elimination of illegal tire dumps.</li>
          </ul>
        </div>

        <div className={styles.imageSection}>
          <Image 
            src="/images/rubber.jpg" // Додай це зображення до public/images/
            alt="RubberRevive Plant"
            width={400}
            height={300}
            priority
          />
        </div>
      </div>
    </div>
  );
}
