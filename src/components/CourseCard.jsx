import React from "react";
import { Alert, Badge } from "react-bootstrap";

const CourseCard = ({
  course,
  isExpanded,
  isEnrolled,
  onToggleExpand,
  onGoToCourse,
  onEnrollInCourse,
  onViewLesson,
  isSuspended = false,
  suspendedUntil = null,
}) => {
  const courseId = course.courseId ?? course.id;
  const hasLessons = Array.isArray(course.lessons) && course.lessons.length > 0;

  const formatSuspensionDate = (dateString) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <div className="card shadow-sm h-100">
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-start mb-2">
          <div className="flex-grow-1">
            <h5 className="card-title mb-1">
              {course.title || `Course ${courseId}`}
              {isSuspended && (
                <Badge bg="danger" className="ms-2">
                  Suspended
                </Badge>
              )}
            </h5>
            <p className="text-muted small mb-2">
              {course.description || "No description available"}
            </p>
          </div>
          {course.public && (
            <span className="badge bg-success ms-2">Public</span>
          )}
        </div>

        {/* Suspension Alert */}
        {isSuspended && suspendedUntil && (
          <Alert variant="danger" className="mb-3">
            <div className="d-flex align-items-center">
              <i className="bi bi-exclamation-triangle-fill me-2"></i>
              <div>
                <strong>This course is temporarily suspended</strong>
                <div className="small mt-1">
                  Access will be restored on{" "}
                  <strong>{formatSuspensionDate(suspendedUntil)}</strong>
                </div>
              </div>
            </div>
          </Alert>
        )}

        <div className="d-flex gap-2 flex-wrap">
          {isEnrolled ? (
            <button
              className="btn btn-primary btn-sm"
              onClick={onGoToCourse}
              disabled={isSuspended}
            >
              {isSuspended ? "Access Suspended" : "Go to Course"}
            </button>
          ) : (
            <button
              className="btn btn-outline-primary btn-sm"
              onClick={onEnrollInCourse}
              disabled={isSuspended}
            >
              {isSuspended ? "Enrollment Unavailable" : "Enroll"}
            </button>
          )}

          {hasLessons && (
            <button
              className="btn btn-outline-secondary btn-sm"
              onClick={onToggleExpand}
            >
              {isExpanded ? "Hide" : "Show"} Lessons
            </button>
          )}
        </div>

        {/* Lessons List */}
        {isExpanded && hasLessons && (
          <div className="mt-3 border-top pt-3">
            <h6 className="mb-2">Lessons:</h6>
            <ul className="list-group list-group-flush">
              {course.lessons.map((lesson) => (
                <li
                  key={lesson.lessonId ?? lesson.id}
                  className="list-group-item d-flex justify-content-between align-items-center px-0"
                >
                  <span className="small">
                    {lesson.title || `Lesson ${lesson.lessonId ?? lesson.id}`}
                  </span>
                  {isEnrolled && (
                    <button
                      className="btn btn-sm btn-link"
                      onClick={() => onViewLesson(lesson.lessonId ?? lesson.id)}
                      disabled={isSuspended}
                    >
                      {isSuspended ? "Unavailable" : "View"}
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </div>
        )}

        {isExpanded && !hasLessons && (
          <div className="mt-3 border-top pt-3">
            <p className="text-muted small mb-0">No lessons available yet.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CourseCard;
