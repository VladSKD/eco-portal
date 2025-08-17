import Image from 'next/image';
import styles from '/styles/PlantPage.module.css'; // переконайся, що шлях правильний

export default function HydrogenFuel() {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>⚡ Hydrogen Fuel — Clean Energy for the Future</h1>

      <div className={styles.contentWrapper}>

        <div className={styles.imageSection}>
          <Image 
            src="/images/hydrogen-fuel.jpg" // додай відповідне зображення у /public/images/
            alt="Hydrogen Fuel Production" 
            width={400} 
            height={300} 
            priority
          />
        </div>

        <div className={styles.textSection}>
          <p className={styles.intro}>
            Hydrogen fuel is a versatile and clean energy carrier produced by splitting water into hydrogen and oxygen via electrolysis or derived from natural gas with carbon capture. When used in fuel cells, hydrogen generates electricity with only water vapor as a byproduct.
            <br /><br />
            This technology offers a promising pathway to decarbonize sectors like transportation, industry, and power generation.
          </p>

          <h2 className={styles.subTitle}>1. Hydrogen Fuel Overview</h2>
          <ul className={styles.list}>
            <li><strong>Energy Source:</strong> Hydrogen produced via electrolysis or reforming.</li>
            <li><strong>Technology:</strong> Electrolyzers, fuel cells, hydrogen storage and distribution systems.</li>
            <li><strong>Output:</strong> Electricity and heat with zero emissions at point of use.</li>
            <li><strong>CAPEX:</strong> Medium to high (electrolyzers, fuel cells, infrastructure).</li>
            <li><strong>OPEX:</strong> Moderate (maintenance, hydrogen production costs).</li>
            <li><strong>Eco-effect:</strong> Zero tailpipe emissions, supports renewable energy integration, reduces carbon footprint.</li>
          </ul>

          <h2 className={styles.subTitle}>2. Key Benefits</h2>
          <ul className={styles.list}>
            <li>Produces clean electricity with water as the only emission.</li>
            <li>Enables energy storage and grid balancing for renewables.</li>
            <li>Supports decarbonization of hard-to-abate sectors.</li>
            <li>Offers high energy density and flexible applications.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
