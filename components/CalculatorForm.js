import { useState } from 'react'

const categories = {
  organic: { label: 'Organic Waste', pricePerKgUSD: 0.1, co2SavedPerKg: 1.9, treesSavedPerKg: 0.003, energySavedPerKg: 2 },
  unsorted: { label: 'Unsorted Waste', pricePerKgUSD: 0.05, co2SavedPerKg: 0.7, treesSavedPerKg: 0, energySavedPerKg: 0.5 },
  metal: { label: 'Metals', pricePerKgUSD: 0.2, co2SavedPerKg: 9.0, treesSavedPerKg: 0, energySavedPerKg: 15 },
  glass: { label: 'Glass', pricePerKgUSD: 0.08, co2SavedPerKg: 0.8, treesSavedPerKg: 0, energySavedPerKg: 2 },
  rubber: { label: 'Rubber', pricePerKgUSD: 0.07, co2SavedPerKg: 1.2, treesSavedPerKg: 0, energySavedPerKg: 1 },
  paper: { label: 'Paper', pricePerKgUSD: 0.12, co2SavedPerKg: 4.5, treesSavedPerKg: 0.02, energySavedPerKg: 7 },
  cardboard: { label: 'Cardboard', pricePerKgUSD: 0.1, co2SavedPerKg: 3.8, treesSavedPerKg: 0.015, energySavedPerKg: 6 },
  electronics: { label: 'Electronics', pricePerKgUSD: 0.25, co2SavedPerKg: 12, treesSavedPerKg: 0, energySavedPerKg: 20 },
  batteries: { label: 'Batteries', pricePerKgUSD: 0.3, co2SavedPerKg: 15, treesSavedPerKg: 0, energySavedPerKg: 25 },
  textile: { label: 'Textile', pricePerKgUSD: 0.09, co2SavedPerKg: 2.5, treesSavedPerKg: 0.005, energySavedPerKg: 3 },
}

const USD_TO_EUR = 0.92

export default function CalculatorForm() {
  // Стан списку записів (кожен — категорія + вага)
  const [entries, setEntries] = useState([
    { id: Date.now(), category: 'organic', weight: '' }
  ])

  // Стан результату підрахунку
  const [result, setResult] = useState(null)

  // Обробник зміни в полі select або input
  const handleChange = (id, field, value) => {
    setEntries(prev =>
      prev.map(entry => entry.id === id ? { ...entry, [field]: value } : entry)
    )
  }

  // Додати новий запис (нова категорія)
  const addEntry = () => {
    setEntries(prev => [...prev, { id: Date.now(), category: 'organic', weight: '' }])
  }

  // Видалити запис за id
  const deleteEntry = (id) => {
    setEntries(prev => prev.filter(entry => entry.id !== id))
  }

  // Обробник форми — обчислення сумарних значень
  const handleSubmit = (e) => {
    e.preventDefault()

    let totalUSD = 0
    let totalEUR = 0
    let totalCO2 = 0
    let totalEnergy = 0
    let totalTrees = 0

    for (const { category, weight } of entries) {
      const w = parseFloat(weight)
      if (!w || w <= 0) continue

      const data = categories[category]
      totalUSD += w * data.pricePerKgUSD
      totalEUR += w * data.pricePerKgUSD * USD_TO_EUR
      totalCO2 += w * data.co2SavedPerKg
      totalEnergy += w * data.energySavedPerKg
      totalTrees += w * data.treesSavedPerKg
    }

    if (totalUSD === 0) {
      alert('Please enter at least one valid weight.')
      return
    }

    setResult({ totalUSD, totalEUR, totalCO2, totalEnergy, totalTrees })
  }

  return (
    <>
      <form onSubmit={handleSubmit} className="calculator-form" noValidate>
        <h2>Waste Calculator</h2>

        {entries.map(entry => (
          <div key={entry.id} className="entry-row">
            <label>
              Category:
              <select
                value={entry.category}
                onChange={e => handleChange(entry.id, 'category', e.target.value)}
              >
                {Object.entries(categories).map(([key, { label }]) => (
                  <option key={key} value={key}>{label}</option>
                ))}
              </select>
            </label>

            <div className="weight-group">
              <label htmlFor={`weight-${entry.id}`}>Weight (kg):</label>
              <input
                id={`weight-${entry.id}`}
                type="number"
                min="0"
                step="any"
                value={entry.weight}
                onChange={e => handleChange(entry.id, 'weight', e.target.value)}
                placeholder="Enter weight"
              />
            </div>

            <button
              type="button"
              className="delete-button"
              aria-label="Delete category"
              onClick={() => deleteEntry(entry.id)}
            >
              🗑️
            </button>
          </div>
        ))}

        <div className="buttons-container">
          <button
            type="button"
            className="add-button"
            onClick={addEntry}
          >
            ➕ Add Waste Category
          </button>

          <button type="submit" className="calculate-button">
            Calculate Total
          </button>
        </div>
      </form>

      {result && (
        <div className="result-box" role="region" aria-live="polite">
          <p><strong>Total Value:</strong> ${result.totalUSD.toFixed(2)} / €{result.totalEUR.toFixed(2)}</p>
          <p><strong>CO₂ Saved:</strong> {result.totalCO2.toFixed(2)} kg</p>
          <p><strong>Energy Saved:</strong> {result.totalEnergy.toFixed(2)} kWh</p>
          <p><strong>Trees Saved:</strong> {result.totalTrees.toFixed(3)}</p>
        </div>
      )}

      <style jsx>{`
        .calculator-form {
          max-width: 500px;
          margin: 2rem auto 1rem;
          padding: 1rem;
          border: 1px solid #ccc;
          border-radius: 8px;
          background: #f9f9f9;
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        h2 {
          text-align: center;
          margin-bottom: 1rem;
        }

        .entry-row {
          display: flex;
          gap: 1rem;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
        }

        label {
          flex: 1;
          display: flex;
          flex-direction: column;
          font-weight: 600;
          font-size: 0.9rem;
        }

        select,
        input {
          margin-top: 0.3rem;
          padding: 8px 12px;
          font-size: 1rem;
          border-radius: 4px;
          border: 1px solid #ccc;
          min-width: 100px;
        }

        .delete-button {
          background: transparent;
          border: none;
          font-size: 1.3rem;
          cursor: pointer;
          color: #dc3545;
          align-self: flex-end;
          padding: 0 6px;
          transition: color 0.2s ease;
        }

        .delete-button:hover {
          color: #a71d2a;
        }

        .buttons-container {
          display: flex;
          justify-content: center;
          gap: 1rem;
          flex-wrap: wrap;
        }

        button {
          padding: 0.7rem 1.5rem;
          font-size: 1rem;
          border: none;
          border-radius: 6px;
          cursor: pointer;
          transition: background-color 0.3s ease;
        }

        .add-button {
          background-color: #6c757d;
          color: white;
        }

        .add-button:hover {
          background-color: #5a6268;
        }

        .calculate-button {
          background-color: #28a745;
          color: white;
        }

        .calculate-button:hover {
          background-color: #218838;
        }

        .result-box {
          max-width: 500px;
          margin: 0 auto 2rem;
          background-color: #d4edda;
          border: 1px solid #c3e6cb;
          padding: 1rem 1.5rem;
          border-radius: 8px;
          color: #155724;
          font-weight: 600;
          white-space: pre-line;
        }

        @media (max-width: 600px) {
          .entry-row {
            flex-direction: column;
            align-items: stretch;
          }

          label {
            min-width: auto;
          }

          select,
          input {
            width: 100%;
            min-width: auto;
          }

          .buttons-container {
            flex-direction: column;
            gap: 0.5rem;
          }
        }
      `}</style>
    </>
  )
}
