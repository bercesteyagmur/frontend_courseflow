import { useState, useEffect } from "react";
import TestModal from "./TestModal";
import { createTest, addQuestionsToTest } from "../../api/shortTestService";
import { useMyQuestions } from "../../hooks/useTestData";
import { CreateTestModalProps } from "../../types/testsTypes";
import { validateCreateTest } from "../../util/testUtils";
import ErrorAlert from "./ErrorAlert";
import ModalFooter from "./ModalFooter";
import useAchievement from "../../hooks/useAchievement";
import "./tests.css";

export default function CreateTestModal({
  isOpen,
  onClose,
  onTestCreated,
}: CreateTestModalProps) {
  const { questions: availableQuestions, loading: loadingQuestions, reload: reloadQuestions } =
    useMyQuestions();
  
  useEffect(() => {
    if (isOpen) {
      reloadQuestions();
    }
  }, [isOpen, reloadQuestions]);
  const achievementContext = useAchievement();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [timeLimitMinutes, setTimeLimitMinutes] = useState("");
  const [passingScore, setPassingScore] = useState("");
  const [maxAttempts, setMaxAttempts] = useState("");
  const [isAvailable, setIsAvailable] = useState(true);
  const [selectedQuestionIds, setSelectedQuestionIds] = useState<number[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const resetForm = () => {
    setTitle("");
    setDescription("");
    setTimeLimitMinutes("");
    setPassingScore("");
    setMaxAttempts("");
    setIsAvailable(true);
    setSelectedQuestionIds([]);
    setError(null);
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  const handleSave = async () => {
    setError(null);

    const validation = validateCreateTest(title, passingScore, selectedQuestionIds);
    if (!validation.isValid) {
      setError(validation.error || "Validation failed");
      return;
    }

    const payload = {
      title: title.trim(),
      description: description.trim() || null,
      timeLimitMinutes: timeLimitMinutes ? Number(timeLimitMinutes) : null,
      passingScore: Number(passingScore),
      maxAttempts: maxAttempts ? Number(maxAttempts) : null,
      isAvailable,
    };

    setSaving(true);
    try {
      const response = await createTest(payload);
      const testId = response.id;

      setTimeout(() => {
        achievementContext?.checkNow?.();
      }, 1500);

      await addQuestionsToTest(testId, selectedQuestionIds);

      setTimeout(() => {
        achievementContext?.checkNow?.();
      }, 1500);

      resetForm();
      onTestCreated();
      onClose();
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Could not create test";
      setError(errorMessage);
      console.error("Failed to create test:", err);
    } finally {
      setSaving(false);
    }
  };

  const toggleQuestion = (questionId: number) => {
    setSelectedQuestionIds((prev) =>
      prev.includes(questionId)
        ? prev.filter((id) => id !== questionId)
        : [...prev, questionId]
    );
  };

  const footer = (
    <ModalFooter
      onCancel={handleClose}
      onSave={handleSave}
      saveLabel="Create Test"
      saving={saving}
    />
  );

  return (
    <TestModal
      isOpen={isOpen}
      onClose={handleClose}
      title="Create Test"
      footer={footer}
      testId="create-test-modal"
    >
      <ErrorAlert message={error} />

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

      <div className="row mb-4">
        <div className="col-md-6">
          <label htmlFor="time-limit" className="form-label">
            Time Limit (minutes)
          </label>
          <input
            id="time-limit"
            type="number"
            className="form-control"
            value={timeLimitMinutes}
            onChange={(e) => setTimeLimitMinutes(e.target.value)}
            placeholder="Optional"
            disabled={saving}
          />
        </div>
        <div className="col-md-6">
          <label htmlFor="passing-score" className="form-label">
            Passing Score *
          </label>
          <input
            id="passing-score"
            type="number"
            className="form-control"
            value={passingScore}
            onChange={(e) => setPassingScore(e.target.value)}
            placeholder="e.g., 100"
            disabled={saving}
          />
        </div>
      </div>

      <div className="row mb-4">
        <div className="col-md-6">
          <label htmlFor="max-attempts" className="form-label">
            Max Attempts
          </label>
          <input
            id="max-attempts"
            type="number"
            className="form-control"
            value={maxAttempts}
            onChange={(e) => setMaxAttempts(e.target.value)}
            placeholder="Optional"
            disabled={saving}
          />
        </div>
        <div className="col-md-6">
          <div className="form-check mt-4">
            <input
              className="form-check-input"
              type="checkbox"
              id="is-available"
              checked={isAvailable}
              onChange={(e) => setIsAvailable(e.target.checked)}
              disabled={saving}
            />
            <label className="form-check-label" htmlFor="is-available">
              Make available immediately
            </label>
          </div>
        </div>
      </div>

      <div className="mb-4">
        <h5 className="mb-3">Select Questions</h5>
        {loadingQuestions ? (
          <p className="text-muted">Loading questions...</p>
        ) : availableQuestions.length === 0 ? (
          <p className="text-muted">
            No questions available. Create questions first.
          </p>
        ) : (
          <>
            <div
              className="list-group mb-3"
              style={{ maxHeight: "300px", overflowY: "auto" }}
            >
              {availableQuestions.map((q) => (
                <div
                  key={q.questionId}
                  className="list-group-item d-flex justify-content-between align-items-center"
                >
                  <div>
                    <div className="fw-bold">{q.questionName}</div>
                    <small className="text-muted">
                      {q.questionType} - {q.difficulty}
                    </small>
                  </div>
                  <input
                    type="checkbox"
                    checked={selectedQuestionIds.includes(q.questionId)}
                    onChange={() => toggleQuestion(q.questionId)}
                    disabled={saving}
                  />
                </div>
              ))}
            </div>
            {selectedQuestionIds.length > 0 && (
              <p className="text-muted">
                {selectedQuestionIds.length} question
                {selectedQuestionIds.length !== 1 ? "s" : ""} selected
              </p>
            )}
          </>
        )}
      </div>
    </TestModal>
  );
}
