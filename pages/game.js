import React, { useState, useEffect } from 'react';
import styles from '../styles/ecogame.module.css';

const trashItems = [
  // Plastic
  { name: 'Plastic Bottle', type: 'plastic' },
  { name: 'Styrofoam Cup', type: 'plastic' },
  { name: 'Food Wrapper', type: 'plastic' },
  { name: 'Plastic Straw', type: 'plastic' },
  { name: 'Plastic Bag', type: 'plastic' },
  { name: 'Toothbrush', type: 'plastic' },
  { name: 'Shampoo Bottle', type: 'plastic' },
  { name: 'Bubble Wrap', type: 'plastic' },

  // Glass
  { name: 'Glass Jar', type: 'glass' },
  { name: 'Broken Mirror', type: 'glass' },
  { name: 'Wine Bottle', type: 'glass' },
  { name: 'Glass Cup', type: 'glass' },
  { name: 'Window Glass', type: 'glass' },
  { name: 'Perfume Bottle', type: 'glass' },

  // Organic
  { name: 'Apple Core', type: 'organic' },
  { name: 'Banana Peel', type: 'organic' },
  { name: 'Coffee Grounds', type: 'organic' },
  { name: 'Eggshells', type: 'organic' },
  { name: 'Vegetable Peels', type: 'organic' },
  { name: 'Used Tea Bag', type: 'organic' },
  { name: 'Orange Peel', type: 'organic' },
  { name: 'Bread Crust', type: 'organic' },

  // Hazardous
  { name: 'Battery', type: 'hazardous' },
  { name: 'Paint Can', type: 'hazardous' },
  { name: 'Fluorescent Bulb', type: 'hazardous' },
  { name: 'Thermometer', type: 'hazardous' },
  { name: 'Aerosol Can', type: 'hazardous' },
  { name: 'Cleaning Spray Bottle', type: 'hazardous' },

  // Paper
  { name: 'Newspaper', type: 'paper' },
  { name: 'Magazine', type: 'paper' },
  { name: 'Paper Towel', type: 'paper' },
  { name: 'Notebook Paper', type: 'paper' },
  { name: 'Used Envelope', type: 'paper' },
  { name: 'Flyer', type: 'paper' },
  { name: 'Cardboard Box', type: 'paper' },
  { name: 'Cereal Box', type: 'paper' },

  // Metal
  { name: 'Tin Can', type: 'metal' },
  { name: 'Aluminum Foil', type: 'metal' },
  { name: 'Soda Can', type: 'metal' },
  { name: 'Nails', type: 'metal' },
  { name: 'Metal Lid', type: 'metal' },
  { name: 'Rusty Screw', type: 'metal' },

  // Electronic (optional extra category)
  
 
  { name: 'Laptop Battery', type: 'hazardous' },
  { name: 'Broken Charger', type: 'hazardous' },

  // Bonus tricky items
  { name: 'Greasy Pizza Box', type: 'organic' },
  { name: 'Milk Carton', type: 'paper' },
  { name: 'Chocolate Wrapper', type: 'plastic' },
  { name: 'Plastic Fork', type: 'plastic' },

  { name: 'Old Phone', type: 'electronic' },
  { name: 'Laptop Charger', type: 'electronic' },
  { name: 'TV Remote', type: 'electronic' },

  // Textiles
  { name: 'Old T-shirt', type: 'textile' },
  { name: 'Worn-out Socks', type: 'textile' },
  { name: 'Torn Jeans', type: 'textile' },

  // Wood
  { name: 'Broken Chair Leg', type: 'wood' },
  { name: 'Wooden Spoon', type: 'wood' },
  { name: 'Scrap Wood', type: 'wood' },

  // Composite
  { name: 'Juice Carton (Tetra Pak)', type: 'composite' },
  { name: 'Toothpaste Tube', type: 'composite' },
  { name: 'Snack Bag', type: 'composite' },

 
];

const bins = {
  plastic: { label: 'Plastic', color: '#4dd0e1' },
  glass: { label: 'Glass', color: '#9575cd' },
  organic: { label: 'Organic', color: '#aed581' },
  hazardous: { label: 'Hazardous', color: '#ef5350' },
  paper: { label: 'Paper', color: '#fff176' },
  metal: { label: 'Metal', color: '#90a4ae' },
  electronic: { label: 'Electronics', color: '#64b5f6' },
  textile: { label: 'Textiles', color: '#f06292' },
  wood: { label: 'Wood', color: '#bcaaa4' },
  composite: { label: 'Composite', color: '#ff8a65' },
};

function getRandomItem() {
  return trashItems[Math.floor(Math.random() * trashItems.length)];
}

export default function EcoGame() {
  const [points, setPoints] = useState(0);
  const [balance, setBalance] = useState(100);
  const [item, setItem] = useState(null);
  const [trees, setTrees] = useState([]);
  const [view, setView] = useState('game');
  const [treeCost, setTreeCost] = useState(5);
  const [eventMessage, setEventMessage] = useState(null);

  useEffect(() => {
    setItem(getRandomItem());
  }, []);

  const getLevel = () => {
    if (points < 10) return 'clear';
    if (points < 20) return 'rain';
    if (points < 40) return 'storm';
    if (points < 70) return 'crisis';
    return 'collapse';
  };
  const currentLevel = getLevel();

  const resetGame = () => {
    alert('🌍 Earth is overwhelmed with waste! Game restarted.');
    setPoints(0);
    setBalance(100);
    setTrees([]);
    setTreeCost(5);
    setItem(getRandomItem());
  };

  const handleSort = (type) => {
    if (!item) return;
    if (type === item.type) {
      setPoints(p => p + 1);
      setBalance(b => Math.min(b + 2, 100));
    } else {
      setBalance(b => b - 5);
    }
  };

  useEffect(() => {
    if (balance <= 0) {
      resetGame();
    }
  }, [balance]);

  const plantTree = () => {
    if (points >= treeCost) {
      setTrees(prev => [...prev, { id: Date.now(), size: 1 }]);
      setPoints(p => p - treeCost);
      setTreeCost(c => c + 3);
    }
  };

  const growTrees = () => {
    setTrees(t => t.map(tree => ({ ...tree, size: tree.size + 1 })));
  };

  const handleAction = (type) => {
    handleSort(type);
    growTrees();
    setItem(getRandomItem());
  };

  useEffect(() => {
    const interval = setInterval(() => {
      const events = [
        '⚠️ Acid rain reduced balance by 10%',
        '💨 A windstorm blew away a tree!',
        '🦸 An EcoHero boosted your points!',
      ];
      const random = Math.floor(Math.random() * events.length);
      const message = events[random];

      setEventMessage(message);

      if (random === 0) {
        setBalance(prev => Math.max(0, prev - 10));
      } else if (random === 1 && trees.length > 0) {
        setTrees(prev => prev.slice(0, -1));
      } else if (random === 2) {
        setPoints(prev => prev + 3);
      }

      setTimeout(() => setEventMessage(null), 5000);
    }, 2 * 60 * 1000);

    return () => clearInterval(interval);
  }, [trees]);

  if (!item) return <div className={styles.loading}>Loading...</div>;

  return (
    <div className={`${styles.ecoGame} ${styles[currentLevel]}`}>
      <div className={styles.topBar}>
        <button onClick={() => setView(view === 'game' ? 'park' : 'game')}>
          {view === 'game' ? '🌳 Eco Park' : '↩️ Back to Game'}
        </button>
      </div>

      {eventMessage && <div className={styles.eventBox}>{eventMessage}</div>}

      {view === 'game' ? (
        <div className={styles.gameArea}>
          <h1>♻️ EcoHeroes: Sort Waste, Save the Planet!</h1>
          <p><strong>Eco Balance:</strong> {balance}%</p>
          <p><strong>Points:</strong> {points}</p>
          <p><strong>Level:</strong> {
            currentLevel === 'clear' ? '☀️ Clear Sky' :
            currentLevel === 'rain' ? '🌧️ Rainy' :
            currentLevel === 'storm' ? '🌪️ Storm' :
            currentLevel === 'crisis' ? '🔥 Environmental Crisis' :
            '☠️ Collapse'
          }</p>

          <div className={styles.itemDisplay}>
            Where does this go? <strong>{item.name}</strong>
          </div>

          <div className={styles.bins}>
            {Object.entries(bins).map(([key, { label, color }]) => (
              <button
                key={key}
                onClick={() => handleAction(key)}
                style={{ backgroundColor: color }}
                className={styles.binButton}
              >
                {label}
              </button>
            ))}
          </div>

          <button
            className={styles.plantButton}
            onClick={plantTree}
            disabled={points < treeCost}
          >
            Plant a Tree ({treeCost} pts)
          </button>
        </div>
      ) : (
        <div className={styles.parkArea}>
          <h2>🌳 Your Eco Park</h2>
          {trees.length === 0 ? (
            <p>No trees yet. Plant one to green the planet!</p>
          ) : (
            <div className={styles.treeGrid}>
              {trees.map((tree) => (
                <span
                  key={tree.id}
                  className={styles.tree}
                  style={{ fontSize: `${20 * 5}px` }}
                >
                  🌳
                </span>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
