import { useState } from "react";
import { backgrounds } from "../data/backgrounds";
import "./BackgroundSelector.css";

export default function BackgroundSelector({ currentBg, onChange }) {
  const [isOpen, setIsOpen] = useState(false);

  const currentBackground = backgrounds.find((b) => b.id === currentBg) || backgrounds[0];

  return (
    <div className="bg-selector">
      <button
        className="bg-selector-toggle"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Cambiar fondo"
      >
        {currentBackground.icon}
      </button>

      {isOpen && (
        <div className="bg-selector-menu">
          {backgrounds.map((bg) => (
            <button
              key={bg.id}
              className={`bg-option ${currentBg === bg.id ? "active" : ""}`}
              onClick={() => {
                onChange(bg);
                setIsOpen(false);
              }}
              style={{ "--preview-gradient": bg.gradient }}
            >
              <span className="bg-preview"></span>
              <span className="bg-name">{bg.name}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
