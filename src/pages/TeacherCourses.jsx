import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import CoursesListPage from "../components/CoursesListPage";
import useTeacherCourses from "../hooks/useTeacherCourses";

const TeacherCourses = () => {
  const navigate = useNavigate();
  const { courses, loading, error } = useTeacherCourses();
  const [searchTerm, setSearchTerm] = useState("");

  const getCardProps = useMemo(() => {
    return (_course, courseId) => {
      return {
        primaryButtonText: "Go to course",
        onPrimaryAction: () => navigate(`/teacher/courses/${courseId}`),
        showOwner: false,
        onViewLesson: (lessonId) =>
          navigate(`/teacher/courses/${courseId}/lessons/${lessonId}`),
        onEditLesson: (lessonId) =>
          navigate(`/teacher/courses/${courseId}/lessons/${lessonId}/edit`),
        extraActions: [
          {
            key: `edit-${courseId}`,
            label: "Edit course",
            className: "btn btn-outline-primary btn-sm",
            onClick: () => navigate(`/teacher/courses/${courseId}/edit`),
          },
        ],
      };
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [navigate]);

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
      title="My courses"
      courses={courses}
      loading={loading}
      error={error}
      emptyMessage="You haven't created any courses yet."
      searchTerm={searchTerm}
      onSearchTermChange={setSearchTerm}
      getCourseCardProps={getCardProps}
      filterCourses={filterCourses}
    />
  );
};

export default TeacherCourses;
