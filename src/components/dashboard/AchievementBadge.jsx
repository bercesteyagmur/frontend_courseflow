import React from "react";

export default function AchievementBadge({ name, iconUrl, note }) {
  return (
    <div className="ach-badge">
      {iconUrl && <img src={iconUrl} alt={name} className="ach-icon" />}
      <div className="ach-info">
        <div className="ach-name">{name}</div>
        {note && <div className="ach-note">{note}</div>}
      </div>
    </div>
  );
}
