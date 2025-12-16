import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import LessonContentRenderer from "../components/LessonContentRenderer";
import useLessonDetails from "../hooks/useLessonDetails";

const TeacherLessonDetails = () => {
  const { courseId, lessonId } = useParams();
  const navigate = useNavigate();

  const { lesson, loading, error } = useLessonDetails(courseId, lessonId, {
    forbiddenMessage: "You are not authorized to view this lesson.",
  });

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
            onClick={() => navigate(`/teacher/courses/${courseId}`)}
          >
            Back to course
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
            Loading lesson...
          </div>
        )}

        {!loading && error && (
          <div className="alert alert-danger" role="alert">
            {error}
          </div>
        )}

        {!loading && !error && lesson && (
          <article className="card shadow-sm">
            <div className="card-body">
              <h1 className="h4 mb-2">{lesson.lessonName}</h1>
              <p className="text-muted mb-3">{lesson.lessonDescription}</p>

              <div className="border rounded p-3 bg-light">
                {lesson.lessonContent ? (
                  <LessonContentRenderer lessonContent={lesson.lessonContent} />
                ) : (
                  <p className="text-muted mb-0">
                    No content defined for this lesson yet.
                  </p>
                )}
              </div>

              <div className="d-flex justify-content-end gap-2 mt-3">
                <button
                  type="button"
                  className="btn btn-outline-secondary btn-sm"
                  onClick={() =>
                    navigate(`/teacher/courses/${courseId}/lessons/${lessonId}/edit`)
                  }
                >
                  Edit lesson
                </button>
              </div>
            </div>
          </article>
        )}
      </div>
    </main>
  );
};

export default TeacherLessonDetails;
