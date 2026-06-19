import { useState } from "react";

function ToggleStatus() {
  const [status, setStatus] = useState("Online");

  return (
    <div>
      <h2>Status: {status}</h2>

      <button onClick={() => setStatus(status === "Online" ? "Offline" : "Online")}>
        Toggle Status
      </button>
    </div>
  );
}

export default ToggleStatus;