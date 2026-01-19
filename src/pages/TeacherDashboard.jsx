import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { getTeacherDashboardData } from "../api/dashboardService";
import StatCard from "../components/dashboard/StatCard";
import LessonCard from "../components/dashboard/LessonCard";
import TeacherTestManagement from "../components/dashboard/TeacherTestManagement";
import DashboardButton from "../components/dashboard/DashboardButton";
import {
  CreateQuestionModal,
  CreateTestModal,
} from "../components/tests";
import { 
  FiSettings, 
  FiBook, 
  FiBookOpen, 
  FiFileText, 
  FiHelpCircle, 
  FiCheckSquare,
  FiClock,
  FiAlertTriangle,
  FiPlusCircle
} from "react-icons/fi";

export default function TeacherDashboard() {
  const { auth } = useAuth();
  const [data, setData] = useState(null);
  const [state, setState] = useState({ loading: true, error: null });
  const [showCreateQuestionModal, setShowCreateQuestionModal] = useState(false);
  const [showCreateTestModal, setShowCreateTestModal] = useState(false);
  const [testRefreshKey, setTestRefreshKey] = useState(0);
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
        <div className="alert alert-warning mb-4" role="alert">
          <div className="d-flex align-items-center justify-content-between">
            <div>
              <h6 className="alert-heading mb-1">
                <FiAlertTriangle className="me-2" />
                You have {suspendedCount} suspended course{suspendedCount > 1 ? 's' : ''}
              </h6>
              <p className="mb-0 small">
                View details and moderation messages in your course management.
              </p>
            </div>
            <button 
              className="btn btn-warning btn-sm"
              onClick={() => navigate("/teacher/courses/management")}
            >
              View Details
            </button>
          </div>
        </div>
      )}

      {/* Header Section */}
      <div className="mb-4">
        <h1 className="mb-3">Welcome, {data.user.firstName}</h1>
        
        {/* Quick Actions - Organized by Category */}
        <div className="row g-3">
          {/* Course Management Section */}
          <div className="col-12 col-lg-6">
            <div className="card border-0 shadow-sm h-100">
              <div className="card-body">
                <h6 className="text-muted mb-3">
                  <FiBook className="me-2" />
                  Course Management
                </h6>
                <div className="d-flex flex-wrap gap-2">
                  <DashboardButton 
                    to="/teacher/courses/management"
                    icon={<FiSettings />}
                    variant="primary"
                  >
                    Manage Courses
                  </DashboardButton>
                  <DashboardButton 
                    to="/teacher/my-courses"
                    icon={<FiBook />}
                    variant="primary"
                  >
                    My Courses
                  </DashboardButton>
                </div>
              </div>
            </div>
          </div>

          {/* Content Creation Section */}
          <div className="col-12 col-lg-6">
            <div className="card border-0 shadow-sm h-100">
              <div className="card-body">
                <h6 className="text-muted mb-3">
                  <FiPlusCircle className="me-2" />
                  Create Content
                </h6>
                <div className="d-flex flex-wrap gap-2">
                  <DashboardButton 
                    to="/teacher/course/new"
                    icon={<FiBookOpen />}
                    variant="success"
                  >
                    New Course
                  </DashboardButton>
                  <DashboardButton 
                    to="/teacher/lessons/new"
                    icon={<FiFileText />}
                    variant="success"
                  >
                    New Lesson
                  </DashboardButton>
                  <DashboardButton 
                    onClick={() => setShowCreateQuestionModal(true)}
                    icon={<FiHelpCircle />}
                    variant="info"
                  >
                    New Question
                  </DashboardButton>
                  <DashboardButton 
                    onClick={() => setShowCreateTestModal(true)}
                    icon={<FiCheckSquare />}
                    variant="info"
                  >
                    New Test
                  </DashboardButton>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="row g-3 mb-4">
        <div className="col-12 col-md-6">
          <StatCard value={data.stats.courses} label="Courses created" />
        </div>
        <div className="col-12 col-md-6">
          <StatCard value={data.stats.lessons} label="Estimated lessons" />
        </div>
      </div>

      {/* Test Management */}
      <TeacherTestManagement key={testRefreshKey} />

      {/* Modals */}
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

      {/* Recent Courses Section */}
      <section className="mt-4 mb-5">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h3 className="mb-0">
            <FiClock className="me-2" />
            Recent Courses
          </h3>
        </div>

        {data.recentLessons?.length ? (
          <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-3">
            {data.recentLessons.map((l) => (
              <div key={l.id} className="col">
                <LessonCard
                  title={l.title}
                  imageUrl={l.imageUrl}
                  meta={l.meta}
                  actionText="Edit"
                  onAction={() => {
                    alert(`Edit ${l.title} (wire route later)`);
                  }}
                />
              </div>
            ))}
          </div>
        ) : (
          <div className="alert alert-light" role="alert">
            <FiAlertTriangle className="me-2" />
            You haven't created any courses yet. Create your first course to get started.
          </div>
        )}
      </section>
    </main>
  );
}