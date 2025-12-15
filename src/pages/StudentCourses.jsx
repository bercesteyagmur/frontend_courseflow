import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import { getUserIdFromToken } from "../api/Jwt";
import useCourses from "../hooks/useCourses";
import CourseCard from "../components/CourseCard";
import useAxiosPrivate from "../hooks/useAxiosPrivate.js";

const StudentCourses = ({ mode = "all" }) => {
    const { auth } = useAuth();
    const navigate = useNavigate();

    const axiosPrivate = useAxiosPrivate();

    const [searchTerm, setSearchTerm] = useState("");
    const { courses, loading, error , setCourses } = useCourses(searchTerm, mode);

    const [expandedCourseIds, setExpandedCourseIds] = useState({});

    const currentUserId =
        auth?.accessToken ? getUserIdFromToken(auth.accessToken) : null;

    const isMyCoursesView = mode === "enrolled";

    const toggleExpand = (courseId) => {
        setExpandedCourseIds((prev) => ({
            ...prev,
            [courseId]: !prev[courseId],
        }));
    };

    const handleGoToCourse = (courseId) => {
        navigate(`/student/courses/${courseId}`);
    };

    const handleEnrollInCourse = async (courseId) => {
        try {
            await axiosPrivate.put(`courses/enroll/${courseId}`)
            setCourses(prev =>
                prev.map(course =>
                    (course.courseId ?? course.id) === courseId
                        ? { ...course, enrolledStudents: [...(course.enrolledStudents || []), currentUserId] }
                        : course
                )
            );
        }
        catch (err) {
            console.error("Failed to enroll in course", err);
        }
    }

    const handleGoToLesson = (courseId, lessonId) => {
        navigate(`/student/courses/${courseId}/lessons/${lessonId}`);
    };

    const isUserEnrolled = (course) => {
        if (!currentUserId) return false;
        if (!Array.isArray(course.enrolledStudents)) return false;
        return course.enrolledStudents.includes(currentUserId);
    };

    const filteredCourses = courses.map(course => ({
        ...course,
        public: course.public ?? false
    }));

    const hasNoCourses = !loading && !error && filteredCourses.length === 0;

    return (
        <main className="py-4">
            <div className="container">
                <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">
                    <h1 className="h3 mb-0">
                        {isMyCoursesView ? "My courses" : "Available courses"}
                    </h1>
                    <div style={{ maxWidth: "280px", width: "100%" }}>
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Search courses..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>

                {loading && (
                    <div className="alert alert-info" role="alert">
                        Loading courses...
                    </div>
                )}

                {!loading && error && (
                    <div className="alert alert-warning" role="alert">
                        {error}
                    </div>
                )}

                {hasNoCourses && (
                    <p className="text-muted">
                        {isMyCoursesView
                            ? "You are not enrolled in any courses yet."
                            : "No courses found."}
                    </p>
                )}

                <div className="row g-3">
                    {filteredCourses.map((course) => {
                        const courseId = course.courseId ?? course.id;
                        const expanded = !!expandedCourseIds[courseId];
                        const enrolled = isUserEnrolled(course);

                        return (
                            <div className="col-12" key={courseId}>
                                <CourseCard
                                    course={course}
                                    isExpanded={expanded}
                                    isEnrolled={enrolled}
                                    onToggleExpand={() => toggleExpand(courseId)}
                                    onGoToCourse={() => handleGoToCourse(courseId)}
                                    onEnrollInCourse={() => handleEnrollInCourse(courseId)}
                                    onViewLesson={(lessonId) =>
                                        handleGoToLesson(courseId, lessonId)
                                    }
                                />
                            </div>
                        );
                    })}
                </div>
            </div>
        </main>
    );
};

export default StudentCourses;