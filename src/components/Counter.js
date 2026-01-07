import { useState } from "react";
export default function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <h2>Counter: {count}</h2>
      <button onClick={() => setCount(count + 1)} style={{ marginRight: 10 }}>
        +
      </button>
      <button onClick={() => count > 0 && setCount(count - 1)}>-</button>
    </div>
  );
}