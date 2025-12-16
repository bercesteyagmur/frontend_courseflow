
import React from 'react'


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


export const ReportCard = ({ report, onTakeAction }) => {
 const formatDate = (dateArray) => {
    if (!dateArray) return "N/A";
    const [year, month, day, hour, min, sec, ms] = dateArray;
    const date = new Date(year, month - 1, day, hour, min, sec, ms);
    return date.toLocaleDateString();
  };

  return (
    <div className="report-card">
      <div className="report-header">
        <div className="report-meta">
          <span className={`badge ${report.type.toLowerCase()}`}>
            {reportReasons[report.type] || report.type}
          </span>
          <span className="report-date">
            Reported on {formatDate(report.createdAt)}
          </span>
        </div>
        <span className={`status-badge ${report.status.toLowerCase()}`}>
          {report.status}
        </span>
      </div>

      <div className="course-info">
        <h3 className="course-title">
          {report.courseTitle || `Course ID: ${report.targetId}`}
        </h3>
        <p className="course-instructor">
          Instructor: {report.instructorName || "Unknown"}
        </p>
      </div>

      <div className="report-details">
        <div className="detail-row">
          <span className="label">Reported by:</span>
          <span className="value">
            {report.reporter_name || report.reporter_email}
          </span>
        </div>
        <div className="detail-row">
          <span className="label">Report ID:</span>
          <span className="value">#{report.id}</span>
        </div>
      </div>

      <div className="report-description">
        <strong>Report Description:</strong>
        <p>{report.message || "No description provided"}</p>
      </div>

      {report.status === "RESOLVED" && report.moderationAction && (
        <div className="moderation-info">
          <div className="action-taken">
            <strong>Action Taken:</strong>
            <span>
              {moderationActions.find(
                (a) => a.value === report.moderationAction
              )?.label || report.moderationAction}
            </span>
          </div>
          {report.moderationNote && (
            <div className="moderation-note">
              <strong>Moderation Note:</strong>
              <p>{report.moderationNote}</p>
            </div>
          )}
          <div className="moderation-meta">
            {report.moderatedBy && (
              <span>Resolved by {report.moderatedBy}</span>
            )}
            {report.moderatedDate && (
              <span>on {formatDate(report.moderatedDate)}</span>
            )}
          </div>
        </div>
      )}

      {report.status === "PENDING" && (
        <div className="report-actions">
          <button onClick={onTakeAction}>Take Action</button>
        </div>
      )}
    </div>
  )
}
