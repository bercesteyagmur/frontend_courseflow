import React, { useState, useEffect } from "react";
import { Alert } from "react-bootstrap";
import useAxiosPrivate from "../hooks/useAxiosPrivate";

const SuspensionAlertBanner = () => {
  const [suspendedCourses, setSuspendedCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const axiosPrivate = useAxiosPrivate();

  useEffect(() => {
    const fetchSuspendedCourses = async () => {
      try {
        const response = await axiosPrivate.get("/teacher/courses/with-status");
        const suspended = response.data.filter((course) => course.isSuspended);
        setSuspendedCourses(suspended);
      } catch (error) {
        console.error("Failed to fetch course suspension status:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchSuspendedCourses();
  }, [axiosPrivate]);

  const formatDate = (dateString) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  if (loading || suspendedCourses.length === 0) {
    return null;
  }

  return (
    <Alert variant="warning" className="mb-4">
      <Alert.Heading className="h5">
        <i className="bi bi-exclamation-triangle-fill me-2"></i>
        Course Suspension Notice
      </Alert.Heading>
      <p className="mb-2">
        You have {suspendedCourses.length} suspended course
        {suspendedCourses.length > 1 ? "s" : ""}:
      </p>
      <ul className="mb-0">
        {suspendedCourses.map((courseData) => (
          <li key={courseData.course.courseId}>
            <strong>{courseData.course.title}</strong> - Suspended until{" "}
            {formatDate(courseData.suspendedUntil)}
            <div className="small text-muted">
              Students cannot access this course until the suspension is lifted.
            </div>
          </li>
        ))}
      </ul>
    </Alert>
  );
};

export default SuspensionAlertBanner;
