import { useState, useEffect  } from "react";
import MiniChart from "./MiniChart";
import { getUserStats, getCourseStats } from "../../api/adminStatsApi";

export default function AdminCards({ title, type, preview }) {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("-");
  const [chartData, setChartData] = useState([]);

  useEffect(function () {
    async function loadStats() {
      let data = [];

      if (type == "users") {
        data = await getUserStats();
      }

      if (type == "courses") {
        data = await getCourseStats();
      }

      setChartData(data);

 
      let total = 0;
      for (let i = 0; i < data.length; i++) {
        total += data[i].value;
      }
      setValue(total);
    }

    if (type) {
      loadStats();
    }
  }, [type]);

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
