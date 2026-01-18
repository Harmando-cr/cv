import { useState } from "react";
import { useTranslation } from "react-i18next";
import Scene from "./components/Scene";
import BackgroundSelector from "./components/BackgroundSelector";
import { backgrounds } from "./data/backgrounds";
import { profile } from "./data/profile";
import "./App.css";

function App() {
  const { t, i18n } = useTranslation();
  const [selectedStat, setSelectedStat] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [hasRevealed, setHasRevealed] = useState(false);
  const [currentBackground, setCurrentBackground] = useState(backgrounds[0]);

  const handleStatClick = (statKey) => {
    setSelectedStat(statKey);
  };

  const toggleLanguage = () => {
    const newLang = i18n.language === "es" ? "en" : "es";
    i18n.changeLanguage(newLang);
    localStorage.setItem("language", newLang);
  };

  return (
    <div className="app">
      <div className={`sidebar ${sidebarOpen ? "open" : "closed"}`}>
        <button
          className="sidebar-toggle"
          onClick={() => setSidebarOpen(!sidebarOpen)}
          aria-label={sidebarOpen ? "Collapse sidebar" : "Expand sidebar"}
        >
          <span className={`toggle-icon ${sidebarOpen ? "" : "rotated"}`}>◀</span>
        </button>

        <div className="sidebar-content">
          <div className="sidebar-header">
            <h2 className="sidebar-title">{t("sidebar.title")}</h2>
            <button className="lang-toggle" onClick={toggleLanguage}>
              <span className={i18n.language === "es" ? "active" : ""}>ES</span>
              <span className="lang-divider">|</span>
              <span className={i18n.language === "en" ? "active" : ""}>EN</span>
            </button>
          </div>

          <div className="sidebar-section">
            <p>{t("sidebar.intro")}</p>
          </div>

          <div className="sidebar-section">
            <h3 className="sidebar-subtitle">{t("sidebar.statsNote.title")}</h3>
            <p>{t("sidebar.statsNote.text")}</p>
          </div>

          <div className="sidebar-section">
            <h3 className="sidebar-subtitle">{t("sidebar.philosophy.title")}</h3>
            <p>{t("sidebar.philosophy.text1")}</p>
            <p>{t("sidebar.philosophy.text2")}</p>
          </div>

          <div className="sidebar-section">
            <h3 className="sidebar-subtitle">{t("sidebar.values.title")}</h3>
            <p>{t("sidebar.values.text")}</p>
          </div>
        </div>
      </div>

      <div className="scene-container">
        <Scene
          profile={profile}
          selectedStat={selectedStat}
          onStatClick={handleStatClick}
          hasRevealed={hasRevealed}
          onRevealComplete={() => setHasRevealed(true)}
          background={currentBackground}
        />
      </div>

      <BackgroundSelector
        currentBg={currentBackground.id}
        onChange={setCurrentBackground}
      />

      <div className="attribution">
        <span>{t("attribution")}</span>
      </div>
    </div>
  );
}

export default App;
