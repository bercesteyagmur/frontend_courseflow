import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Toast, ToastContainer } from "react-bootstrap";
import useAuth from "../hooks/useAuth";
import { getUserIdFromToken } from "../api/Jwt";
import useCourses from "../hooks/useCourses";
import CoursesListPage from "../components/CoursesListPage";
import { toast } from "react-toastify";
import useAxiosPrivate from "../hooks/useAxiosPrivate";

const StudentCourses = ({ mode = "all" }) => {
    const { auth } = useAuth();
    const navigate = useNavigate();
    const axiosPrivate = useAxiosPrivate();

    const [searchTerm, setSearchTerm] = useState("");
    const { courses, loading, error, fetchCourses } = useCourses(searchTerm, mode);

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

    const handleEnroll = async (courseId) => {
        try {
            await axiosPrivate.put(`/courses/enroll/${courseId}`);
            // Refresh courses list
            fetchCourses();
            toast.success("Successfully enrolled!");
        } catch (err) {
            const errorMessage = err.response?.data?.message || "Failed to enroll";
            toast.error(errorMessage);
        }
    };

    const getCardProps = useMemo(() => {
        return (course, courseId) => {
            const enrolled = isUserEnrolled(course);
            return {
                isEnrolled: enrolled,
                onPrimaryAction: enrolled 
                    ? () => handleGoToCourse(courseId) 
                    : () => handleEnroll(courseId),
                primaryButtonText: enrolled ? "Go to course" : "Enroll",
                onGoToCourse: () => handleGoToCourse(courseId),
                onViewLesson: (lessonId) => handleGoToLesson(courseId, lessonId),
                showOwner: true,
            };
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [currentUserId]);

    const filterCourses = useMemo(() => {
        return (list, term) => {
            const q = (term || "").trim().toLowerCase();
            if (!q) return list;

            return list.filter((c) => {
                const name = (c.courseName ?? c.name ?? "").toLowerCase();
                const desc = (c.courseDescription ?? c.description ?? "").toLowerCase();
                const matchesCourse = name.includes(q) || desc.includes(q);

                const lessons = Array.isArray(c.lessons) ? c.lessons : [];
                const matchesLesson = lessons.some((l) => {
                    const ln = (l.lessonName ?? l.name ?? "").toLowerCase();
                    const ld = (l.lessonDescription ?? l.description ?? "").toLowerCase();
                    return ln.includes(q) || ld.includes(q);
                });

                return matchesCourse || matchesLesson;
            });
        };
    }, []);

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
            filterCourses={filterCourses}
        />
    );
};

export default StudentCourses;
