// components/AchievementPopup.jsx
import { useEffect } from "react";
import getRarityColor from "../util/rarityUtils";
import "./AchievementPopup.css";

const AchievementPopup = ({ achievement, show, onClose }) => {
  useEffect(() => {
    if (show && achievement) {
      // Auto-hide after 5 seconds
      const timer = setTimeout(() => {
        onClose();
      }, 5000);

      return () => {
        clearTimeout(timer);
      };
    }
  }, [show, achievement, onClose]);

  if (!achievement || !show) return null;

  return (
    <div
      style={{
        position: "fixed",
        bottom: "30px",
        right: "30px",
        zIndex: 9999,
        maxWidth: "450px",
        width: "90%",
      }}
    >
      <div
        className="card shadow-lg achievement-slide-in"
        style={{
          borderRadius: "15px",
          border: `3px solid ${getRarityColor(achievement.achievement?.rarity)}`,
          backgroundColor: "white",
        }}
      >
        <div className="card-body text-center p-4">
          <div
            className="mb-3 achievement-bounce"
            style={{
              fontSize: "4rem",
            }}
          >
            🏆
          </div>
          <h4 className="fw-bold mb-2" style={{ color: "#667eea" }}>
            Achievement Unlocked!
          </h4>
          <h5 className="fw-bold mb-2">
            {achievement.achievement?.name || "Achievement"}
          </h5>
          <p className="text-muted mb-3">
            {achievement.achievement?.description || "You've earned a new achievement!"}
          </p>
          <div className="d-flex justify-content-center gap-2 mb-3">
            {achievement.achievement?.rarity && (
              <span
                className="badge px-3 py-2"
                style={{
                  backgroundColor: getRarityColor(achievement.achievement.rarity),
                  color: "white",
                }}
              >
                {achievement.achievement.rarity}
              </span>
            )}
            {achievement.achievement?.points && (
              <span className="badge bg-primary px-3 py-2">
                {achievement.achievement.points} points
              </span>
            )}
          </div>
          <button
            className="btn btn-primary"
            onClick={onClose}
            style={{
              borderRadius: "12px",
              background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
              border: "none",
            }}
          >
            Awesome!
          </button>
        </div>
      </div>
    </div>
  );
};

export default AchievementPopup;
