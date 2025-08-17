import { useState } from 'react';

export default function Game() {
  const [points, setPoints] = useState(0);

  const growTree = () => {
    setPoints(points + 1);
  }

  const size = 50 + points * 10;

  return (
    <div style={{padding: '20px'}}>
      <h1>Grow Your Tree!</h1>
      <button className="pulse" onClick={growTree}>Add Point</button>
      <div style={{marginTop: '20px'}}>
        <img 
          src="/images/tree.png" 
          alt="Tree" 
          className={`tree ${points > 0 ? 'leaf-grow' : ''}`} 
          style={{width: `${size}px`}} 
        />
      </div>
      <p>Points: {points}</p>
    </div>
  )
}




