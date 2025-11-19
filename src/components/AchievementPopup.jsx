import { useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

export const AchievementPopup = ({ achievement, show, onClose }) => {
  useEffect(() => {
    console.log("AchievementPopup useEffect - show:", show, "achievement:", achievement);
    if (show && achievement) {
      const popupElement = document.getElementById("achievementPopup");
      console.log("Popup element found:", popupElement);
      if (popupElement) {
        popupElement.style.display = "block";
        console.log("Setting popup display to block");
        
        // Auto-hide after 5 seconds
        const timer = setTimeout(() => {
          popupElement.style.display = "none";
          onClose();
        }, 5000);

        return () => {
          clearTimeout(timer);
        };
      }
    } else {
      const popupElement = document.getElementById("achievementPopup");
      if (popupElement) {
        popupElement.style.display = "none";
      }
    }
  }, [show, achievement, onClose]);

  if (!achievement) return null;

  const getRarityColor = (rarity) => {
    switch (rarity?.toUpperCase()) {
      case "COMMON":
        return "#6c757d";
      case "UNCOMMON":
        return "#198754";
      case "RARE":
        return "#0d6efd";
      case "EPIC":
        return "#0dcaf0";
      case "LEGENDARY":
        return "#ffc107";
      default:
        return "#6c757d";
    }
  };

  return (
    <div
      id="achievementPopup"
      style={{
        display: "none",
        position: "fixed",
        bottom: "30px",
        right: "30px",
        zIndex: 9999,
        maxWidth: "450px",
        width: "90%",
      }}
    >
      <div
        className="card shadow-lg"
        style={{
          borderRadius: "15px",
          border: `3px solid ${getRarityColor(achievement.achievement?.rarity)}`,
          backgroundColor: "white",
          animation: "slideInRight 0.4s ease-out",
        }}
      >
        <style>
          {`
            @keyframes slideInRight {
              from {
                transform: translateX(100%);
                opacity: 0;
              }
              to {
                transform: translateX(0);
                opacity: 1;
              }
            }
          `}
        </style>
        <div className="card-body text-center p-4">
          <div
            className="mb-3"
            style={{
              fontSize: "4rem",
              animation: "bounce 0.6s ease-out",
            }}
          >
            🏆
          </div>
          <style>
            {`
              @keyframes bounce {
                0%, 100% { transform: translateY(0); }
                50% { transform: translateY(-10px); }
              }
            `}
          </style>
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
            onClick={() => {
              document.getElementById("achievementPopup").style.display = "none";
              onClose();
            }}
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
