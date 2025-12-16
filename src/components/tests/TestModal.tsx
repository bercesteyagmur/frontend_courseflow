import { X } from "lucide-react";
import { TestModalProps } from "../../types/testsTypes";
import "./tests.css";

export default function TestModal({
  isOpen,
  onClose,
  title,
  children,
  footer,
  maxWidth = "48rem",
  testId,
}: TestModalProps) {
  if (!isOpen) return null;

  return (
    <div className="test-modal-overlay" data-testid={testId || "test-modal"}>
      <div className="test-modal-backdrop" onClick={onClose} />
      <div className="test-modal-content" style={{ maxWidth: maxWidth }}>
        <div className="test-modal-body">
          <div className="test-modal-header">
            <h2 className="h4 mb-0">{title}</h2>
            <button
              type="button"
              onClick={onClose}
              className="btn btn-sm btn-link p-0 test-modal-close-btn"
              aria-label="Close modal"
            >
              <X size={20} />
            </button>
          </div>

          {children}

          {footer && <div className="test-modal-footer">{footer}</div>}
        </div>
      </div>
    </div>
  );
}
