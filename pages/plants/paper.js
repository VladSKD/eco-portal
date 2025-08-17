import Image from 'next/image';
import styles from '/styles/PlantPage.module.css'; // переконайся, що шлях правильний

export default function PaperCycle() {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>📄 PaperCycle Mill — Waste Paper Recycling Plant</h1>

      <div className={styles.contentWrapper}>
        <div className={styles.textSection}>
          <p className={styles.intro}>
            PaperCycle Mill processes wastepaper and cardboard into new paper products. Recovered paper is first pulped with water, breaking it down into fibers. Contaminants such as ink, adhesives, and plastics are removed through deinking, screening, and flotation. The cleaned pulp is blended with virgin fibers (if needed), pressed, and dried on continuous machines to form new rolls of paper or cardboard.
            <br /><br />
            By reusing fibers up to 6–7 cycles, PaperCycle reduces logging pressure and contributes to a closed-loop material economy. End products include packaging, office paper, and tissue materials, making the plant critical for the sustainable paper supply chain.
          </p>

          <h2 className={styles.subTitle}>1. PaperCycle Overview</h2>
          <ul className={styles.list}>
            <li><strong>Feedstock:</strong> Wastepaper (recovered paper and cardboard).</li>
            <li><strong>Products:</strong> New paper, cardboard, pulp.</li>
            <li><strong>Role:</strong> Closes the paper cycle within the region.</li>
            <li><strong>CAPEX:</strong> Medium (hydropulpers, drying units).</li>
            <li><strong>OPEX:</strong> Water and energy-intensive.</li>
            <li><strong>Eco-effect:</strong> Reduces wood consumption and CO₂ emissions.</li>
          </ul>
        </div>

        <div className={styles.imageSection}>
          <Image 
            src="/images/paper.jpg" // 🔁 Переконайся, що зображення є у public/images/
            alt="PaperCycle Mill" 
            width={400} 
            height={300} 
            priority
          />
        </div>
      </div>
    </div>
  );
}
