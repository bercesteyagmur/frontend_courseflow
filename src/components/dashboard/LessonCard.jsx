import React from "react";

export default function LessonCard({
  title,
  imageUrl,
  meta,
  actionText,
  onAction,
  footer,
}) {
  return (
    <div className="lesson-card">
      {imageUrl && <img src={imageUrl} alt={title} className="lesson-img" />}
      <div className="lesson-body">
        <h4 className="lesson-title">{title}</h4>
        {meta && <div className="lesson-meta">{meta}</div>}
      </div>
      <div className="lesson-foot">
        {footer && <span className="lesson-footer">{footer}</span>}
        {onAction && (
          <button className="btn btn-primary" onClick={onAction}>
            {actionText || "Open"}
          </button>
        )}
      </div>
    </div>
  );
}
