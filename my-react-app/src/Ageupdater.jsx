import { useState } from "react";

function AgeUpdater() {
  const [age, setAge] = useState(20);

  return (
    <div>
      <h2>Age Updater</h2>
      <h3>Age: {age}</h3>

      <button onClick={() => setAge(age + 1)}>
        Increase Age
      </button>
    </div>
  );
}

export default AgeUpdater;