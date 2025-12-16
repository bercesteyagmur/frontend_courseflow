import { useEffect, useState } from "react";
import useAxiosPrivate from "./useAxiosPrivate";

const useCourses = (searchTerm, mode = "all") => {
    const axiosPrivate = useAxiosPrivate();

    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        let isMounted = true;
        const controller = new AbortController();

        const fetchCourses = async () => {
            setLoading(true);
            setError("");

            try {
                let endpoint;
                let config = { signal: controller.signal };
            
                if (mode === "enrolled") {
                    endpoint = "/student/courses";
                } else {
                    const trimmed = (searchTerm || "").trim();
                    const isSearching = trimmed.length > 0;

                    endpoint = isSearching
                        ? "/courses/search"
                        : "/courses/all";

                    if (isSearching) {
                        config.params = { q: trimmed };
                    }
                }

                const res = await axiosPrivate.get(endpoint, config);

                if (!isMounted) return;

                if (Array.isArray(res.data)) {
                    setCourses(res.data);
                } else if (typeof res.data === "string") {
                    setCourses([]);
                    setError(res.data); // "No courses found"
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
    }, [axiosPrivate, searchTerm, mode]);

    return { courses, loading, error , setCourses };
};

export default useCourses;
