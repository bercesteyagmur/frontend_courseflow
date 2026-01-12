import React, { useState, useEffect } from "react";
import { Alert, Badge, Card, Accordion, Button } from "react-bootstrap";
import useAxiosPrivate from "../hooks/useAxiosPrivate";
import { useNavigate } from "react-router-dom";

const TeacherCourseManagement = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const axiosPrivate = useAxiosPrivate();
  const navigate = useNavigate();

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      setLoading(true);
      const response = await axiosPrivate.get("courses/teacher/management"
      );
      setCourses(response.data);
    } catch (err) {
      setError(err.message || "Failed to load courses");
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (statusLabel) => {
    const variants = {
      Active: "success",
      Suspended: "danger",
      Warning: "warning",
    };
    return (
      <Badge bg={variants[statusLabel] || "secondary"}>{statusLabel}</Badge>
    );
  };

  const formatDate = (dateString) => {
    if (!dateString) return "";
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const formatSuspensionDate = (dateString) => {
    if (!dateString) return "";
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  if (loading) {
    return (
      <div className="container py-4">
        <div className="alert alert-info">Loading your courses...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container py-4">
        <Alert variant="danger">
          <Alert.Heading>Error</Alert.Heading>
          <p>{error}</p>
        </Alert>
      </div>
    );
  }

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2>My Courses Management</h2>
          <p className="text-muted">View your courses and moderation status</p>
        </div>
        <Button
          variant="primary"
          onClick={() => navigate("/teacher/course/new")}
        >
          Create New Course
        </Button>
      </div>

      {/* Summary Stats */}
      <div className="row mb-4">
        <div className="col-md-3">
          <Card className="text-center">
            <Card.Body>
              <h3 className="mb-0">{courses.length}</h3>
              <small className="text-muted">Total Courses</small>
            </Card.Body>
          </Card>
        </div>
        <div className="col-md-3">
          <Card className="text-center border-success">
            <Card.Body>
              <h3 className="mb-0 text-success">
                {
                  courses.filter((c) => c.status.statusLabel === "Active")
                    .length
                }
              </h3>
              <small className="text-muted">Active</small>
            </Card.Body>
          </Card>
        </div>
        <div className="col-md-3">
          <Card className="text-center border-warning">
            <Card.Body>
              <h3 className="mb-0 text-warning">
                {courses.filter((c) => c.status.hasWarnings).length}
              </h3>
              <small className="text-muted">With Warnings</small>
            </Card.Body>
          </Card>
        </div>
        <div className="col-md-3">
          <Card className="text-center border-danger">
            <Card.Body>
              <h3 className="mb-0 text-danger">
                {courses.filter((c) => c.status.isSuspended).length}
              </h3>
              <small className="text-muted">Suspended</small>
            </Card.Body>
          </Card>
        </div>
      </div>

      {/* Course List */}
      {courses.length === 0 ? (
        <Alert variant="info">
          <p className="mb-0">You haven't created any courses yet.</p>
        </Alert>
      ) : (
        <div className="row g-3">
          {courses.map((course) => (
            <div key={course.courseId} className="col-12">
              <Card
                className={`shadow-sm ${course.status.isSuspended ? "border-danger" : ""}`}
              >
                <Card.Body>
                  <div className="d-flex justify-content-between align-items-start mb-3">
                    <div className="flex-grow-1">
                      <div className="d-flex align-items-center gap-2 mb-2">
                        <h5 className="mb-0">{course.courseTitle}</h5>
                        {getStatusBadge(course.status.statusLabel)}
                      </div>
                      <p className="text-muted mb-2">
                        {course.courseDescription}
                      </p>
                      <div className="d-flex gap-3 small text-muted">
                        <span>
                          <i className="bi bi-people-fill me-1"></i>
                          {course.enrolledStudentsCount} students
                        </span>
                        {course.status.totalReports > 0 && (
                          <span>
                            <i className="bi bi-flag-fill me-1"></i>
                            {course.status.totalReports} report
                            {course.status.totalReports !== 1 ? "s" : ""}
                          </span>
                        )}
                      </div>
                    </div>
                    <Button
                      variant="outline-primary"
                      size="sm"
                      onClick={() =>
                        navigate(`/teacher/course/${course.courseId}`)
                      }
                    >
                      Edit Course
                    </Button>
                  </div>

                  {/* Suspension Alert */}
                  {course.status.isSuspended && (
                    <Alert variant="danger" className="mb-3">
                      <div className="d-flex align-items-center">
                        <i className="bi bi-exclamation-triangle-fill me-2 fs-4"></i>
                        <div>
                          <strong>This course is suspended</strong>
                          <div className="small mt-1">
                            Suspended until:{" "}
                            <strong>
                              {formatSuspensionDate(
                                course.status.suspendedUntil
                              )}
                            </strong>
                          </div>
                          <div className="small text-muted">
                            Students cannot access this course during
                            suspension.
                          </div>
                        </div>
                      </div>
                    </Alert>
                  )}

                  {/* Moderation Messages */}
                  {course.moderationMessages.length > 0 && (
                    <Accordion className="mt-3">
                      <Accordion.Item eventKey="0">
                        <Accordion.Header>
                          <i className="bi bi-shield-exclamation me-2"></i>
                          Moderation History ({course.moderationMessages.length}
                          )
                        </Accordion.Header>
                        <Accordion.Body>
                          {course.moderationMessages.map((msg) => (
                            <div
                              key={msg.reportId}
                              className={`p-3 mb-2 border rounded ${msg.isActive ? "border-danger bg-danger bg-opacity-10" : "bg-light"}`}
                            >
                              <div className="d-flex justify-content-between align-items-start mb-2">
                                <div className="d-flex align-items-center gap-2">
                                  <Badge
                                    bg={msg.isActive ? "danger" : "secondary"}
                                  >
                                    {msg.actionType}
                                  </Badge>
                                  {msg.isActive && (
                                    <Badge bg="warning" text="dark">
                                      Currently Active
                                    </Badge>
                                  )}
                                </div>
                                <small className="text-muted">
                                  {formatDate(msg.date)}
                                </small>
                              </div>
                              <div className="mb-2">
                                <strong className="small text-muted">
                                  Reason:{" "}
                                </strong>
                                <span className="small">
                                  {msg.reportReason}
                                </span>
                              </div>
                              <div className="bg-white p-2 rounded border">
                                <strong className="small">
                                  Moderator's Message:
                                </strong>
                                <p className="mb-0 mt-1 small">{msg.message}</p>
                              </div>
                            </div>
                          ))}
                        </Accordion.Body>
                      </Accordion.Item>
                    </Accordion>
                  )}
                </Card.Body>
              </Card>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TeacherCourseManagement;
