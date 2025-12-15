import React from "react";
import Modal from "react-bootstrap/Modal";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import Alert from "react-bootstrap/Alert";
import { ExclamationCircleFill } from "react-bootstrap-icons";

export const ReportModal = ({ show, onClose, courseName, onSelect }) => {
  const reasons = [
    {
      key: "harassment",
      title: "Harassment or bullying",
      description: "Targeting individuals with harmful content",
    },
    {
      key: "false_info",
      title: "False information",
      description: "Spreading misinformation or inaccurate content",
    },
    {
      key: "spam",
      title: "Spam or misleading",
      description: "Promotional content or irrelevant material",
    },
    {
      key: "inappropriate",
      title: "Inappropriate content",
      description: "Content that violates community guidelines",
    },
    {
      key: "copyright",
      title: "Copyright violation",
      description: "Unauthorized use of copyrighted material",
    },
  ];

  return (
    <Modal show={show} onHide={onClose} centered backdrop="static" size="lg">
      <Modal.Header closeButton>
        <div className="d-flex align-items-center gap-2">
          <ExclamationCircleFill color="#dc3545" size={22} />
          <div>
            <Modal.Title>Report</Modal.Title>
            <small className="text-muted">Help us understand the issue</small>
          </div>
        </div>
      </Modal.Header>

      <Modal.Body>
        <Alert variant="light" className="border">
          <div className="text-muted">You are reporting this course:</div>
          <strong>{courseName}</strong>
        </Alert>

        <h6 className="mb-3">Why are you reporting this?</h6>

        <div className="d-grid gap-3">
          {reasons.map((reason) => (
            <Card
              key={reason.key}
              role="button"
              className="text-start"
              onClick={() => onSelect?.(reason.key)}
            >
              <Card.Body>
                <Card.Title className="mb-1">{reason.title}</Card.Title>
                <Card.Text className="text-muted mb-0">
                  {reason.description}
                </Card.Text>
              </Card.Body>
            </Card>
          ))}
        </div>
      </Modal.Body>

      <Modal.Footer>
        <Button variant="secondary" onClick={onClose}>
          Cancel
        </Button>
      </Modal.Footer>
    </Modal>
  );
};
