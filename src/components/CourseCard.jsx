import React from "react";
import LessonList from "./LessonList";

const CourseCard = ({
    course,
    isExpanded,
    onToggleExpand,
    onGoToCourse,
    onEnrollInCourse,
    onViewLesson,
    isEnrolled,
}) => {
    const courseName = course.courseName ?? course.name;
    const courseDescription =
        course.courseDescription ?? course.description ?? "";
    const ownerName = course.ownerName;
    const ownerId = course.ownerId;

    return (
        <div className="card shadow-sm">
            <div className="card-body">
                <div className="d-flex justify-content-between align-items-start flex-wrap gap-3">
                    <div className="flex-grow-1">
                        <h2 className="h5 card-title mb-1">{courseName}</h2>
                        <p className="card-text text-muted mb-2">{courseDescription}</p>

                        <div className="mb-2">
                            {ownerName && (
                                <span className="badge bg-light text-dark me-2">
                                    Teacher: {ownerName}
                                </span>
                            )}
                            {!ownerName && ownerId != null && (
                                <span className="badge bg-light text-dark me-2">
                                    Owner ID: {ownerId}
                                </span>
                            )}

                            {Array.isArray(course.skills) &&
                                course.skills.length > 0 &&
                                course.skills.map((s) => (
                                    <span
                                        key={s.id ?? s.skillId ?? s.skillName}
                                        className="badge bg-secondary text-light me-1 mb-1"
                                    >
                                        {s.skillName}
                                    </span>
                                ))}
                        </div>
                    </div>

                    <div className="d-flex flex-column align-items-end gap-2">
                        <button
                            type="button"
                            className="btn btn-outline-secondary btn-sm"
                            onClick={onToggleExpand}
                        >
                            {isExpanded ? "Hide lessons" : "Show lessons"}
                        </button>
                        <button
                            type="button"
                            className="btn btn-primary btn-sm"
                            onClick={() => {
                                if (course.public) {
                                    onGoToCourse();
                                } else {
                                    isEnrolled ? onGoToCourse() : onEnrollInCourse();
                                }
                            }}
                        >
                            {course.public ? "Go to course" : isEnrolled ? "Go to course" : "Enroll in course"}

                        </button>

                    </div>
                </div>

                {isExpanded && (
                    <LessonList
                        lessons={course.lessons || []}
                        onViewLesson={onViewLesson}
                        variant="inline"
                    />
                )}
            </div>
        </div>
    );
};

export default CourseCard;