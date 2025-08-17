import PlantCard from '../../components/PlantCard'

export default function Plants() {
  const plants = [
    { name: 'OrgMexo', href: '/plants/orgmexo', emoji: '🧪' },
    { name: 'Smart Sort Hub', href: '/plants/sort', emoji: '🔄' },
    { name: 'PolyChem Recycle', href: '/plants/poly', emoji: '♻️' },
    { name: 'PaperCecle Mill', href: '/plants/paper', emoji: '📄' },
    { name: 'GlassRenew Factory', href: '/plants/glass', emoji: '🍷' },
    { name: 'MetalReclaim Centre', href: '/plants/metal', emoji: '⚙️' },
    { name: 'RubberRevive Plant', href: '/plants/rubber', emoji: '🛞' },
    { name: 'TextileLoop Facility', href: '/plants/textile', emoji: '👕' },
    { name: 'E-Waste Recovery', href: '/plants/weee', emoji: '📱' },
    { name: 'RDF FuelWorks', href: '/plants/rdf', emoji: '🔥' },
    { name: 'WTE factory', href: '/plants/wte', emoji: '⚡️' },
    { name: 'AlgaVolt', href: '/plants/algavolt', emoji: '🌿' },
    { name: 'BioFab', href: '/plants/biofab', emoji: '🧬' },
  ]

  return (
    <div style={{ padding: '40px' }}>
      <h1 style={{ textAlign: 'center', fontSize: '2.5rem', marginBottom: '40px' }}>
        ♻️ Explore Recycling Plants
      </h1>
      <div className="plant-grid">
        {plants.map((plant) => (
          <PlantCard key={plant.name} {...plant} />
        ))}
      </div>

      <style jsx>{`
        .plant-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
          gap: 50px 60px; /* 50px вертикальний, 60px горизонтальний відступ */
          justify-content: center; /* Центруємо сітку по горизонталі */
          max-width: 1200px; /* Максимальна ширина контейнера */
          margin: 0 auto; /* Центруємо блок на сторінці */
          padding: 0 20px; /* Горизонтальний padding, щоб не прилипало до країв */
        }
      `}</style>

    </div>
  )
}
