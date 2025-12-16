import { useEffect, useState } from "react";
import TestModal from "./TestModal";
import QuestionSelector, { QuestionList } from "./QuestionSelector";
import {
  updateTest,
  addQuestionsToTest,
  removeQuestionFromTest,
} from "../../api/shortTestService";
import { EditTestModalProps } from "../../types/testsTypes";
import { useMyQuestions, useTestQuestions } from "../../hooks/useTestData";
import { validateTestTitle } from "../../util/testUtils";
import "./tests.css";

export default function EditTestModal({
  isOpen,
  onClose,
  test,
  onTestUpdated,
}: EditTestModalProps) {
  const [title, setTitle] = useState<string>("");
  const [description, setDescription] = useState<string>("");
  const [selectedQuestionIds, setSelectedQuestionIds] = useState<number[]>([]);
  const [saving, setSaving] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const {
    questions: availableQuestions,
    loading: loadingQuestions,
    reload: reloadQuestions,
  } = useMyQuestions();
  const {
    questions: currentQuestions,
    loading: loadingCurrentQuestions,
    reload: reloadCurrentQuestions,
  } = useTestQuestions(test?.id || null);

  useEffect(() => {
    if (isOpen && test) {
      setTitle(test.title || "");
      setDescription(test.description || "");
      setSelectedQuestionIds([]);
      setError(null);
      reloadCurrentQuestions();
      reloadQuestions();
    }
  }, [isOpen, test?.id]);

  const handleRemoveQuestion = async (questionId: number) => {
    if (!test) return;

    try {
      await removeQuestionFromTest(test.id, questionId);
      await reloadCurrentQuestions();
    } catch (err) {
      console.error("Error removing question:", err);
      alert("Failed to remove question. Please try again.");
    }
  };

  const handleAddQuestions = async () => {
    if (!test || selectedQuestionIds.length === 0) return;

    try {
      await addQuestionsToTest(test.id, selectedQuestionIds);
      setSelectedQuestionIds([]);
      await reloadCurrentQuestions();
      await reloadQuestions();
    } catch (err) {
      console.error("Error adding questions:", err);
      alert("Failed to add questions. Please try again.");
    }
  };

  const handleSave = async () => {
    if (!test) return;

    const validation = validateTestTitle(title);
    if (!validation.isValid) {
      setError(validation.error || "Validation failed");
      return;
    }

    try {
      setSaving(true);
      setError(null);

      await updateTest(test.id, {
        title: title.trim(),
        description: description.trim() || null,
      });

      onTestUpdated();
      onClose();
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Failed to update test";
      setError(errorMessage);
      console.error("Error updating test:", err);
    } finally {
      setSaving(false);
    }
  };

  const currentQuestionIds = currentQuestions.map((q) => q.questionId);
  const loading = loadingQuestions || loadingCurrentQuestions;

  if (!test) return null;

  const footer = (
    <>
      <button
        type="button"
        className="btn btn-secondary"
        onClick={onClose}
        disabled={saving}
      >
        Cancel
      </button>
      <button
        type="button"
        className="btn btn-primary"
        onClick={handleSave}
        disabled={saving}
      >
        {saving ? "Saving..." : "Save Changes"}
      </button>
    </>
  );

  return (
    <TestModal
      isOpen={isOpen}
      onClose={onClose}
      title={`Edit Test: ${test.title}`}
      footer={footer}
      testId="edit-test-modal"
    >
      {error && (
        <div className="alert alert-danger mb-4" role="alert">
          {error}
        </div>
      )}

      <div className="mb-4">
        <label htmlFor="test-title" className="form-label">
          Test Title *
        </label>
        <input
          id="test-title"
          type="text"
          className="form-control"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter test title"
          disabled={saving}
        />
      </div>

      <div className="mb-4">
        <label htmlFor="test-description" className="form-label">
          Description
        </label>
        <textarea
          id="test-description"
          className="form-control"
          rows={3}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Enter test description (optional)"
          disabled={saving}
        />
      </div>

      <div className="mb-4">
        <h5 className="mb-3">Current Questions ({currentQuestions.length})</h5>
        <QuestionList
          questions={currentQuestions}
          onRemove={handleRemoveQuestion}
          loading={loadingCurrentQuestions}
          disabled={saving}
        />
      </div>

      <div className="mb-4">
        <h5 className="mb-3">Add Questions</h5>
        <QuestionSelector
          availableQuestions={availableQuestions}
          currentQuestionIds={currentQuestionIds}
          selectedQuestionIds={selectedQuestionIds}
          onSelectionChange={setSelectedQuestionIds}
          onAdd={handleAddQuestions}
          loading={loadingQuestions}
          disabled={saving}
        />
      </div>
    </TestModal>
  );
}
