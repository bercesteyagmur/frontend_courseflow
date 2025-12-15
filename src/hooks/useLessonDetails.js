import { useEffect, useState } from "react";
import useAxiosPrivate from "./useAxiosPrivate";

const useLessonDetails = (courseId, lessonId) => {
    const axiosPrivate = useAxiosPrivate();

    const [lesson, setLesson] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        if (!courseId || !lessonId) return;

        let isMounted = true;
        const controller = new AbortController();

        const fetchLesson = async () => {
            setLoading(true);
            setError("");

            try {
                const res = await axiosPrivate.get(
                    `/courses/lesson/${courseId}/${lessonId}`,
                    { signal: controller.signal }
                );

                if (!isMounted) return;
                setLesson(res.data);
            } catch (err) {
                if (!isMounted) return;
                if (err.code === "ERR_CANCELED") return;

                console.error("Error loading lesson:", err);

                if (err.response?.status === 403) {
                    setError("You are not enrolled in this course.");
                } else if (err.response?.status === 404) {
                    setError("Lesson not found.");
                } else {
                    setError("Could not load lesson. Please try again.");
                }
            } finally {
                if (isMounted) setLoading(false);
            }
        };

        fetchLesson();

        return () => {
            isMounted = false;
            controller.abort();
        };
    }, [axiosPrivate, courseId, lessonId]);

    return { lesson, loading, error };
};

export default useLessonDetails;