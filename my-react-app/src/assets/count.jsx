import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  const increaseCount = () => {
    setCount(count + 1);
  };

  return (
    <div>
      <h2>Counter App</h2>
      <h3>Count: {count}</h3>

      <button onClick={increaseCount}>
        Increase Count
      </button>
    </div>
  );
}

export default Counter;