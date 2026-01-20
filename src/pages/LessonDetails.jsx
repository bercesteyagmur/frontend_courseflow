import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import useLessonDetails from "../hooks/useLessonDetails";
import LessonContentRenderer from "../components/LessonContentRenderer";
import useAuth from "../hooks/useAuth";

const LessonDetails = () => {
    const { courseId, lessonId } = useParams();
    const navigate = useNavigate();
    const { lesson, loading, error } = useLessonDetails(courseId, lessonId);
    const { auth } = useAuth();

    // Determine the correct dashboard based on user role
    const getDashboardPath = () => {
        const role = auth?.role;
        if (role === "ROLE_TEACHER" || role === "ROLE_ADMIN") {
            return "/dashboard/teacher";
        }
        return "/dashboard/student";
    };

    return (
        <main className="py-4">
            <div className="container">
                <div className="mb-3 d-flex flex-wrap gap-3">
                    <div className="mb-3 d-flex flex-wrap gap-3">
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
                            onClick={() => navigate(`/student/courses/${courseId}`)}
                        >
                            Back to course
                        </button>

                        <button
                            type="button"
                            className="btn btn-link p-0"
                            onClick={() => navigate("/courses/all")}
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
                        </div>
                    </article>
                )}
            </div>
        </main>
    );
};

export default LessonDetails;