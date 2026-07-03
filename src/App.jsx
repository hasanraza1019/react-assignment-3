import React, { useState } from 'react';

function App() {
  const [count, setCount] = useState(1);

  const increment = () => {
    if (count < 5) {
      setCount(count + 1);
    }
  };

  const decrement = () => {
    if (count > 1) {
      setCount(count - 1);
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px", fontFamily: "sans-serif" }}>
      <h1>Order Counter</h1>
      
      <div style={{ fontSize: "24px", marginBottom: "20px" }}>
        <strong>Current Count: {count}</strong>
      </div>

      <div style={{ marginBottom: "20px" }}>
        <button 
          onClick={decrement} 
          disabled={count === 1}
          style={{ marginRight: "10px", padding: "10px 20px" }}
        >
          - Decrement
        </button>

        <button 
          onClick={increment} 
          disabled={count === 5}
          style={{ padding: "10px 20px" }}
        >
          + Increment
        </button>
      </div>

      {count === 5 && (
        <p style={{ color: "red", fontWeight: "bold" }}>
          You cannot order more than 5 units.
        </p>
      )}
    </div>
  );
}

export default App;