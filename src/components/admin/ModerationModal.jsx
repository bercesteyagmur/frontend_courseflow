import React, { useState, useEffect } from "react";
import { Modal, Button, Form, Badge } from "react-bootstrap";

const reportReasons = {
  INAPPROPRIATE_CONTENT: "Inappropriate Content",
  MISLEADING_INFORMATION: "Misleading Information",
  SPAM: "Spam/Promotional",
  COPYRIGHT_VIOLATION: "Copyright Violation",
  HARASSMENT: "Harassment",
  FALSE_INFORMATION: "False Information",
  OTHER: "Other",
};

const moderationActions = [
  { value: "NO_ACTION", label: "No Action Required" },
  { value: "WARNING_ISSUED", label: "Warning Issued to Instructor" },
  { value: "CONTENT_REMOVED", label: "Specific Content Removed" },
  { value: "COURSE_SUSPENDED", label: "Course Temporarily Suspended" },
  { value: "COURSE_REMOVED", label: "Course Permanently Removed" },
  { value: "ACCOUNT_WARNED", label: "Instructor Account Warned" },
  { value: "ACCOUNT_SUSPENDED", label: "Instructor Account Suspended" },
];

export const ModerationModal = ({ report, onCancel, onSubmit }) => {
  const [action, setAction] = useState("");
  const [moderationNote, setModerationNote] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Reset form state whenever a new report is opened
  useEffect(() => {
    setAction("");
    setModerationNote("");
    setIsSubmitting(false);
  }, [report.id]);

  const handleSubmit = async () => {
    if (!action) {
      alert("Please select an action");
      return;
    }
    if (!moderationNote.trim()) {
      alert("Please provide moderation notes");
      return;
    }

    setIsSubmitting(true);
    try {
      await onSubmit(report.id, action, moderationNote);
    } catch (error) {
      console.error("Submission failed:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const isFormInvalid = isSubmitting || !action || !moderationNote.trim();

  return (
    <Modal show={true} onHide={onCancel} size="lg" centered backdrop="static">
      <Modal.Header closeButton>
        <Modal.Title>Take Moderation Action</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        {/* Report Summary Section */}
        <div className="bg-light p-4 rounded mb-4 border border-secondary border-opacity-25">
          <h5 className="mb-1 text-primary">
            {report.courseTitle || `Course ID: ${report.targetId}`}
          </h5>
          <p className="text-muted mb-3 small">
            by {report.instructorName || "Unknown Instructor"}
          </p>

          <div className="d-flex align-items-center mb-3">
            <span className="fw-bold me-2">Reported for:</span>
            <Badge bg="danger" className="text-uppercase">
              {reportReasons[report.type] || report.type}
            </Badge>
          </div>

          <div className="mt-2 p-3 border rounded bg-white">
            <strong className="d-block mb-1 text-dark">
              Report Description:
            </strong>
            <p className="mb-0 small fst-italic">
              {report.message || "No description provided"}
            </p>
          </div>
        </div>

      
        <Form>
          <Form.Group className="mb-3" controlId="moderationAction">
            <Form.Label className="fw-bold">Select Action *</Form.Label>
            <Form.Select
              value={action}
              onChange={(e) => setAction(e.target.value)}
              disabled={isSubmitting}
            >
              <option value="">-- Choose an action --</option>
              {moderationActions.map((a) => (
                <option key={a.value} value={a.value}>
                  {a.label}
                </option>
              ))}
            </Form.Select>
          </Form.Group>

          <Form.Group className="mb-3" controlId="moderationNotes">
            <Form.Label className="fw-bold">Moderation Notes *</Form.Label>
            <Form.Control
              as="textarea"
              rows={6}
              placeholder="Provide detailed notes about the action taken, reasoning, and any follow-up required..."
              value={moderationNote}
              onChange={(e) => setModerationNote(e.target.value)}
              disabled={isSubmitting}
            />
            <Form.Text className="text-muted">
              These notes are required for audit trail.
            </Form.Text>
          </Form.Group>
        </Form>
      </Modal.Body>

      <Modal.Footer>
        <Button variant="secondary" onClick={onCancel} disabled={isSubmitting}>
          Cancel
        </Button>
        <Button
          variant="primary"
          onClick={handleSubmit}
          disabled={isFormInvalid}
        >
          {isSubmitting ? "Submitting..." : "Submit Action"}
        </Button>
      </Modal.Footer>
    </Modal>
  );
};
