import {
  AlertTriangle,
  MessageSquare,
  BookOpen,
  GraduationCap,
  CheckCircle2,
  Clock,
  Eye,
  XCircle,
} from "lucide-react";

export function ReportsTable({ reports, onStatusChange }) {
  const getTypeLabel = (type) => {
    const labels = {
      HARASSMENT_BULLYING: "Harassment",
      FALSE_INFORMATION: "False Information",
      INAPPROPRIATE_CONTENT: "Inappropriate Content",
      COPYRIGHT_VIOLATION: "Copyright",
      other: "Other",
    };
    return labels[type];
  };

  const getTypeClass = (type) => {
    const classes = {
      HARASSMENT_BULLYING: "harassment",
      FALSE_INFORMATION: "falseInfo",
      INAPPROPRIATE_CONTENT: "inappropriate",
      COPYRIGHT_VIOLATION: "copyright",
      other: "other",
    };
    return classes[type];
  };

  const getSeverityClass = (severity) => {
    return severity;
  };

  const getStatusClass = (status) => {
    const classes = {
      pending: "pending",
      under_review: "underReview",
      resolved: "resolved",
      dismissed: "dismissed",
    };
    return classes[status];
  };

  const getStatusIcon = (status) => {
    const icons = {
      pending: Clock,
      under_review: Eye,
      resolved: CheckCircle2,
      dismissed: XCircle,
    };
    const Icon = icons[status];
    return <Icon />;
  };

  const getTargetIcon = (targetType) => {
    const icons = {
      comment: MessageSquare,
      lesson: BookOpen,
      course: GraduationCap,
    };
    const Icon = icons[targetType];
    return <Icon />;
  };



  if (reports.length === 0) {
    return (
      <div className="emptyState">
        <AlertTriangle />
        <p>No reports found matching your filters.</p>
      </div>
    );
  }

  return (
    <div className="tableWrapper">
      <table className="table">
        <thead className="tableHead">
          <tr>
            <th>Reporter</th>
            <th>Type</th>
            <th>Severity</th>
            <th>Message</th>
            <th>Target</th>
            <th>Status</th>
            <th>Date</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody className="tableBody">
          {reports.map((report) => (
            <tr key={report.id} className="tableRow">
              <td className="tableCell">
                <div className="reporterInfo">
                  <div className="reporterName">{report.reporter_name}</div>
                  <div className="reporterEmail">{report.reporter_email}</div>
                </div>
              </td>
              <td className="tableCell">
                <span className={`badge ${getTypeClass(report.type)}`}>
                  {getTypeLabel(report.type)}
                </span>
              </td>
              <td className="tableCell">
                <span
                  className={`badge uppercase ${getSeverityClass(
                    report.severity
                  )}`}
                >
                  {report.severity}
                </span>
              </td>
              <td className="tableCell">
                <p className="message">{report.message}</p>
              </td>
              <td className="tableCell">
                <div className="targetInfo">
                  <div className="targetIcon">
                    {getTargetIcon(report.targetType)}
                  </div>
                  <div className="targetDetails">
                    <div className="targetType">{report.targetType}</div>
                    <div className="targetId">{report.targetId}</div>
                  </div>
                </div>
              </td>
              <td className="tableCell">
                <span
                  className={`badge statusBadge ${getStatusClass(
                    report.status
                  )}`}
                >
                  {getStatusIcon(report.status)}
                  <span className="statusText">
                    {report.status.replace("_", " ")}
                  </span>
                </span>
              </td>
              <td className="tableCell">
                <span className="date">{report.createdAt}</span>
              </td>
              <td className="tableCell">
                <div className="actions">
                  <select
                    value={report.status}
                    onChange={(e) => onStatusChange(report.id,e.target.value.toUpperCase())}
                    className="statusSelect"
                  >
                    <option value="pending">Pending</option>
                    <option value="under_review">Under Review</option>
                    <option value="resolved">Resolved</option>
                    <option value="dismissed">Dismissed</option>
                  </select>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
