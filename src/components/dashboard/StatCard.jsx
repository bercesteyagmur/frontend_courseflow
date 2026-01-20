import React from "react";

export default function StatCard({ value, label, subtext, icon, onClick }) {
  return (
    <div className={`stat-card ${onClick ? "clickable" : ""}`} onClick={onClick}>
      {icon && <div className="stat-icon">{icon}</div>}
      <div className="stat-value">{value}</div>
      <div className="stat-label">{label}</div>
      {subtext && <div className="stat-subtext">{subtext}</div>}
    </div>
  );
}
