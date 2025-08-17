import Image from 'next/image';
import styles from '/styles/PlantPage.module.css'; // Скоригуй шлях, якщо твій інший

export default function Sorting() {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>♻️ Smart Sort Hub — Precision in Waste</h1>

      <div className={styles.contentWrapper}>
        <div className={styles.textSection}>
          <p className={styles.intro}>
            Smart Sort Hub is a centralized sorting and pre-treatment facility for mixed municipal waste. The process combines mechanical sorting and biological stabilization. Mechanical lines separate recyclables (plastics, metals, glass, paper) using shredders, screens, air classifiers, and optical sorters. The organic fraction is biologically treated through composting or anaerobic digestion, producing compost or biogas. The residual fraction is stabilized before landfilling or directed to the RDF plant. Smart Sort Hub maximizes material recovery, reduces landfill dependency, and provides a flexible waste management backbone for urban regions.
          </p>

          <h2 className={styles.subTitle}>1. Smart Sort Hub Overview</h2>
          <ul className={styles.list}>
            <li><strong>Feedstock:</strong> Mixed MSW / pre-sorted waste.</li>
            <li><strong>Products:</strong> Separated recyclables (plastics, paper, metal, glass).</li>
            <li><strong>Role:</strong> Prepares waste streams for specialized plants (PolyChemRecycle, PaperCycle, GlassRenew, MetalReclaim).</li>
            <li><strong>CAPEX:</strong> Lower than MBO.</li>
            <li><strong>OPEX:</strong> Low (labor + energy).</li>
            <li><strong>Eco-effect:</strong> Increases recycling and sale of secondary raw materials.</li>
          </ul>
        </div>

        <div className={styles.imageSection}>
          <Image 
            src="/images/sort.jpg" // ⚠️ Додай файл до public/images/
            alt="Smart Sort Hub Plant" 
            width={400} 
            height={300} 
            priority
          />
        </div>
      </div>
    </div>
  );
}
