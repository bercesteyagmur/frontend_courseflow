// src/pages/CreateCourse.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import useAxiosPrivate from "../hooks/useAxiosPrivate";
import useAuth from "../hooks/useAuth";
import { getUserIdFromToken } from "../api/Jwt";
import CourseForm from "../components/CourseForm";

export default function CreateCourse() {
  const axiosPrivate = useAxiosPrivate();
  const { auth } = useAuth();
  const navigate = useNavigate();

  const handleCreate = async ({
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
      ownerId,
      courseName,
      courseDescription,
      skills: (selectedSkillIds || []).map((id) => ({ skillId: id })),
      isPublic,
      mockContent,
      courseImageUrl,
    };

    console.log("Submitting payload:", payload); // Debug log
    await axiosPrivate.post("/courses/create/course", payload);
    navigate("/dashboard/teacher");
  };

  return (
    <CourseForm
      title="Create Course"
      submitText="Create course"
      onSubmit={handleCreate}
      onCancel={() => navigate("/dashboard/teacher")}
    />
  );
}
