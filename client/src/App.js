import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [parts, setParts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/parts')
      .then(res => res.json())
      .then(data => {
        setParts(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching parts:', err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="App">
      <header className="App-header">
        <h1>🏍️ CV Moto Hub Store</h1>
        <p>Premium Motorcycle Parts & Accessories</p>
      </header>
      
      <main className="App-main">
        {loading ? (
          <p>Loading parts...</p>
        ) : (
          <div className="parts-grid">
            {parts.map(part => (
              <div key={part.id} className="part-card">
                <h3>{part.name}</h3>
                <p className="category">{part.category}</p>
                <p className="price">${part.price}</p>
                <button>Add to Cart</button>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

export default App;

