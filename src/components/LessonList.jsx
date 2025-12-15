import React from "react";

const LessonList = ({ lessons, onViewLesson, variant = "inline" }) => {
  if (!Array.isArray(lessons) || lessons.length === 0) {
    return (
      <p className="text-muted mb-0">
        No lessons defined for this course yet.
      </p>
    );
  }

  if (variant === "list") {
    // list-group style (course detail page)
    return (
      <ul className="list-group">
        {lessons.map((lesson) => {
          const id = lesson.id ?? lesson.lessonId;
          const name = lesson.lessonName ?? lesson.name;
          const description =
            lesson.lessonDescription ?? lesson.description ?? "";

          return (
            <li
              key={id}
              className="list-group-item d-flex justify-content-between align-items-start flex-wrap"
            >
              <div className="me-3">
                <div className="fw-semibold">{name}</div>
                <div className="text-muted small">{description}</div>
              </div>

              {onViewLesson && (
                <button
                  type="button"
                  className="btn btn-outline-primary btn-sm mt-2 mt-md-0"
                  onClick={() => onViewLesson(id)}
                >
                  View lesson
                </button>
              )}
            </li>
          );
        })}
      </ul>
    );
  }

  // "inline" variant (on the cards in the course list)
  return (
    <div className="mt-3 pt-3 border-top">
      {lessons.map((lesson) => {
        const id = lesson.id ?? lesson.lessonId;
        const name = lesson.lessonName ?? lesson.name;
        const description =
          lesson.lessonDescription ?? lesson.description ?? "";

        return (
          <div
            key={id}
            className="d-flex justify-content-between align-items-start mb-3 flex-wrap"
          >
            <div className="me-3">
              <h3 className="h6 mb-1">{name}</h3>
              <p className="mb-1 small text-muted">{description}</p>
            </div>
            {onViewLesson && (
              <button
                type="button"
                className="btn btn-outline-primary btn-sm mt-2 mt-md-0"
                onClick={() => onViewLesson(id)}
              >
                View lesson
              </button>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default LessonList;