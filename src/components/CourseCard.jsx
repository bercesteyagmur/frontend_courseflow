import React from "react";
import { Alert, Badge } from "react-bootstrap";
import LessonList from "./LessonList";

const CourseCard = ({
    course,
    isExpanded,
    onToggleExpand,
    onGoToCourse,
    onViewLesson,
    onEditLesson,
    isEnrolled,
    primaryButtonText,
    onPrimaryAction,
    showPrimaryAction = true,
    extraActions = [],
    showOwner = true,
}) => {
    const courseName = course.courseName ?? course.name;
    const courseDescription =
        course.courseDescription ?? course.description ?? "";
    const ownerName = course.ownerName;
    const ownerId = course.ownerId;

    const resolvedPrimaryText =
        primaryButtonText ?? (isEnrolled ? "Go to course" : "Enroll in course");
    const resolvedPrimaryAction = onPrimaryAction ?? onGoToCourse;

    return (
        <div className="card shadow-sm">
            <div className="card-body">
                <div className="d-flex justify-content-between align-items-start flex-wrap gap-3">
                    <div className="flex-grow-1">
                        <h2 className="h5 card-title mb-1">{courseName}</h2>
                        <p className="card-text text-muted mb-2">{courseDescription}</p>

                        <div className="mb-2">
                            {showOwner && ownerName && (
                                <span className="badge bg-light text-dark me-2">
                                    Teacher: {ownerName}
                                </span>
                            )}
                            {showOwner && !ownerName && ownerId != null && (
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
                        {showPrimaryAction && (
                            <button
                                type="button"
                                className="btn btn-primary btn-sm"
                                onClick={resolvedPrimaryAction}
                                disabled={!resolvedPrimaryAction}
                            >
                                {resolvedPrimaryText}
                            </button>
                        )}

                        {Array.isArray(extraActions) &&
                            extraActions
                                .filter(Boolean)
                                .map((a) => (
                                    <button
                                        key={a.key ?? a.label}
                                        type="button"
                                        className={
                                            a.className ?? "btn btn-outline-primary btn-sm"
                                        }
                                        onClick={a.onClick}
                                        disabled={!a.onClick}
                                    >
                                        {a.label}
                                    </button>
                                ))}
                    </div>
                </div>

                {isExpanded && (
                    <LessonList
                        lessons={course.lessons || []}
                        onViewLesson={onViewLesson}
                        onEditLesson={onEditLesson}
                        variant="inline"
                    />
                )}
            </div>
        </div>
    );
};

export default CourseCard;
