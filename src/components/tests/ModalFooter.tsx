import { ModalFooterProps } from "../../types/testsTypes";

export default function ModalFooter({
  onCancel,
  onSave,
  saveLabel = "Save",
  cancelLabel = "Cancel",
  saving = false,
  disabled = false,
}: ModalFooterProps) {
  return (
    <>
      <button
        type="button"
        className="btn btn-secondary"
        onClick={onCancel}
        disabled={saving || disabled}
      >
        {cancelLabel}
      </button>
      <button
        type="button"
        className="btn btn-primary"
        onClick={onSave}
        disabled={saving || disabled}
      >
        {saving ? "Saving..." : saveLabel}
      </button>
    </>
  );
}
