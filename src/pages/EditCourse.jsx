import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import useAxiosPrivate from "../hooks/useAxiosPrivate";
import useAuth from "../hooks/useAuth";
import { getUserIdFromToken } from "../api/Jwt";
import CourseForm from "../components/CourseForm";

const EditCourse = () => {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const axiosPrivate = useAxiosPrivate();
  const { auth } = useAuth();

  const [course, setCourse] = useState(null);
  const [state, setState] = useState({ loading: true, error: "" });

  useEffect(() => {
    if (!courseId) return;

    let isMounted = true;
    const controller = new AbortController();

    const load = async () => {
      setState({ loading: true, error: "" });
      try {
        const res = await axiosPrivate.get(`/courses/teacher/course/${courseId}`, {
          signal: controller.signal,
        });

        if (!isMounted) return;
        setCourse(res.data);
        setState({ loading: false, error: "" });
      } catch (err) {
        if (!isMounted) return;
        if (err.code === "ERR_CANCELED") return;

        console.error("Failed to load course for editing:", err);
        const msg =
          err.response?.status === 403
            ? "You are not allowed to edit this course."
            : err.response?.status === 404
            ? "Course not found."
            : "Could not load course. Please try again.";

        setState({ loading: false, error: msg });
      }
    };

    load();
    return () => {
      isMounted = false;
      controller.abort();
    };
  }, [axiosPrivate, courseId]);

  const handleUpdate = async ({
    courseName,
    courseDescription,
    selectedSkillIds,
    isPublic,
    mockContent,
    courseImageUrl,
  }) => {
    const token = auth?.accessToken;
    if (!token) {
      throw new Error("No auth token, cannot determine ownerId");
    }

    const ownerId = getUserIdFromToken(token);
    if (!ownerId) {
      throw new Error("Could not extract ownerId from token");
    }

    const payload = {
      courseId: Number(courseId),
      ownerId,
      courseName,
      courseDescription,
      skills: selectedSkillIds.map((id) => ({ skillId: id })),
      isPublic,
      mockContent,
      courseImageUrl,
    };

    await axiosPrivate.put(`/courses/course/${courseId}/update`, payload);
    navigate("/teacher/my-courses");
  };

  if (state.loading) {
    return (
      <main className="container py-4">
        <h1>Loading course…</h1>
      </main>
    );
  }

  if (state.error) {
    return (
      <main className="container py-4">
        <h1>Edit course</h1>
        <p style={{ color: "crimson" }}>{state.error}</p>
      </main>
    );
  }

  return (
    <CourseForm
      title="Edit Course"
      submitText="Save changes"
      initialCourse={course}
      onSubmit={handleUpdate}
      onCancel={() => navigate("/teacher/my-courses")}
    />
  );
};

export default EditCourse;
