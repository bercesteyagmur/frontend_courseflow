import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getActiveUsersCountLast7Days } from "../../api/adminUserApi";

export default function ActiveUsersCard() {
  const [value, setValue] = useState("-");
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(function () {
    async function load() {
      try {
        const count = await getActiveUsersCountLast7Days();
        setValue(count);
      } catch (err) {
        console.error("Failed to load active users count", err);
        setValue("-");
      } finally {
        setLoading(false);
      }
    }

    load();
  }, []);

  function handleClick() {
    navigate("/admin/active-users");
  }

  return (
    <div className="col-md-4 mb-3">
      <div
        className="card shadow-sm"
        style={{ cursor: "pointer" }}
        onClick={handleClick}
      >
        <div className="card-body text-center">
          <h5>Active Users (Last 7 Days)</h5>
          <p className="display-6">
            {loading ? "…" : value}
          </p>
          <p className="text-muted mb-0">
            Click to see the list
          </p>
        </div>
      </div>
    </div>
  );
}
