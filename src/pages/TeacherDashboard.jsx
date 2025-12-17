import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { useAuth } from "../hooks/useAuth";
import { getTeacherDashboardData } from "../api/dashboardService";
import StatCard from "../components/dashboard/StatCard";
import LessonCard from "../components/dashboard/LessonCard";
import TeacherTestManagement from "../components/dashboard/TeacherTestManagement";
import {
  CreateQuestionModal,
  CreateTestModal,
} from "../components/tests";

export default function TeacherDashboard() {
  const { auth } = useAuth();
  const [data, setData] = useState(null);
  const [state, setState] = useState({ loading: true, error: null });
  const navigate = useNavigate();
  const [showCreateQuestionModal, setShowCreateQuestionModal] = useState(false);
  const [showCreateTestModal, setShowCreateTestModal] = useState(false);
  const [testRefreshKey, setTestRefreshKey] = useState(0);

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
        <div style={{ display: "flex", gap: "0.5rem" }}>
          <button
            type="button"
            className="btn btn-outline-primary"
            onClick={() => navigate("/teacher/lessons/new")}
          >
            Create lesson
          </button>

          <button
            type="button"
            className="btn btn-outline-primary"
            onClick={() => navigate("/teacher/my-courses")}
            >
            My Courses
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
            onClick={() => setShowCreateQuestionModal(true)}
          >
            Create question (for tests)
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => setShowCreateTestModal(true)}
          >
            Create short test
          </button>
        </div>
      </div>

      <div className="grid grid-3" style={{ marginTop: "1rem" }}>
        <StatCard value={data.stats.courses} label="Courses created" />
        <StatCard value={data.stats.lessons} label="Estimated lessons" />
      </div>

      <TeacherTestManagement key={testRefreshKey} />

      <CreateQuestionModal
        isOpen={showCreateQuestionModal}
        onClose={() => setShowCreateQuestionModal(false)}
        onQuestionCreated={() => {
          setShowCreateQuestionModal(false);
        }}
      />

      <CreateTestModal
        isOpen={showCreateTestModal}
        onClose={() => setShowCreateTestModal(false)}
        onTestCreated={() => {
          setShowCreateTestModal(false);
          setTestRefreshKey((prev) => prev + 1);
        }}
      />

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
