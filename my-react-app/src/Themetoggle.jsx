import { useState } from "react";

function ThemeToggle() {
  const [theme, setTheme] = useState("Light");

  return (
    <div>
      <h2>Current Theme: {theme}</h2>

      <button onClick={() => setTheme(theme === "Light" ? "Dark" : "Light")}>
        Change Theme
      </button>
    </div>
  );
}

export default ThemeToggle;