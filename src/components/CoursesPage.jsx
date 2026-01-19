import { useEffect, useState } from "react";
import useAxiosPrivate from "../hooks/useAxiosPrivate";
import CoursesListPage from "../components/CoursesListPage";

export default function CoursesPage() {
  const axiosPrivate = useAxiosPrivate();
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    let isMounted = true;
    const controller = new AbortController();

    const fetchCourses = async () => {
      setLoading(true);
      setError("");

      try {
        const trimmed = (searchTerm || "").trim();
        const isSearching = trimmed.length > 0;

        const endpoint = isSearching ? "/courses/search" : "/courses";
        const config = { signal: controller.signal };

        if (isSearching) {
          config.params = { q: trimmed };
        }

        const res = await axiosPrivate.get(endpoint, config);

        if (!isMounted) return;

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
        if (!isMounted) return;
        if (err.code === "ERR_CANCELED") return;

        console.error("Error loading courses:", err);
        setError("Could not load courses. Please try again.");
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchCourses();

    return () => {
      isMounted = false;
      controller.abort();
    };
  }, [axiosPrivate, searchTerm]);

  return (
    <CoursesListPage
      title="Explore Courses"
      courses={courses}
      loading={loading}
      error={error}
      searchTerm={searchTerm}
      onSearchTermChange={setSearchTerm}
      emptyMessage="No courses available."
    />
  );
}