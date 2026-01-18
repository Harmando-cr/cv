import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import "./CardBack.css";

export default function CardBack({ profile, selectedStat, onBack }) {
  const { t } = useTranslation();
  const [expandedExp, setExpandedExp] = useState(null);

  // Reset expanded state when view changes
  useEffect(() => {
    setExpandedExp(null);
  }, [selectedStat]);

  if (!selectedStat) return null;

  // Render skills view (for stats like frontend, backend, etc.)
  if (profile.stats[selectedStat]) {
    const stat = profile.stats[selectedStat];
    return (
      <div className="card-wrapper-back">
        <div className="card-border-back"></div>
        <div className="card-back" style={{ "--accent-color": stat.color }}>
          <div className="back-header">
            <button className="back-button" onClick={onBack}>
              <span className="back-arrow">{"<"}</span>
            </button>
            <div className="stat-title">
              <span className="stat-name">{t(stat.fullNameKey)}</span>
              <span className="stat-rating">{stat.value}</span>
            </div>
          </div>

          <div className="skills-container">
            {stat.skills.map((skill, index) => (
              <div
                key={skill.name}
                className="skill-row"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="skill-info">
                  <span className="skill-name">{skill.name}</span>
                  <span className="skill-value">{skill.value}</span>
                </div>
                <div className="skill-bar-container">
                  <div
                    className="skill-bar"
                    style={{
                      width: `${skill.value}%`,
                      animationDelay: `${index * 0.1}s`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="back-glow" />
        </div>
      </div>
    );
  }

  // Render experience view
  if (selectedStat === "experience") {
    return (
      <div className="card-wrapper-back">
        <div className="card-border-back"></div>
        <div className="card-back" style={{ "--accent-color": "#c9a227" }}>
          <div className="back-header">
            <button className="back-button" onClick={onBack}>
              <span className="back-arrow">{"<"}</span>
            </button>
            <div className="stat-title">
              <span className="stat-name">{t("card.careerHistory")}</span>
              <span className="stat-rating">8+</span>
            </div>
          </div>

          <div className="experience-container">
            {profile.experience.map((exp, index) => {
              const expKey = `${exp.company}-${exp.period}`;
              const isExpanded = expandedExp === expKey;
              const details = t(exp.detailsKey, { returnObjects: true });

              return (
                <div
                  key={expKey}
                  className={`experience-row ${isExpanded ? "expanded" : ""}`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                  onClick={() => setExpandedExp(isExpanded ? null : expKey)}
                >
                  <div className="exp-row-header">
                    <div className="exp-logo-container">
                      <img src={exp.logo} alt={exp.company} className="exp-logo-img" />
                    </div>
                    <div className="exp-details">
                      <span className="exp-company">{exp.company}</span>
                      <span className="exp-role">{t(exp.roleKey)}</span>
                    </div>
                    <div className="exp-right">
                      <span className="exp-period">{exp.period}</span>
                      <span className={`exp-arrow ${isExpanded ? "rotated" : ""}`}>▼</span>
                    </div>
                  </div>

                  {isExpanded && Array.isArray(details) && (
                    <div className="exp-details-list">
                      {details.map((detail, i) => (
                        <div key={i} className="exp-detail-item">
                          <span className="exp-bullet">→</span>
                          <span className="exp-detail-text">{detail}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="back-glow" />
        </div>
      </div>
    );
  }

  // Render personal info view
  if (selectedStat === "personal") {
    return (
      <div className="card-wrapper-back">
        <div className="card-border-back"></div>
        <div className="card-back" style={{ "--accent-color": "#00d4ff" }}>
          <div className="back-header">
            <button className="back-button" onClick={onBack}>
              <span className="back-arrow">{"<"}</span>
            </button>
            <div className="stat-title">
              <span className="stat-name">{profile.fullName}</span>
              <img
                src={`https://flagcdn.com/w40/${profile.country.toLowerCase()}.png`}
                alt={profile.country}
                className="personal-flag"
              />
            </div>
          </div>

          <div className="personal-container">
            <div className="personal-section">
              <p className="personal-summary">{t(profile.summaryKey)}</p>
            </div>

            <div className="personal-info-grid">
              <div className="info-item">
                <span className="info-label">{t("card.email")}</span>
                <span className="info-value">{profile.email}</span>
              </div>
              <div className="info-item">
                <span className="info-label">{t("card.phone")}</span>
                <span className="info-value">{profile.phone}</span>
              </div>
              <div className="info-item">
                <span className="info-label">{t("card.education")}</span>
                <span className="info-value">{t(profile.education.degreeKey)}</span>
              </div>
              <div className="info-item">
                <span className="info-label">{t("card.university")}</span>
                <span className="info-value">{profile.education.university}</span>
              </div>
            </div>

            <div className="linkedin-link">
              <a
                href={`https://${profile.linkedin}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t("card.linkedinProfile")}
              </a>
            </div>
          </div>

          <div className="back-glow" />
        </div>
      </div>
    );
  }

  return null;
}
