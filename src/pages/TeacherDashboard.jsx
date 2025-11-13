import React, { useEffect, useState } from "react";
import { useAuth } from "../hooks/useAuth";
import { getTeacherDashboardData } from "../api/dashboardService";
import StatCard from "../components/dashboard/StatCard";
import LessonCard from "../components/dashboard/LessonCard";

export default function TeacherDashboard() {
  const { auth } = useAuth();
  const [data, setData] = useState(null);
  const [state, setState] = useState({ loading: true, error: null });

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        setState({ loading: true, error: null });
        const d = await getTeacherDashboardData(auth?.accessToken);
        if (!alive) return;
        setData(d);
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

  const onCreateCourse = () => {
    alert("Create Course clicked (wire route later)");
  };

  return (
    <main className="container">
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "baseline",
          gap: "0.75rem",
        }}
      >
        <div>
          <h1 style={{ margin: 0 }}>Welcome {data.user.firstName}</h1>
        </div>
        <button
          type="button"
          className="btn btn-primary btn-lg"
          style={{ fontWeight: 500, padding: "0.5rem 1.5rem" }}
          onClick={onCreateCourse}
        >
          Create new course
        </button>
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
            You haven’t created any courses yet. Create your first course to get
            started.
          </p>
        )}
      </section>
    </main>
  );
}
