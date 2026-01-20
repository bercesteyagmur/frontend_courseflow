import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import useCourseDetails from "../hooks/useCourseDetails";
import LessonList from "../components/LessonList";
import { ReportModal } from "../components/ReportModal";
import API from "../api/API";

const CourseDetails = () => {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const { course, loading, error } = useCourseDetails(courseId);

  const [showReport, setShowReport] = useState(false);

  const handleViewLesson = (lessonId) => {
    navigate(`/student/courses/${courseId}/lessons/${lessonId}`);
  };

  const handleReportSubmit = (data) => {
      const payload = {
    ...data,
    courseId: courseId,
  };
    try {
      API.post("report/create", payload);
    } catch (error) {
      console.error("Error loading course:", error);
    }
  };

  return (
    <>
      <ReportModal
        show={showReport}
        onClose={() => setShowReport(false)}
        courseName={course?.courseName}
        onSubmit={handleReportSubmit}
      />

      <main className="py-4">
        <div className="container">
          <div className="mb-3 d-flex flex-wrap gap-3 align-items-center">
            <button
              type="button"
              className="btn btn-link p-0"
              onClick={() => navigate("/dashboard/student")}
            >
              ← Back to dashboard
            </button>

            <button
              type="button"
              className="btn btn-link p-0"
              onClick={() => navigate("/student/courses")}
            >
              Back to all courses
            </button>

            <button
              className="btn btn-danger ms-auto"
              onClick={() => setShowReport(true)}
            >
              Report
            </button>
          </div>

          {loading && <div className="alert alert-info">Loading course...</div>}

          {!loading && error && (
            <div className="alert alert-danger">{error}</div>
          )}

          {!loading && course && (
            <div className="card shadow-sm">
              <div className="card-body">
                <h1 className="h4 mb-2">{course.courseName}</h1>
                <p className="text-muted mb-3">{course.courseDescription}</p>

                <h2 className="h5 mb-3">Lessons</h2>

                <LessonList
                  lessons={course.lessons || []}
                  onViewLesson={handleViewLesson}
                />
              </div>
            </div>
          )}
        </div>
      </main>
    </>
  );
};

export default CourseDetails;
