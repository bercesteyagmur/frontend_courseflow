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
    />
  );
};

export default TeacherCourses;
