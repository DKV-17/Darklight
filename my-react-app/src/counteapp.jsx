import { useState } from "react";

function CounterApp() {

  const [count, setCount] = useState(0);

  const increaseCount = () => {
    setCount(count + 1);
  };

  const decreaseCount = () => {
    setCount(count - 1);
  };

  const resetCount = () => {
    setCount(0);
  };

  return (
    <div>
      <h2>Counter Application</h2>

;      <h1>{count}</h1>

      <button onClick={increaseCount}>
        Increase
      </button>

      <button onClick={decreaseCount}>
        Decrease
      </button>

      <button onClick={resetCount}>
        Reset
      </button>
    </div>
  );
}

export default CounterApp;