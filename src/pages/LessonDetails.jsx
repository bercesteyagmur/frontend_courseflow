import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import useLessonDetails from "../hooks/useLessonDetails";
import LessonContentRenderer from "../components/LessonContentRenderer";
import { FiArrowLeft, FiBook, FiBookOpen, FiAlertCircle } from "react-icons/fi";
//
// import useAuth from "../hooks/useAuth";

const LessonDetails = () => {
    const { courseId, lessonId } = useParams();
    const navigate = useNavigate();
    const { lesson, loading, error } = useLessonDetails(courseId, lessonId);
    // const { auth } = useAuth();

    // Determine the correct dashboard based on user role
    // const getDashboardPath = () => {
    //     const role = auth?.role;
    //     if (role === "ROLE_TEACHER" || role === "ROLE_ADMIN") {
    //         return "/dashboard/teacher";
    //     }
    //     return "/dashboard/student";
    // };

    return (
        <main className="py-4" style={{ backgroundColor: '#f8f9fa', minHeight: '100vh' }}>
            <div className="container">
                {/* Breadcrumb Navigation */}
                <nav aria-label="breadcrumb" className="mb-4">
                    <div className="d-flex flex-wrap gap-3 align-items-center">
                        <button
                            type="button"
                            className="btn btn-outline-secondary btn-sm d-inline-flex align-items-center gap-2"
                            onClick={() => navigate("/dashboard/student")}
                            style={{ borderRadius: '8px', fontWeight: '500' }}
                        >
                            <FiArrowLeft size={16} />
                            Dashboard
                        </button>

                        <span className="text-muted">/</span>

                        <button
                            type="button"
                            className="btn btn-outline-secondary btn-sm d-inline-flex align-items-center gap-2"
                            onClick={() => navigate("/student/courses")}
                            style={{ borderRadius: '8px', fontWeight: '500' }}
                        >
                            <FiBook size={16} />
                            All Courses
                        </button>

                        <span className="text-muted">/</span>

                        <button
                            type="button"
                            className="btn btn-outline-primary btn-sm d-inline-flex align-items-center gap-2"
                            onClick={() => navigate(`/student/courses/${courseId}`)}
                            style={{ borderRadius: '8px', fontWeight: '500' }}
                        >
                            <FiBookOpen size={16} />
                            Course
                        </button>
                    </div>
                </nav>

                {/* Loading State */}
                {loading && (
                    <div className="card border-0 shadow-sm">
                        <div className="card-body text-center py-5">
                            <div className="spinner-border text-primary mb-3" role="status">
                                <span className="visually-hidden">Loading...</span>
                            </div>
                            <p className="text-muted mb-0">Loading lesson content...</p>
                        </div>
                    </div>
                )}

                {/* Error State */}
                {!loading && error && (
                    <div className="alert alert-danger border-0 shadow-sm d-flex align-items-center gap-2" role="alert">
                        <FiAlertCircle size={20} />
                        <div>{error}</div>
                    </div>
                )}

                {/* Lesson Content */}
                {!loading && !error && lesson && (
                    <article className="card border-0 shadow-sm" style={{ borderRadius: '12px' }}>
                        <div className="card-body p-4">
                            {/* Course Context */}
                            {lesson.courseName && (
                                <div 
                                    className="mb-3 pb-3" 
                                    style={{ borderBottom: '1px solid #e9ecef' }}
                                >
                                    <span 
                                        className="badge bg-primary bg-opacity-10 text-primary d-inline-flex align-items-center gap-1"
                                        style={{ 
                                            padding: '6px 12px',
                                            fontSize: '0.875rem',
                                            fontWeight: '500'
                                        }}
                                    >
                                        <FiBook size={14} />
                                        {lesson.courseName}
                                    </span>
                                </div>
                            )}

                            {/* Lesson Header */}
                            <div className="mb-4">
                                <h1 className="h3 mb-3" style={{ fontWeight: '600', color: '#212529' }}>
                                    {lesson.lessonName}
                                </h1>
                                {lesson.lessonDescription && (
                                    <p 
                                        className="lead text-muted mb-0" 
                                        style={{ fontSize: '1.1rem', lineHeight: '1.6' }}
                                    >
                                        {lesson.lessonDescription}
                                    </p>
                                )}
                            </div>

                            {/* Lesson Content */}
                            <div 
                                className="lesson-content-wrapper p-4" 
                                style={{ 
                                    backgroundColor: '#ffffff',
                                    borderRadius: '8px',
                                    border: '1px solid #e9ecef'
                                }}
                            >
                                {lesson.lessonContent ? (
                                    <LessonContentRenderer lessonContent={lesson.lessonContent} />
                                ) : (
                                    <div className="text-center py-5">
                                        <FiBookOpen size={48} className="text-muted mb-3" />
                                        <p className="text-muted mb-0">
                                            No content defined for this lesson yet.
                                        </p>
                                    </div>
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