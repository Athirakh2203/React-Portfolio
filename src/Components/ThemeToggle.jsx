import React from "react";


const ThemeToggle = ({ mode, setMode }) => {
  return (
    <label className="toggle">
      <input
        type="checkbox"
        checked={mode === "light"}
        onChange={() => setMode(mode === "dark" ? "light" : "dark")}
      />
      <span className="slider">
        <span className="icon sun">🌞</span>
        <span className="icon moon">🌜</span>
      </span>
    </label>
  );
};

export default ThemeToggle;
