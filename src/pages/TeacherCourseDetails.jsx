import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import LessonList from "../components/LessonList";
import useTeacherCourseDetails from "../hooks/useTeacherCourseDetails";

const TeacherCourseDetails = () => {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const { course, loading, error } = useTeacherCourseDetails(courseId);

  return (
    <main className="py-4">
      <div className="container">
        <div className="mb-3 d-flex flex-wrap gap-3">
          <button
            type="button"
            className="btn btn-link p-0"
            onClick={() => navigate("/dashboard/teacher")}
          >
            ← Back to dashboard
          </button>

          <button
            type="button"
            className="btn btn-link p-0"
            onClick={() => navigate("/teacher/my-courses")}
          >
            Back to my courses
          </button>
        </div>

        {loading && (
          <div className="alert alert-info" role="alert">
            Loading course...
          </div>
        )}

        {!loading && error && (
          <div className="alert alert-danger" role="alert">
            {error}
          </div>
        )}

        {!loading && !error && course && (
          <div className="card shadow-sm">
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-start flex-wrap gap-2">
                <div>
                  <h1 className="h4 mb-2">{course.courseName}</h1>
                  <p className="text-muted mb-3">{course.courseDescription}</p>
                </div>

                <div className="d-flex gap-2">
                  <button
                    type="button"
                    className="btn btn-outline-primary btn-sm"
                    onClick={() => navigate(`/teacher/courses/${courseId}/edit`)}
                  >
                    Edit course
                  </button>
                </div>
              </div>

              {Array.isArray(course.skills) && course.skills.length > 0 && (
                <p className="mb-3">
                  <strong>Skills: </strong>
                  {course.skills.map((s) => (
                    <span
                      key={s.id ?? s.skillId ?? s.skillName}
                      className="badge bg-secondary text-light me-1 mb-1"
                    >
                      {s.skillName}
                    </span>
                  ))}
                </p>
              )}

              <h2 className="h5 mb-3">Lessons</h2>
              <LessonList
                lessons={course.lessons || []}
                variant="list"
                onViewLesson={(lessonId) =>
                  navigate(`/teacher/courses/${courseId}/lessons/${lessonId}`)
                }
                onEditLesson={(lessonId) =>
                  navigate(`/teacher/courses/${courseId}/lessons/${lessonId}/edit`)
                }
              />
            </div>
          </div>
        )}
      </div>
    </main>
  );
};

export default TeacherCourseDetails;
