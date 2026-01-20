import { useEffect, useState, useMemo, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import useAxiosPrivate from "../hooks/useAxiosPrivate";
import useAuth from "../hooks/useAuth";
import { getUserIdFromToken } from "../api/Jwt";
import CoursesListPage from "../components/CoursesListPage";

export default function CoursesPage() {
  const axiosPrivate = useAxiosPrivate();
  const navigate = useNavigate();
  const { auth } = useAuth();
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  const currentUserId = auth?.accessToken 
    ? getUserIdFromToken(auth.accessToken) 
    : null;

  const fetchCourses = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const trimmed = (searchTerm || "").trim();
      const isSearching = trimmed.length > 0;

      const endpoint = isSearching ? "/courses/search" : "/courses";
      const config = {};

      if (isSearching) {
        config.params = { q: trimmed };
      }

      const res = await axiosPrivate.get(endpoint, config);

      if (Array.isArray(res.data)) {
        setCourses(res.data);
      } else if (typeof res.data === "string") {
        setCourses([]);
        setError(res.data);
      } else {
        setCourses([]);
        setError("Unexpected response from server.");
      }
    } catch (err) {
      if (err.code === "ERR_CANCELED") return;
      console.error("Error loading courses:", err);
      setError("Could not load courses. Please try again.");
    } finally {
      setLoading(false);
    }
  }, [axiosPrivate, searchTerm]);

  useEffect(() => {
    fetchCourses();
  }, [fetchCourses]);

  const isUserEnrolled = (course) => {
    if (!currentUserId) return false;
    if (!Array.isArray(course.enrolledStudents)) return false;
    return course.enrolledStudents.includes(currentUserId);
  };

  const handleEnroll = async (courseId) => {
    try {
      await axiosPrivate.put(`/courses/enroll/${courseId}`);
      fetchCourses();
      toast.success("Successfully enrolled!");
    } catch (err) {
      const errorMessage = err.response?.data?.message || err.response?.data || "Failed to enroll";
      toast.error(errorMessage);
    }
  };

  const handleGoToCourse = (courseId) => {
    navigate(`/student/courses/${courseId}`);
  };

  const handleGoToLesson = (courseId, lessonId) => {
    navigate(`/student/courses/${courseId}/lessons/${lessonId}`);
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
  }, [currentUserId, axiosPrivate]);

  return (
    <CoursesListPage
      title="Explore Courses"
      courses={courses}
      loading={loading}
      error={error}
      searchTerm={searchTerm}
      onSearchTermChange={setSearchTerm}
      emptyMessage="No courses available."
      getCourseCardProps={getCardProps}
    />
  );
}