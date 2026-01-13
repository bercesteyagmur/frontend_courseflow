import React from "react";

export default function LeaderboardMini({ items = [], limit = 20 }) {
  const list = items.slice(0, limit);

  return (
    <div className="leader-mini">
      <div className="leader-head">
        <h4>Leaderboard</h4>
      </div>
      <ul className="leader-list">
        {list.map((it) => (
          <li key={it.position} className="leader-item">
            <span className="leader-rank">#{it.position}</span>
            <span className="leader-name">
              {it.firstName} {it.lastName}
            </span>
            <span className="leader-points">{it.points} pts</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
