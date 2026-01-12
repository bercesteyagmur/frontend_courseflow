import React from "react";
import { Alert, Button, Container } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const CourseSuspensionError = ({ courseName = "This course" }) => {
  const navigate = useNavigate();

  return (
    <Container className="py-5">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <Alert variant="danger" className="shadow-sm">
            <div className="d-flex">
              <div className="flex-shrink-0">
                <i
                  className="bi bi-shield-exclamation"
                  style={{ fontSize: "3rem" }}
                ></i>
              </div>
              <div className="flex-grow-1 ms-3">
                <Alert.Heading className="h4">
                  Course Access Suspended
                </Alert.Heading>
                <p className="mb-3">
                  <strong>{courseName}</strong> is currently suspended and
                  unavailable for access.
                </p>
                <hr />
                <div className="mb-3">
                  <h6>Why is this course suspended?</h6>
                  <p className="small mb-0">
                    This course has been temporarily suspended by our moderation
                    team following a content review. The suspension may be due
                    to:
                  </p>
                  <ul className="small mt-2">
                    <li>Content policy violations</li>
                    <li>Reported inappropriate material</li>
                    <li>Pending review or updates</li>
                  </ul>
                </div>
                <div className="d-flex gap-2">
                  <Button
                    variant="primary"
                    onClick={() => navigate("/student/courses")}
                  >
                    Browse Other Courses
                  </Button>
                  <Button
                    variant="outline-secondary"
                    onClick={() => navigate(-1)}
                  >
                    Go Back
                  </Button>
                </div>
              </div>
            </div>
          </Alert>
        </div>
      </div>
    </Container>
  );
};

export default CourseSuspensionError;
