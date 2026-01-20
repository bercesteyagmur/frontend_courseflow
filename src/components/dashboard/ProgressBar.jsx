export default function ProgressBar({ percent, label, showPercent = true }) {
  return (
    <div className="progress-card">
      {label && <div className="progress-label">{label}</div>}
      <div className="progress-track">
        <div className="progress-fill" style={{ width: `${percent}%` }} />
      </div>
      {showPercent && (
        <div className="progress-percent">{Math.round(percent)}%</div>
      )}
    </div>
  );
}
