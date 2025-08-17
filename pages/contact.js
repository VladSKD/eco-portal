import { useState } from 'react';
import styles from '/styles/ContactPage.module.css';

const data = {
  "Europe": {
    "Ireland": [
      "Кластер 0 - Syngefield Industrial Estate, Birr, R42 X754",
      
    ],
    "Germany": [
      "Cluster 157 - Wagner-Régeny-Allee, 12487 Berlin ",
      "Cluster 47 - Heisenbergstraße 55-57, 50169 Kerpen, Düsseldorf",
      
    ],
    "France": [
      "Cluster 93 - Industrial property in the 15th arrondissement, Paris",
      "Cluster 63 - Land plot in the 13th arrondissement, Marseille",
      
      "Cluster 186 - Land plot in Gattières area, Nice ",
      
    ],
    "Italy": [
      "Cluster 21 - Via Tiburtina, Rome, Italy",
      
    ],
    "Belgium": [
      "Cluster 131 - Rue des Usines 10, 4000 Liège",
      
    ],
    "Spain": [
      "Cluster 17 - Calle Gumersindo Llorente, 37, San Blas, Madrid",
      
    ],
    "Netherlands": [
      "Cluster 98 - Ede, Gelderland",
      "Cluster 19 - Casablancaweg 8, 1047 HP Amsterdam",
      
    ],
    "England": [
      "Cluster 218 - 723–729 Romford Road, London, E12 5AW",
    ],
    "Poland": [
      "Cluster 28 - Przemysłowa, Orzesze ",
    ],
  },
  "Asia": {
    "Still in development": [
      "Still in development",
      
    ]
  },
  "North America": {
    "Still in development": [
      "Still in development",
      
    ],
    
  }
};

export default function ContactPage() {
  const [region, setRegion] = useState('');
  const [country, setCountry] = useState('');

  const regions = Object.keys(data);
  const countries = region ? Object.keys(data[region]) : [];
  const plants = region && country ? data[region][country] : [];


  return (
    <div className={styles.container}>
      <h1 className={styles.pageTitle}>📞 Contact & Support</h1>

      {/* Компанії */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Main offices</h2>
        <div className={styles.cards}>
          <div className={styles.card}>
            <h3>🌍 Madrid HQ</h3>
            <p>📍 3 Calle de Ayala, Madrid, Spain</p>
            <p>📞 +380 50 59 73 562</p>
            <p>📧 hq.info@recontact.com</p>
          </div>
          <div className={styles.card}>
            <h3>IT Milan Office</h3>
            <p>📍 Porta Nuova, 20121 Milano, Lombardia</p>
            <p>📞 +380 50 59 73 562</p>
            <p>📧 it.office@recontact.eu</p>
          </div>
          <div className={styles.card}>
            <h3>GB London Office</h3>
            <p>📍 2 London Wall Buildings, London, EC2M 5UU</p>
            <p>📞 +380 50 59 73 562</p>
            <p>📧 gb.office@company.eu</p>
          </div>
        </div>
      </section>

      {/* 🏭 Заводи з вибором */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>🏭 List of the largest capacities</h2>

        <div className={styles.selectGroup}>
          <select value={region} onChange={(e) => { setRegion(e.target.value); setCountry(''); }}>
            <option value="">🌐 Choose a part of the world</option>
            {regions.map((r) => (
              <option key={r} value={r}>{r}</option>
            ))}
          </select>

          {region && (
            <select value={country} onChange={(e) => setCountry(e.target.value)}>
              <option value="">🏳️ Choose a country</option>
              {countries.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          )}
        </div>

        {plants.length > 0 && (
          <ul className={styles.plantList}>
            {plants.map((plant, idx) => (
              <li key={idx}>{plant}</li>
            ))}
          </ul>
        )}

        {(region && country && plants.length === 0) && (
          <p>❌ There are no factories in this country yet.</p>
        )}
      </section>

      {/* Соцмережі */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>📲 Social networks</h2>
        <div className={styles.socialLinks}>
          <a href="https://facebook.com" target="_blank">🔵 Facebook</a>
          <a href="https://instagram.com" target="_blank">📸 Instagram</a>
          <a href="https://twitter.com" target="_blank">🐦 Twitter</a>
          <a href="https://linkedin.com" target="_blank">🔗 LinkedIn</a>
          <a href="https://t.me/yourchannel" target="_blank">✈️ Telegram</a>
        </div>
      </section>

      {/* Форма зворотнього звʼязку */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>✍️ Write to us</h2>
        <form className={styles.form}>
          <input type="text" placeholder="Your name" required />
          <input type="email" placeholder="Email" required />
          <textarea placeholder="Your question or message..." required />
          <button type="submit">Send</button>
        </form>
      </section>

      {/* Реквізити для підтримки */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>💸 Support the author</h2>
        <div className={styles.support}>
          <div className={styles.bankBlock}>
            <h4>PrivatBank</h4>
            <p><strong>Card number:</strong><br /> 5168 7456 1234 5678</p>
            <p><strong>Recipient:</strong><br /> Pysmak Vladyslav</p>
          </div>
          <div className={styles.bankBlock}>
            <h4>Monobank</h4>
            <p><strong>Card number:</strong><br /> 5375 4141 1234 5678</p>
            <p><strong>Recipient:</strong><br /> Pysʹmak Vladyslav</p>
          </div>
        </div>
      </section>
    </div>
  );
}
