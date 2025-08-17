import Image from 'next/image';
import styles from '/styles/PlantPage.module.css'; // ← переконайся, що шлях правильний

export default function WTE() {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>🔥 WTE Factory — Waste-to-Energy Conversion</h1>

      <div className={styles.contentWrapper}>
        <div className={styles.textSection}>
          <p className={styles.intro}>
            The Waste-to-Energy (WTE) factory incinerates non-recyclable municipal solid waste in controlled high-temperature furnaces. Heat released from combustion generates steam to drive turbines, producing electricity and district heating.
            <br /><br />
            Advanced flue-gas cleaning systems remove particulates, dioxins, and acid gases, ensuring compliance with environmental standards. Bottom ash can be further processed into construction aggregates. WTE plants provide an alternative to landfilling while generating renewable energy.
          </p>

          <h2 className={styles.subTitle}>1. WTE Factory Overview</h2>
          <ul className={styles.list}>
            <li><strong>Feedstock:</strong> Non-recyclable and unsorted municipal waste.</li>
            <li><strong>Products:</strong> Electricity, heat, bottom ash for construction.</li>
            <li><strong>Role:</strong> Energy recovery and landfill volume reduction.</li>
            <li><strong>CAPEX:</strong> Very high (furnaces, boilers, turbines, filters).</li>
            <li><strong>OPEX:</strong> High (maintenance, energy input, gas cleaning).</li>
            <li><strong>Eco-effect:</strong> Reduces landfilling and offsets fossil fuels.</li>
          </ul>
        </div>

        <div className={styles.imageSection}>
          <Image 
            src="/images/wte.jpg" // ← не забудь додати відповідне зображення в /public/images/
            alt="WTE Factory Plant" 
            width={400} 
            height={300} 
            priority
          />
        </div>
      </div>
    </div>
  );
}
