import React, { useMemo } from "react";
import { useParams, useNavigate } from "react-router-dom";
import useLessonDetails from "../hooks/useLessonDetails";
import useCourseDetails from "../hooks/useCourseDetails";
import LessonContentRenderer from "../components/LessonContentRenderer";

const LessonDetails = () => {
    const { courseId, lessonId } = useParams();
    const navigate = useNavigate();
    const { lesson, loading, error } = useLessonDetails(courseId, lessonId);

    const { course } = useCourseDetails(courseId);

    const lessonNav = useMemo(() => {
        const lessons = Array.isArray(course?.lessons) ? course.lessons : [];
        const ids = lessons
            .map((l) => l?.id ?? l?.lessonId)
            .filter((v) => v !== undefined && v !== null)
            .map((v) => String(v));

        const currentId = String(lessonId ?? "");
        const currentIndex = ids.findIndex((id) => id === currentId);

        const prevId = currentIndex > 0 ? ids[currentIndex - 1] : null;
        const nextId = currentIndex >= 0 && currentIndex < ids.length - 1 ? ids[currentIndex + 1] : null;
        const isLast = currentIndex >= 0 && currentIndex === ids.length - 1;

        return { prevId, nextId, isLast, hasSequence: ids.length > 0 && currentIndex >= 0 };
    }, [course?.lessons, lessonId]);

    return (
        <main className="py-4">
            <div className="container">
                <div className="mb-3 d-flex flex-wrap gap-3">
                    <div className="mb-3 d-flex flex-wrap gap-3">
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
                            onClick={() => navigate(`/student/courses/${courseId}`)}
                        >
                            Back to course
                        </button>

                        <button
                            type="button"
                            className="btn btn-link p-0"
                            onClick={() => navigate("/student/courses")}
                        >
                            Back to all courses
                        </button>
                    </div>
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
                            {lesson.courseName && (
                                <p className="text-muted mb-1">
                                    Course: {lesson.courseName} (ID: {lesson.courseId})
                                </p>
                            )}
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

                            {/* Lesson navigation */}
                            {lessonNav.hasSequence && (
                                <div className="d-flex justify-content-between align-items-center mt-4 flex-wrap gap-2">
                                    <button
                                        type="button"
                                        className="btn btn-outline-secondary"
                                        disabled={!lessonNav.prevId}
                                        onClick={() => {
                                            if (!lessonNav.prevId) return;
                                            navigate(`/student/courses/${courseId}/lessons/${lessonNav.prevId}`);
                                        }}
                                    >
                                        Previous lesson
                                    </button>

                                    {lessonNav.isLast ? (
                                        <button
                                            type="button"
                                            className="btn btn-success"
                                            onClick={() => navigate(`/student/courses/${courseId}`)}
                                        >
                                            Complete course
                                        </button>
                                    ) : (
                                        <button
                                            type="button"
                                            className="btn btn-primary"
                                            disabled={!lessonNav.nextId}
                                            onClick={() => {
                                                if (!lessonNav.nextId) return;
                                                navigate(`/student/courses/${courseId}/lessons/${lessonNav.nextId}`);
                                            }}
                                        >
                                            Next lesson
                                        </button>
                                    )}
                                </div>
                            )}
                        </div>
                    </article>
                )}
            </div>
        </main>
    );
};

export default LessonDetails;