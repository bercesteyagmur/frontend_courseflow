import React, { useState } from "react";
import Modal from "react-bootstrap/Modal";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import Alert from "react-bootstrap/Alert";
import Form from "react-bootstrap/Form";
import { ExclamationCircleFill } from "react-bootstrap-icons";

export const ReportModal = ({
  show,
  onClose,
  courseName,
  onSubmit,
}) => {
  const [selectedReason, setSelectedReason] = useState(null);
  const [message, setComment] = useState("");

  const reasons = [
    {
      key: "HARASSMENT_BULLYING",
      title: "Harassment or bullying",
      description: "Targeting individuals with harmful content",
    },
    {
      key: "FALSE_INFORMATION",
      title: "False information",
      description: "Spreading misinformation or inaccurate content",
    },
    {
      //spam not working yet
      key: "spam",
      title: "Spam or misleading",
      description: "Promotional content or irrelevant material",
    },
    {
      key: "INAPPROPRIATE_CONTENT",
      title: "Inappropriate content",
      description: "Violates community guidelines",
    },
    {
      key: "COPYRIGHT_VIOLATION",
      title: "Copyright violation",
      description: "Unauthorized use of copyrighted material",
    },
  ];

  const handleSubmit = () => {
    if (!selectedReason) return;

    onSubmit({
      reportType: selectedReason,
      message
    });

    setSelectedReason(null);
    setComment("");
    onClose();
  };

  return (
    <Modal show={show} onHide={onClose}  style={{zIndex:2000}} centered backdrop="static" size="lg">
      <Modal.Header closeButton>
        <div className="d-flex align-items-center gap-2">
          <ExclamationCircleFill color="#dc3545" size={22} />
          <div>
            <Modal.Title>Report course</Modal.Title>
            <small className="text-muted">Help us understand the issue</small>
          </div>
        </div>
      </Modal.Header>

      <Modal.Body>
        <Alert variant="light" className="border">
          <div className="text-muted">You are reporting:</div>
          <strong>{courseName}</strong>
        </Alert>

        <h6 className="mb-3">Select a reason</h6>

        <div className="d-grid gap-2 mb-3">
          {reasons.map((reason) => (
            <Card
              key={reason.key}
              role="button"
              className={`text-start ${
                selectedReason === reason.key
                  ? "border-danger shadow-sm"
                  : ""
              }`}
              onClick={() => setSelectedReason(reason.key)}
            >
              <Card.Body>
                <Card.Title className="mb-1">
                  {reason.title}
                </Card.Title>
                <Card.Text className="text-muted mb-0">
                  {reason.description}
                </Card.Text>
              </Card.Body>
            </Card>
          ))}
        </div>

        <Form.Group>
          <Form.Label>Additional details (optional)</Form.Label>
          <Form.Control
            as="textarea"
            rows={3}
            placeholder="Explain the issue in more detail..."
            value={message}
            onChange={(e) => setComment(e.target.value)}
          />
        </Form.Group>
      </Modal.Body>

      <Modal.Footer>
        <Button variant="secondary" onClick={onClose}>
          Cancel
        </Button>
        <Button
          variant="danger"
          disabled={!selectedReason}
          onClick={handleSubmit}
        >
          Submit report
        </Button>
      </Modal.Footer>
    </Modal>
  );
};
