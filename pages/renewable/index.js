import EnergyCard from '../../components/EnergyCard'

export default function AlternativeEnergy() {
  const energySources = [
    { name: 'Solar Power', href: '/renewable/solar', icon: '☀️' },
    { name: 'Wind Energy', href: '/renewable/wind', icon: '🌬️' },
    { name: 'Hydropower', href: '/renewable/hydro', icon: '💧' },
    { name: 'Geothermal Energy', href: '/renewable/geothermal', icon: '🌋' },
    { name: 'Biomass Energy', href: '/renewable/biomass', icon: '🌾' },
    { name: 'Tidal Power', href: '/renewable/tidal', icon: '🌊' },
    { name: 'Wave Energy', href: '/renewable/wave', icon: '🌉' },
    { name: 'Hydrogen Fuel', href: '/renewable/hydrogen', icon: '🧪' },
  ]

  return (
    <div style={{ padding: '40px' }}>
      <h1 style={{ fontSize: '2.5rem', marginBottom: '30px', textAlign: 'center' }}>
        ⚡ Alternative Energy Sources
      </h1>
      <div style={{ display: 'flex', gap: '30px', flexWrap: 'wrap', justifyContent: 'center' }}>
        {energySources.map((source) => (
          <EnergyCard key={source.name} name={source.name} href={source.href} icon={source.icon} />
        ))}
      </div>
    </div>
  )
}
