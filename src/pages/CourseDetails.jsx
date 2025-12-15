import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import useCourseDetails from "../hooks/useCourseDetails";
import LessonList from "../components/LessonList";

const CourseDetails = () => {
    const { courseId } = useParams();
    const navigate = useNavigate();
    const { course, loading, error } = useCourseDetails(courseId);

    const handleViewLesson = (lessonId) => {
        navigate(`/student/courses/${courseId}/lessons/${lessonId}`);
    };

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
                            onClick={() => navigate("/student/courses")}
                        >
                            Back to all courses
                        </button>
                    </div>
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
                            <h1 className="h4 mb-2">{course.courseName}</h1>
                            <p className="text-muted mb-3">{course.courseDescription}</p>

                            <div className="mb-3">
                                {course.ownerName && (
                                    <p className="mb-1">
                                        <strong>Teacher:</strong> {course.ownerName}
                                    </p>
                                )}
                                {Array.isArray(course.skills) && course.skills.length > 0 && (
                                    <p className="mb-1">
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
                            </div>

                            <h2 className="h5 mb-3">Lessons</h2>

                            <LessonList
                                lessons={course.lessons || []}
                                onViewLesson={handleViewLesson}
                                variant="list"
                            />
                        </div>
                    </div>
                )}
            </div>
        </main>
    );
};

export default CourseDetails;