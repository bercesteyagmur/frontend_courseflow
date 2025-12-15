import { useEffect, useState } from "react";
import useAxiosPrivate from "./useAxiosPrivate";

const useCourseDetails = (courseId) => {
    const axiosPrivate = useAxiosPrivate();

    const [course, setCourse] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        if (!courseId) return;

        let isMounted = true;
        const controller = new AbortController();

        const fetchCourse = async () => {
            setLoading(true);
            setError("");

            try {
                const res = await axiosPrivate.get(`/courses/course/${courseId}`, {
                    signal: controller.signal,
                });

                if (!isMounted) return;
                setCourse(res.data);
            } catch (err) {
                if (!isMounted) return;
                if (err.code === "ERR_CANCELED") return;

                console.error("Error loading course:", err);

                if (err.response?.status === 403) {
                    setError("You are not enrolled in this course.");
                } else if (err.response?.status === 404) {
                    setError("Course not found.");
                } else {
                    setError("Could not load course. Please try again.");
                }
            } finally {
                if (isMounted) setLoading(false);
            }
        };

        fetchCourse();

        return () => {
            isMounted = false;
            controller.abort();
        };
    }, [axiosPrivate, courseId]);

    return { course, loading, error };
};

export default useCourseDetails;