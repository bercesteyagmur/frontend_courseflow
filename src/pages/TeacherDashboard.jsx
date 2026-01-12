import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Alert, Button } from "react-bootstrap";

import { useAuth } from "../hooks/useAuth";
import { getTeacherDashboardData } from "../api/dashboardService";
import StatCard from "../components/dashboard/StatCard";
import LessonCard from "../components/dashboard/LessonCard";

export default function TeacherDashboard() {
  const { auth } = useAuth();
  const [data, setData] = useState(null);
  const [state, setState] = useState({ loading: true, error: null });
  const [suspendedCount, setSuspendedCount] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        setState({ loading: true, error: null });
        const d = await getTeacherDashboardData(auth?.accessToken);
        if (!alive) return;
        setData(d);
        
        // Fetch suspended course count
        try {
          const response = await fetch("/courses/teacher/management/courses", {
            headers: { Authorization: `Bearer ${auth?.accessToken}` }
          });
          const courses = await response.json();
          const suspended = courses.filter(c => c.status.isSuspended).length;
          setSuspendedCount(suspended);
        } catch (err) {
          console.error("Failed to fetch suspension status:", err);
        }
        
        setState({ loading: false, error: null });
      } catch (err) {
        if (!alive) return;
        setState({
          loading: false,
          error: err?.message || "Failed to load teacher dashboard",
        });
      }
    })();
    return () => {
      alive = false;
    };
  }, [auth?.accessToken]);

  if (state.loading) {
    return (
      <main className="container">
        <h1>Loading your dashboard…</h1>
        <p>Please wait a second.</p>
      </main>
    );
  }

  if (state.error) {
    return (
      <main className="container">
        <h1>Teacher Dashboard</h1>
        <p style={{ color: "crimson" }}>{state.error}</p>
      </main>
    );
  }

  if (!data) {
    return (
      <main className="container">
        <h1>Teacher Dashboard</h1>
        <p>No data available.</p>
      </main>
    );
  }

  return (
    <main className="container">
      {/* Suspension Alert */}
      {suspendedCount > 0 && (
        <Alert variant="warning" className="mb-4">
          <div className="d-flex align-items-center justify-content-between">
            <div>
              <Alert.Heading className="h6 mb-1">
                <i className="bi bi-exclamation-triangle-fill me-2"></i>
                You have {suspendedCount} suspended course{suspendedCount > 1 ? 's' : ''}
              </Alert.Heading>
              <p className="mb-0 small">
                View details and moderation messages in your course management.
              </p>
            </div>
            <Button 
              variant="warning" 
              size="sm"
              onClick={() => navigate("/teacher/courses/management")}
            >
              View Details
            </Button>
          </div>
        </Alert>
      )}

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "baseline",
          gap: "0.75rem",
          flexWrap: "wrap"
        }}
      >
        <div>
          <h1 style={{ margin: 0 }}>Welcome {data.user.firstName}</h1>
        </div>
        <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
          <button
            type="button"
            className="btn btn-outline-info"
            onClick={() => navigate("/teacher/courses/management")}
          >
            <i className="bi bi-list-check me-1"></i>
            Manage Courses
          </button>
          
          <button
            type="button"
            className="btn btn-outline-primary"
            onClick={() => navigate("/teacher/lessons/new")}
          >
            Create lesson
          </button>

          <button
            type="button"
            className="btn btn-primary"
            onClick={() => navigate("/teacher/course/new")}
          >
            Create course
          </button>

          <button
            type="button"
            className="btn btn-outline-secondary"
            onClick={() => navigate("/teacher/questions/new")}
          >
            Create question
          </button>
          
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => navigate("/teacher/tests/new")}
          >
            Create test
          </button>
        </div>
      </div>

      <div className="grid grid-3" style={{ marginTop: "1rem" }}>
        <StatCard value={data.stats.courses} label="Courses created" />
        <StatCard value={data.stats.lessons} label="Estimated lessons" />
      </div>

      <section style={{ marginTop: "1.25rem", marginBottom: "1.5rem" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <h3 style={{ margin: 0 }}>Recent Courses</h3>
        </div>

        {data.recentLessons?.length ? (
          <div className="grid grid-3" style={{ marginTop: "0.5rem" }}>
            {data.recentLessons.map((l) => (
              <LessonCard
                key={l.id}
                title={l.title}
                imageUrl={l.imageUrl}
                meta={l.meta}
                actionText="Edit"
                onAction={() => {
                  alert(`Edit ${l.title} (wire route later)`);
                }}
              />
            ))}
          </div>
        ) : (
          <p style={{ color: "#6b7280", marginTop: "0.5rem" }}>
            You haven't created any courses yet. Create your first course to get
            started.
          </p>
        )}
      </section>
    </main>
  );
}