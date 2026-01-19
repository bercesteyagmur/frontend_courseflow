import { useEffect, useState } from "react";
import useAxiosPrivate from "./useAxiosPrivate";

const useTeacherCourses = () => {
  const axiosPrivate = useAxiosPrivate();

  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchCourses = async (signal) => {
    setLoading(true);
    setError("");

    try {
      const res = await axiosPrivate.get("/courses/teacher/my-courses", {
        signal,
      });

      if (Array.isArray(res.data)) {
        setCourses(res.data);
      } else {
        setCourses([]);
        setError("Unexpected response from server.");
      }
    } catch (err) {
      if (err.code === "ERR_CANCELED") return;
      console.error("Error loading teacher courses:", err);
      setError("Could not load your courses. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const controller = new AbortController();
    fetchCourses(controller.signal);
    return () => controller.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [axiosPrivate]);

  const reload = () => {
    const controller = new AbortController();
    fetchCourses(controller.signal);
  };

  return { courses, loading, error, reload };
};

export default useTeacherCourses;
