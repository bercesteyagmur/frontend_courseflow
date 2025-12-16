import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import { getUserIdFromToken } from "../api/Jwt";
import useCourses from "../hooks/useCourses";
import CoursesListPage from "../components/CoursesListPage";

const StudentCourses = ({ mode = "all" }) => {
    const { auth } = useAuth();
    const navigate = useNavigate();

    const [searchTerm, setSearchTerm] = useState("");
    const { courses, loading, error } = useCourses(searchTerm, mode);

    const currentUserId =
        auth?.accessToken ? getUserIdFromToken(auth.accessToken) : null;

    const isMyCoursesView = mode === "enrolled";

    const handleGoToCourse = (courseId) => {
        navigate(`/student/courses/${courseId}`);
    };

    const handleGoToLesson = (courseId, lessonId) => {
        navigate(`/student/courses/${courseId}/lessons/${lessonId}`);
    };

    const isUserEnrolled = (course) => {
        if (!currentUserId) return false;
        if (!Array.isArray(course.enrolledStudents)) return false;
        return course.enrolledStudents.includes(currentUserId);
    };

    const filteredCourses = courses;

    const title = isMyCoursesView ? "My courses" : "Available courses";
    const emptyMessage = isMyCoursesView
        ? "You are not enrolled in any courses yet."
        : "No courses found.";

    const getCardProps = useMemo(() => {
        return (course, courseId) => {
            const enrolled = isUserEnrolled(course);
            return {
                isEnrolled: enrolled,
                onGoToCourse: () => handleGoToCourse(courseId),
                onViewLesson: (lessonId) => handleGoToLesson(courseId, lessonId),
                showOwner: true,
            };
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [currentUserId]);

    return (
        <CoursesListPage
            title={title}
            courses={filteredCourses}
            loading={loading}
            error={error}
            emptyMessage={emptyMessage}
            searchTerm={searchTerm}
            onSearchTermChange={setSearchTerm}
            getCourseCardProps={getCardProps}
        />
    );
};

export default StudentCourses;