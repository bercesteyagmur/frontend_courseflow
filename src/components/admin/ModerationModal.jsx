import React, { useState, useEffect } from "react";
import { Modal, Button, Form, Badge, Alert } from "react-bootstrap";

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
  { value: "NO_ACTION", label: "No Action Required", severity: "low" },
  { value: "WARNING_ISSUED", label: "Warning Issued to Instructor", severity: "low" },
  { value: "CONTENT_REMOVED", label: "Specific Content Removed", severity: "medium" },
  { value: "COURSE_SUSPENDED", label: "Course Temporarily Suspended", severity: "high" },
  { value: "COURSE_REMOVED", label: "Course Permanently Removed", severity: "critical" },
  { value: "ACCOUNT_WARNED", label: "Instructor Account Warned", severity: "medium" },
  { value: "ACCOUNT_SUSPENDED", label: "Instructor Account Suspended", severity: "critical" },
];

const suspensionPeriods = [
  { value: "7_DAYS", label: "7 Days", days: 7 },
  { value: "14_DAYS", label: "14 Days", days: 14 },
  { value: "30_DAYS", label: "30 Days", days: 30 },
  { value: "90_DAYS", label: "90 Days", days: 90 },
  { value: "CUSTOM", label: "Custom Date", days: null },
];

export const ModerationModal = ({ report, onCancel, onSubmit }) => {
  const [action, setAction] = useState("");
  const [moderationNote, setModerationNote] = useState("");
  const [suspensionPeriod, setSuspensionPeriod] = useState("");
  const [customUntilDate, setCustomUntilDate] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  // Reset form state whenever a new report is opened
  useEffect(() => {
    setAction("");
    setModerationNote("");
    setSuspensionPeriod("");
    setCustomUntilDate("");
    setIsSubmitting(false);
    setConfirmDelete(false);
  }, [report.id]);

  // Calculate suspension date based on period selection
  useEffect(() => {
    if (suspensionPeriod && suspensionPeriod !== "CUSTOM") {
      const period = suspensionPeriods.find(p => p.value === suspensionPeriod);
      if (period && period.days) {
        const date = new Date();
        date.setDate(date.getDate() + period.days);
        setCustomUntilDate(date.toISOString().split('T')[0]);
      }
    }
  }, [suspensionPeriod]);

  const selectedAction = moderationActions.find(a => a.value === action);
  const isCriticalAction = selectedAction?.severity === "critical";
  const requiresSuspensionDate = action === "COURSE_SUSPENDED";

  const handleSubmit = async () => {
    if (!action) return alert("Please select an action");
    if (!moderationNote.trim()) return alert("Moderation notes are required");

    if (requiresSuspensionDate && !suspensionPeriod) {
      return alert("Please select a suspension period");
    }

    if (requiresSuspensionDate && suspensionPeriod === "CUSTOM" && !customUntilDate) {
      return alert("Please select a custom suspension date");
    }

    if (isCriticalAction && !confirmDelete) {
      return alert("Please confirm this critical action by checking the confirmation box");
    }

    const payload = {
      action,
      moderationNote,
      suspendedUntil: requiresSuspensionDate ? customUntilDate : null,
    };

    setIsSubmitting(true);
    try {
      await onSubmit(report.id, payload);
    } finally {
      setIsSubmitting(false);
    }
  };

  const isFormInvalid = 
    isSubmitting || 
    !action || 
    !moderationNote.trim() ||
    (requiresSuspensionDate && !customUntilDate) ||
    (isCriticalAction && !confirmDelete);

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
          {/* Action Selection */}
          <Form.Group className="mb-3" controlId="moderationAction">
            <Form.Label className="fw-bold">Select Action *</Form.Label>
            <Form.Select
              value={action}
              onChange={(e) => {
                setAction(e.target.value);
                setConfirmDelete(false);
              }}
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

          {/* Suspension Period (only for COURSE_SUSPENDED) */}
          {requiresSuspensionDate && (
            <Form.Group className="mb-3" controlId="suspensionPeriod">
              <Form.Label className="fw-bold">Suspension Period *</Form.Label>
              <Form.Select
                value={suspensionPeriod}
                onChange={(e) => setSuspensionPeriod(e.target.value)}
                disabled={isSubmitting}
              >
                <option value="">-- Select duration --</option>
                {suspensionPeriods.map((period) => (
                  <option key={period.value} value={period.value}>
                    {period.label}
                  </option>
                ))}
              </Form.Select>
            </Form.Group>
          )}

          {/* Custom Date Picker (only for CUSTOM suspension) */}
          {requiresSuspensionDate && suspensionPeriod === "CUSTOM" && (
            <Form.Group className="mb-3" controlId="customDate">
              <Form.Label className="fw-bold">Suspension End Date *</Form.Label>
              <Form.Control
                type="date"
                value={customUntilDate}
                onChange={(e) => setCustomUntilDate(e.target.value)}
                min={new Date().toISOString().split('T')[0]}
                disabled={isSubmitting}
              />
            </Form.Group>
          )}

          {/* Display calculated date for non-custom suspensions */}
          {requiresSuspensionDate && suspensionPeriod && suspensionPeriod !== "CUSTOM" && customUntilDate && (
            <Alert variant="info" className="mb-3">
              <small>
                <strong>Suspension will end on:</strong> {new Date(customUntilDate).toLocaleDateString('en-US', { 
                  weekday: 'long', 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}
              </small>
            </Alert>
          )}

          {/* Critical Action Warning */}
          {isCriticalAction && (
            <Alert variant="danger" className="mb-3">
              <Alert.Heading className="h6">
                ⚠️ CRITICAL ACTION WARNING
              </Alert.Heading>
              <p className="mb-2 small">
                <strong>This action cannot be undone.</strong> You are about to permanently remove{" "}
                {action === "COURSE_REMOVED" ? "a course" : "an instructor account"}.
                This will result in:
              </p>
              <ul className="mb-2 small">
                {action === "COURSE_REMOVED" ? (
                  <>
                    <li>Permanent deletion of the course and all its content</li>
                    <li>All enrolled students will lose access</li>
                    <li>Course reviews and ratings will be removed</li>
                  </>
                ) : (
                  <>
                    <li>All instructor courses will be suspended</li>
                    <li>Instructor will lose access to their account</li>
                    <li>Student enrollments will be affected</li>
                  </>
                )}
              </ul>
              <Form.Check
                type="checkbox"
                id="confirmDelete"
                label="I understand this is permanent and irreversible"
                checked={confirmDelete}
                onChange={(e) => setConfirmDelete(e.target.checked)}
                disabled={isSubmitting}
                className="fw-bold"
              />
            </Alert>
          )}

          {/* Moderation Notes */}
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
              These notes are required for audit trail and legal compliance.
            </Form.Text>
          </Form.Group>
        </Form>
      </Modal.Body>

      <Modal.Footer>
        <Button variant="secondary" onClick={onCancel} disabled={isSubmitting}>
          Cancel
        </Button>
        <Button
          variant={isCriticalAction ? "danger" : "primary"}
          onClick={handleSubmit}
          disabled={isFormInvalid}
        >
          {isSubmitting ? "Submitting..." : isCriticalAction ? "⚠️ Confirm Permanent Action" : "Submit Action"}
        </Button>
      </Modal.Footer>
    </Modal>
  );
};