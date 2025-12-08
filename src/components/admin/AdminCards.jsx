import { useState } from "react";
import MiniChart from "./MiniChart";

export default function AdminCards({ title, value, preview, chartData }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="col-md-4 mb-3">
      <div className="card shadow-sm" style={{ cursor: "pointer" }} onClick={() => setOpen(!open)}>
        
        <div className="card-body text-center">
          <h5>{title}</h5>
          <p className="display-6">{value}</p>

          {/* mini charts */}
          <MiniChart data={chartData} />
        </div>

        {open && (
          <div className="p-3 border-top" style={{ background: "#f8f9fa" }}>
            {preview}
          </div>
        )}
      </div>
    </div>
  );
}
