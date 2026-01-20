import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Modal, Button, Toast } from "react-bootstrap";
import useCourseDetails from "../hooks/useCourseDetails";
import LessonList from "../components/LessonList";
import { ReportModal } from "../components/ReportModal";
import API from "../api/API";
import useAuth from "../hooks/useAuth";
import useAxiosPrivate from "../hooks/useAxiosPrivate";
import { ToastContainer, toast } from 'react-toastify';

const CourseDetails = () => {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const { course, loading, error } = useCourseDetails(courseId);
  const { auth } = useAuth();
  const axiosPrivate = useAxiosPrivate();

  const [showReport, setShowReport] = useState(false);
  const [showSkillModal, setShowSkillModal] = useState(false);
  const [acquiredSkills, setAcquiredSkills] = useState([]);
  const [completing, setCompleting] = useState(false);

  // Determine the correct dashboard based on user role
  const getDashboardPath = () => {
    const role = auth?.role;
    if (role === "ROLE_TEACHER" || role === "ROLE_ADMIN") {
      return "/dashboard/teacher";
    }
    return "/dashboard/student";
  };

  const handleViewLesson = (lessonId) => {
    navigate(`/student/courses/${courseId}/lessons/${lessonId}`);
  };

const handleReportSubmit = async (data) => {
  const payload = {
    ...data,
    courseId: courseId,
  };

  try {
    await API.post("report/create", payload);

    toast.success(
      <div>
        <strong>Rapport sent!</strong>
        <p className="small mb-0">
          your report has been send.
        </p>
      </div>,
      {
        position: "top-right",
        autoClose: 4000,
      }
    );

    setShowReport(false);
  } catch (error) {
    console.error("Failed to create report:", error);

    toast.error(
      error.response?.data?.message || "Rapport verzenden mislukt",
      {
        position: "top-right",
      }
    );
  }
};

  const handleCompleteCourse = async () => {
    try {
      setCompleting(true);
      const response = await axiosPrivate.post(
        `/skills/acquisition/complete-course/${courseId}`
      );

      const { acquiredSkillIds, skillCount } = response.data;

      if (skillCount > 0) {
        // Get skill names from the course data
        const skillsAcquired =
          course?.skills?.filter((s) =>
            acquiredSkillIds.includes(s.skillId || s.id)
          ) || [];

        setAcquiredSkills(skillsAcquired);
        setShowSkillModal(true);
      } else {
        toast(
          "Course completed! You already have all the skills from this course."
        );
      }
    } catch (err) {
      console.error("Failed to complete course:", err);
      const errorMessage = err.response?.data?.message || "Failed to complete course";
      toast.error(errorMessage);
    } finally {
      setCompleting(false);
    }
  };

  const handleCloseSkillModal = () => {
    setShowSkillModal(false);
    setAcquiredSkills([]);
  };

  return (
    <>
      <ReportModal
        show={showReport}
        onClose={() => setShowReport(false)}
        courseName={course?.courseName}
        onSubmit={handleReportSubmit}
      />

      {/* Skill Acquired Modal */}
      <Modal show={showSkillModal} onHide={handleCloseSkillModal} centered>
        <Modal.Header closeButton>
          <Modal.Title>🎉 Congratulations!</Modal.Title>
        </Modal.Header>
        <Modal.Body className="text-center">
          <div className="mb-3">
            <span style={{ fontSize: "4rem" }}>🏆</span>
          </div>
          <h5 className="mb-3">You've completed the course!</h5>
          <p className="text-muted mb-3">
            You acquired the following skill
            {acquiredSkills.length > 1 ? "s" : ""}:
          </p>
          <div className="d-flex flex-wrap justify-content-center gap-2">
            {acquiredSkills.map((skill) => (
              <span
                key={skill.skillId || skill.id}
                className="badge bg-success fs-6 py-2 px-3"
              >
                ✨ {skill.skillName}
              </span>
            ))}
          </div>
        </Modal.Body>
        <Modal.Footer className="justify-content-center">
          <Button variant="primary" onClick={handleCloseSkillModal}>
            Awesome!
          </Button>
          <Button
            variant="outline-secondary"
            onClick={() => {
              handleCloseSkillModal();
              navigate("/skills/graph");
            }}
          >
            View Learning Path
          </Button>
        </Modal.Footer>
      </Modal>

      
      <main className="py-4">
        <ToastContainer/>
        <div className="container">
          <div className="mb-3 d-flex flex-wrap gap-3 align-items-center">
            <button
              type="button"
              className="btn btn-link p-0"
              onClick={() => navigate(getDashboardPath())}
            >
              ← Back to dashboard
            </button>

            <button
              type="button"
              className="btn btn-link p-0"
              onClick={() => navigate("/courses/all")}
            >
              Back to all courses
            </button>

            <button
              type="button"
              className="btn btn-danger ms-auto"
              onClick={() => setShowReport(true)}
            >
              Report
            </button>
          </div>

          {loading && <div className="alert alert-info">Loading course...</div>}

          {!loading && error && <div className="alert alert-danger">{error}</div>}

          {!loading && course && (
            <div className="card shadow-sm">
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-start flex-wrap gap-2">
                  <div>
                    <h1 className="h4 mb-2">{course.courseName}</h1>
                    <p className="text-muted mb-3">{course.courseDescription}</p>
                  </div>

                  {/* Complete Course Button */}
                  <button
                    type="button"
                    className="btn btn-success"
                    onClick={handleCompleteCourse}
                    disabled={completing}
                  >
                    {completing ? (
                      <>
                        <span
                          className="spinner-border spinner-border-sm me-2"
                          role="status"
                          aria-hidden="true"
                        ></span>
                        Completing...
                      </>
                    ) : (
                      <>🎓 Complete Course</>
                    )}
                  </button>
                </div>

                {/* Show skills that can be earned */}
                {Array.isArray(course.skills) && course.skills.length > 0 && (
                  <div className="mb-3">
                    <strong>Skills you'll earn: </strong>
                    {course.skills.map((s) => (
                      <span
                        key={s.id ?? s.skillId ?? s.skillName}
                        className="badge bg-info text-dark me-1 mb-1"
                      >
                        {s.skillName}
                      </span>
                    ))}
                  </div>
                )}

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
