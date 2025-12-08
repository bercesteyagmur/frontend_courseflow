import { useState } from "react";

export default function AdminActivityLog({ logs }) {
  const [filter, setFilter] = useState("all");

  // filtering logic
  const filteredLogs = logs.filter((log) => {
    if (filter === "all") return true;
    return log.type === filter;
  });

  return (
    <div className="card shadow-sm mt-4">
      <div className="card-body">

        <h5 style={{ fontWeight: 600 }}>Recent Admin Activity</h5>

        {/* filter buttons */}
        <div className="d-flex gap-2 mt-3">
          <button className="btn btn-outline-secondary btn-sm" onClick={() => setFilter("all")}>
            All
          </button>
          <button className="btn btn-outline-secondary btn-sm" onClick={() => setFilter("courses")}>
            Courses
          </button>
          <button className="btn btn-outline-secondary btn-sm" onClick={() => setFilter("users")}>
            Users
          </button>
          <button className="btn btn-outline-secondary btn-sm" onClick={() => setFilter("feedback")}>
            Feedback
          </button>
        </div>

        <ul className="list-group mt-3">
          {filteredLogs.map((log, index) => (
            <li 
              key={index}
              className="list-group-item d-flex justify-content-between align-items-center"
            >
              <span>{log.text}</span>
              <small className="text-muted">{log.time}</small>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
