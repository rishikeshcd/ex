import React, { useState } from "react";

export default function SlowComponent() {
  const [count, setCount] = useState(0);

  // ❗ Intentional CPU load to simulate lag
  const wasteTime = () => {
    let total = 0;
    for (let i = 0; i < 10_000_000; i++) {
      total += Math.sqrt(i) * Math.random();
    }
    return total;
  };

  const result = wasteTime(); // runs every render!

  return (
    <div style={{ padding: "20px" }}>
      <h3>Simulated Slow Component</h3>
      <p>Expensive result: {result.toFixed(2)}</p>
      <button onClick={() => setCount(count + 1)}>
        Re-render ({count})
      </button>
    </div>
  );
}
