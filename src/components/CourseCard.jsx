import React from "react";
import { Alert, Badge } from "react-bootstrap";
import LessonList from "./LessonList";
import { FiChevronDown, FiChevronUp, FiUser, FiTag } from "react-icons/fi";

const isValidHttpsImageUrl = (url) => {
    if (!url) return false;
    return /^https:\/\/.+\.(png|jpe?g)(\?.*)?$/i.test(String(url).trim());
};

const CourseCard = ({
    course,
    isExpanded,
    onToggleExpand,
    onGoToCourse,
    onViewLesson,
    onEditLesson,
    onEnrollInCourse,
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
    const courseImageUrl = course.courseImageUrl;
    const showCourseImage = isValidHttpsImageUrl(courseImageUrl);
    const ownerId = course.ownerId;

    const resolvedPrimaryText =
        primaryButtonText ?? (isEnrolled ? "Go to course" : "Enroll in course");
    const resolvedPrimaryAction = onPrimaryAction ?? onGoToCourse ?? onEnrollInCourse;

    const lessonsCount = Array.isArray(course.lessons) ? course.lessons.length : 0;

    return (
<<<<<<< HEAD
        <div 
            className="card border-0 shadow-sm" 
            style={{ 
                transition: 'all 0.2s ease-in-out',
                borderRadius: '12px',
                overflow: 'hidden'
            }}
        >
            <div className="card-body p-4">
=======
        <div className="card shadow-sm">
            {showCourseImage && (
                <img
                    src={courseImageUrl}
                    alt={courseName ? `${courseName} cover` : "Course cover"}
                    style={{ width: "100%", height: 180, objectFit: "cover", borderTopLeftRadius: 6, borderTopRightRadius: 6 }}
                    onError={(e) => { e.currentTarget.style.display = "none"; }}
                />
            )}
            <div className="card-body">
>>>>>>> fafe219 (course creation with images)
                <div className="d-flex justify-content-between align-items-start flex-wrap gap-3">
                    <div className="flex-grow-1">
                        {/* Course Title */}
                        <h2 className="h4 card-title mb-2" style={{ fontWeight: '600' }}>
                            {courseName}
                        </h2>

                        {/* Course Description */}
                        <p className="card-text text-muted mb-3" style={{ lineHeight: '1.6' }}>
                            {courseDescription}
                        </p>

                        {/* Meta Information */}
                        <div className="d-flex flex-wrap align-items-center gap-2 mb-3">
                            {/* Owner/Teacher Badge */}
                            {showOwner && ownerName && (
                                <span 
                                    className="badge bg-light text-dark d-inline-flex align-items-center gap-1"
                                    style={{ 
                                        padding: '6px 12px', 
                                        fontWeight: '500',
                                        fontSize: '0.875rem'
                                    }}
                                >
                                    <FiUser size={14} />
                                    {ownerName}
                                </span>
                            )}
                            {showOwner && !ownerName && ownerId != null && (
                                <span 
                                    className="badge bg-light text-dark d-inline-flex align-items-center gap-1"
                                    style={{ 
                                        padding: '6px 12px', 
                                        fontWeight: '500',
                                        fontSize: '0.875rem'
                                    }}
                                >
                                    <FiUser size={14} />
                                    ID: {ownerId}
                                </span>
                            )}

                            {/* Lessons Count */}
                            {lessonsCount > 0 && (
                                <span 
                                    className="badge bg-primary bg-opacity-10 text-primary"
                                    style={{ 
                                        padding: '6px 12px', 
                                        fontWeight: '500',
                                        fontSize: '0.875rem'
                                    }}
                                >
                                    {lessonsCount} {lessonsCount === 1 ? 'Lesson' : 'Lessons'}
                                </span>
                            )}
                        </div>

                        {/* Skills Tags */}
                        {Array.isArray(course.skills) && course.skills.length > 0 && (
                            <div className="d-flex flex-wrap gap-2">
                                {course.skills.map((s) => (
                                    <span
                                        key={s.id ?? s.skillId ?? s.skillName}
                                        className="badge bg-secondary bg-opacity-75 text-white d-inline-flex align-items-center gap-1"
                                        style={{ 
                                            padding: '4px 10px',
                                            fontWeight: '500',
                                            fontSize: '0.8rem'
                                        }}
                                    >
                                        <FiTag size={12} />
                                        {s.skillName}
                                    </span>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Action Buttons */}
                    <div className="d-flex flex-column gap-2" style={{ minWidth: '140px' }}>
                        <button
                            type="button"
                            className="btn btn-outline-secondary d-flex align-items-center justify-content-center gap-2"
                            onClick={onToggleExpand}
                            style={{ 
                                borderRadius: '8px',
                                fontWeight: '500',
                                transition: 'all 0.2s ease-in-out'
                            }}
                        >
                            {isExpanded ? (
                                <>
                                    <FiChevronUp size={16} />
                                    Hide Lessons
                                </>
                            ) : (
                                <>
                                    <FiChevronDown size={16} />
                                    Show Lessons
                                </>
                            )}
                        </button>

                        {showPrimaryAction && (
                            <button
                                type="button"
                                className="btn btn-primary"
                                onClick={resolvedPrimaryAction}
                                disabled={!resolvedPrimaryAction}
                                style={{ 
                                    borderRadius: '8px',
                                    fontWeight: '500',
                                    transition: 'all 0.2s ease-in-out'
                                }}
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
                                            a.className ?? "btn btn-outline-primary"
                                        }
                                        onClick={a.onClick}
                                        disabled={!a.onClick}
                                        style={{ 
                                            borderRadius: '8px',
                                            fontWeight: '500',
                                            transition: 'all 0.2s ease-in-out'
                                        }}
                                    >
                                        {a.label}
                                    </button>
                                ))}
                    </div>
                </div>

                {/* Expanded Lessons Section */}
                {isExpanded && (
                    <div 
                        className="mt-4 pt-4" 
                        style={{ 
                            borderTop: '1px solid #e9ecef'
                        }}
                    >
                        <LessonList
                            lessons={course.lessons || []}
                            onViewLesson={onViewLesson}
                            onEditLesson={onEditLesson}
                            variant="inline"
                        />
                    </div>
                )}
            </div>
        </div>
    );
};

export default CourseCard;