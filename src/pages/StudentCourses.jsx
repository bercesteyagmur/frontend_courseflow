import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Toast, ToastContainer } from "react-bootstrap";
import useAuth from "../hooks/useAuth";
import { getUserIdFromToken } from "../api/Jwt";
import useCourses from "../hooks/useCourses";
import CoursesListPage from "../components/CoursesListPage";
import useAxiosPrivate from "../hooks/useAxiosPrivate";



const StudentCourses = ({ mode = "all" }) => {
    const { auth } = useAuth();
    const navigate = useNavigate();
    

    const axiosPrivate = useAxiosPrivate();

    const [enrollingCourseIds, setEnrollingCourseIds] = useState(() => new Set());
    const [enrolledOverrides, setEnrolledOverrides] = useState(() => new Set());

    const [toast, setToast] = useState({
        show: false,
        message: "",
        variant: "success",
    });

    const handleEnroll = async (courseId) => {
        if (!courseId) return;

        // disable the button while enrolling
        setEnrollingCourseIds((prev) => {
            const next = new Set(prev);
            next.add(courseId);
            return next;
        });

        try {
            await axiosPrivate.put(`/courses/enroll/${courseId}`);

            // make UI treat the user as enrolled immediately
            setEnrolledOverrides((prev) => {
                const next = new Set(prev);
                next.add(courseId);
                return next;
            });

            setToast({ show: true, message: "Enrolled successfully.", variant: "success" });
        } catch (err) {
            const msg =
                typeof err?.response?.data === "string"
                    ? err.response.data
                    : "Could not enroll. Please try again.";

            setToast({ show: true, message: msg, variant: "danger" });
        } finally {
            setEnrollingCourseIds((prev) => {
                const next = new Set(prev);
                next.delete(courseId);
                return next;
            });
        }
    };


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

    const isUserEnrolled = (course, courseId) => {
        if (enrolledOverrides.has(courseId)) return true;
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
            const enrolled = isUserEnrolled(course, courseId);
            const enrolling = enrollingCourseIds.has(courseId);

            return {
                isEnrolled: enrolled,
                onGoToCourse: () => handleGoToCourse(courseId),

                // pass  when enrolled  button "View lesson" disappears otherwise
                onViewLesson: enrolled ? (lessonId) => handleGoToLesson(courseId, lessonId) : undefined,

                showOwner: true,

                // enroll button calls backend 
                primaryButtonText: enrolled
                    ? "Go to course"
                    : enrolling
                        ? "Enrolling..."
                        : "Enroll in course",

                // if enrolling is null disables the button
                onPrimaryAction: enrolled
                    ? () => handleGoToCourse(courseId)
                    : enrolling
                        ? null
                        : () => handleEnroll(courseId),
            };
        };
    }, [currentUserId, enrollingCourseIds, enrolledOverrides]);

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
        <>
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

            <ToastContainer position="bottom-end" className="p-3">
                <Toast
                    bg={toast.variant}
                    show={toast.show}
                    onClose={() => setToast((t) => ({ ...t, show: false }))}
                    delay={2500}
                    autohide
                >
                    <Toast.Body className="text-white">{toast.message}</Toast.Body>
                </Toast>
            </ToastContainer>
        </>
    );
};

export default StudentCourses;
