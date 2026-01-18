import "./CardFront.css";

const FLAG_EMOJIS = {
  VE: "\ud83c\uddfb\ud83c\uddea",
  US: "\ud83c\uddfa\ud83c\uddf8",
  ES: "\ud83c\uddea\ud83c\uddf8",
  MX: "\ud83c\uddf2\ud83c\uddfd",
  AR: "\ud83c\udde6\ud83c\uddf7",
  CO: "\ud83c\udde8\ud83c\uddf4",
  BR: "\ud83c\udde7\ud83c\uddf7",
  CL: "\ud83c\udde8\ud83c\uddf1",
  PE: "\ud83c\uddf5\ud83c\uddea",
};

export default function CardFront({ profile, onStatClick, mousePosition, isHovered }) {
  const statsArray = Object.entries(profile.stats);

  // Calculate holographic effect CSS variables based on mouse position
  const holoStyle = mousePosition ? {
    '--mouse-x': `${mousePosition.x * 100}%`,
    '--mouse-y': `${mousePosition.y * 100}%`,
    '--mouse-angle': `${Math.atan2(mousePosition.y - 0.5, mousePosition.x - 0.5) * (180 / Math.PI) + 90}deg`,
    '--holo-intensity': `${0.3 + Math.abs(mousePosition.x - 0.5) * 0.6 + Math.abs(mousePosition.y - 0.5) * 0.4}`,
    '--specular-intensity': isHovered ? `${Math.max(0.2, 1 - Math.sqrt(Math.pow(mousePosition.x - 0.5, 2) + Math.pow(mousePosition.y - 0.5, 2)) * 1.5)}` : '0'
  } : {};

  return (
    <div className={`card-wrapper ${isHovered ? 'hovered' : ''}`} style={holoStyle}>
      <div className="card-border"></div>
      <div className="card-front">
        {/* Holographic layers */}
        <div className="card-holographic-layer"></div>
        <div className="card-specular"></div>
        {/* Header with rating and position */}
        <div className="card-header">
          <div className="rating-position">
            <span className="rating">{profile.rating}</span>
            <span className="position">{profile.position}</span>
          </div>
          <div className="card-badges">
            <div className="badge">★</div>
            <div className="badge">⚡</div>
            <div className="badge">◆</div>
          </div>
        </div>

        {/* Spacer for photo area in background */}
        <div className="photo-section"></div>

        {/* Bottom section with dark background */}
        <div className="card-bottom">
          {/* Player name */}
          <div className="card-info">
            <div className="player-name">
              <span className="name">{profile.name}</span>
            </div>
          </div>

          {/* Stats section */}
          <div className="stats-section">
            <div className="stats-container">
              {statsArray.map(([key, stat]) => (
                <button
                  key={key}
                  className="stat-item"
                  onClick={(e) => {
                    e.stopPropagation();
                    onStatClick(key);
                  }}
                  style={{ "--stat-color": stat.color }}
                >
                  <span className="stat-label">{stat.label}</span>
                  <span className="stat-value">{stat.value}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Footer with flag and club */}
          <div className="card-footer">
            <button
              className="footer-btn"
              onClick={(e) => {
                e.stopPropagation();
                onStatClick("personal");
              }}
            >
              <img
                src={`https://flagcdn.com/w80/${profile.country.toLowerCase()}.png`}
                alt={profile.country}
                className="flag-img"
              />
            </button>
            <button
              className="footer-btn"
              onClick={(e) => {
                e.stopPropagation();
                onStatClick("experience");
              }}
            >
              <img
                src="/images/company-logo.svg"
                alt={profile.company}
                className="company-logo"
              />
            </button>
          </div>
        </div>

        <div className="card-shine"></div>
      </div>
    </div>
  );
}
