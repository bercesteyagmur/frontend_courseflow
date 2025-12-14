import React, { useEffect, useState } from "react";
import { useAuth } from "../hooks/useAuth";
import { getStudentDashboardData } from "../api/dashboardService";
import StatCard from "../components/dashboard/StatCard";
import ProgressBar from "../components/dashboard/ProgressBar";
import LessonCard from "../components/dashboard/LessonCard";
import AchievementBadge from "../components/dashboard/AchievementBadge";
import LeaderboardMini from "../components/dashboard/LeaderboardMini";
import { useNavigate } from "react-router-dom";

export default function StudentDashboard() {
  const { auth } = useAuth();
  const [data, setData] = useState(null);
  const [state, setState] = useState({ loading: true, error: null });
  const navigate = useNavigate();

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        setState({ loading: true, error: null });
        const d = await getStudentDashboardData(auth?.accessToken);
        if (!alive) return;
        setData(d);
        setState({ loading: false, error: null });
      } catch (err) {
        if (!alive) return;
        setState({
          loading: false,
          error: err?.message || "Failed to load dashboard",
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
        <h1>Student Dashboard</h1>
        <p style={{ color: "crimson" }}>{state.error}</p>
      </main>
    );
  }

  if (!data) {
    return (
      <main className="container">
        <h1>Student Dashboard</h1>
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
              <h1 style={{ margin: 0 }}>Welcome {data.user.firstName}</h1>

              <div className="d-flex gap-2">
                  <button
                      type="button"
                      className="btn btn-outline-primary"
                      onClick={() => navigate("/student/my-courses")}
                  >
                      My courses
                  </button>

                  <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => navigate("/student/courses")}
                  >
                      Explore courses
                  </button>
              </div>
          </div>

      <div className="grid grid-4" style={{ marginTop: "1rem" }}>
        <StatCard value={data.stats.lessonsCompleted} label="Lessons completed" />
        <StatCard value={data.stats.coursesEnrolled} label="Courses enrolled" />
        <StatCard value={data.stats.points} label="Points" />
        <StatCard value={data.stats.streak} label="Day streak" />
      </div>

      <section style={{ marginTop: "1.25rem" }}>
        <ProgressBar
          percent={data.weeklyGoalPercent}
          label={`${data.weeklyGoalCompleted}/${data.weeklyGoalTarget} lessons`}
          showPercent={false}
        />
      </section>

      <section style={{ marginTop: "1.25rem" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <h3 style={{ margin: 0 }}>Continue Learning</h3>
        </div>
        {data.continueLearning?.length ? (
          <div className="grid grid-3" style={{ marginTop: "0.5rem" }}>
            {data.continueLearning.map((l) => (
              <LessonCard
                key={l.id}
                title={l.title}
                imageUrl={l.imageUrl}
                meta={l.meta}
                footer={`${l.progressPct}%`}
                onAction={() => {}}
                actionText="Open"
              />
            ))}
          </div>
        ) : (
          <p style={{ color: "#6b7280", marginTop: "0.5rem" }}>
            You haven’t started any courses yet. Explore courses to begin.
          </p>
        )}
      </section>

      <section style={{ marginTop: "1.25rem" }}>
        <h3 style={{ margin: 0 }}>Recent Achievements</h3>
        {data.achievements?.length ? (
          <div className="grid grid-3" style={{ marginTop: "0.5rem" }}>
            {data.achievements.map((a) => (
              <AchievementBadge
                key={a.id}
                name={a.name}
                iconUrl={a.iconUrl}
                note={a.note}
              />
            ))}
          </div>
        ) : (
          <p style={{ color: "#6b7280", marginTop: "0.5rem" }}>
            No achievements yet. Keep learning to earn your first badge.
          </p>
        )}
      </section>

      <section style={{ marginTop: "1.25rem", marginBottom: "1.5rem" }}>
        <LeaderboardMini items={data.leaderboard} />
      </section>
    </main>
  );
}
