import Image from 'next/image';
import styles from '/styles/PlantPage.module.css'; // переконайся, що шлях правильний

export default function PolyChemRecycle() {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>🧪 PolyChemRecycle — Plastic Recycling Plant</h1>

      <div className={styles.contentWrapper}>
        <div className={styles.textSection}>
          <p className={styles.intro}>
            PolyChemRecycle is designed for mechanical and chemical recycling of plastic waste. Incoming streams include PET bottles, polyethylene films, polypropylene containers, and other polymers. Waste is sorted by type and color using optical scanners and density separation. Clean fractions undergo washing, drying, and shredding before being melted and re-extruded into polymer granules. These granules are high-quality secondary raw materials suitable for packaging, textiles, and industrial applications. For non-recyclable or contaminated plastics, pyrolysis or gasification is applied, producing synthetic oil or syngas for the chemical industry. The facility significantly reduces dependence on virgin plastics and mitigates environmental plastic pollution.
          </p>

          <h2 className={styles.subTitle}>1. PolyChemRecycle Overview</h2>
          <ul className={styles.list}>
            <li><strong>Feedstock:</strong> Plastic waste (PE, PP, PET).</li>
            <li><strong>Products:</strong> Plastic granules, chemical feedstocks.</li>
            <li><strong>Role:</strong> Reduces plastic in landfills, enables new material markets.</li>
            <li><strong>CAPEX:</strong> Depends on technology (mechanical vs. chemical recycling).</li>
            <li><strong>OPEX:</strong> Energy-intensive (shredding, melting).</li>
            <li><strong>Eco-effect:</strong> Enables plastic circularity and pollution mitigation.</li>
          </ul>
        </div>

        <div className={styles.imageSection}>
          <Image 
            src="/images/poly.jpg" // 🔁 Переконайся, що зображення існує в public/images/
            alt="PolyChemRecycle Plant" 
            width={400} 
            height={300} 
            priority
          />
        </div>
      </div>
    </div>
  );
}
