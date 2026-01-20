import React from "react";

export default function CreateLessonButton({ onClick, children }) {
  return (
    <button className="btn btn-accent" onClick={onClick}>
      {children || "Create new lesson"}
    </button>
  );
}
