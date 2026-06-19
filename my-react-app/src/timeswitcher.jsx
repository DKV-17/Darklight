import { useState } from "react";

function ThemeSwitcher() {

  const [theme, setTheme] = useState("light");

  const changeTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  return (
    <div
      style={{
        backgroundColor: theme === "light" ? "white" : "black",
        color: theme === "light" ? "black" : "white",
        padding: "20px",
        minHeight: "100vh"
      }}
    >
      <h2>Theme Switcher</h2>

      <h3>Current Theme: {theme}</h3>

      <button onClick={changeTheme}>
        Toggle Theme
      </button>
    </div>
  );
}

export default ThemeSwitcher;