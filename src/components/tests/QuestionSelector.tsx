import {
  QuestionDto,
  TestQuestionDto,
  QuestionSelectorProps,
  QuestionListProps,
} from "../../types/testsTypes";
import {
  getQuestionTypeLabel,
  getDifficultyBadgeClass,
} from "../../util/testUtils";
import "./tests.css";

export default function QuestionSelector({
  availableQuestions,
  currentQuestionIds,
  selectedQuestionIds,
  onSelectionChange,
  onAdd,
  loading = false,
  disabled = false,
}: QuestionSelectorProps) {
  const questionsToAdd = availableQuestions.filter(
    (q) => !currentQuestionIds.includes(q.questionId)
  );

  if (loading) {
    return <p className="text-muted">Loading available questions...</p>;
  }

  if (questionsToAdd.length === 0) {
    return (
      <p className="text-muted">
        No additional questions available. Create more questions first.
      </p>
    );
  }

  return (
    <>
      <div className="test-question-selector">
        <label htmlFor="question-select" className="form-label">
          Select questions to add
        </label>
        <select
          id="question-select"
          className="form-select test-question-select"
          multiple
          value={selectedQuestionIds.map(String)}
          onChange={(e) => {
            const selected = Array.from(e.target.selectedOptions, (option) =>
              Number(option.value)
            );
            onSelectionChange(selected);
          }}
          disabled={disabled}
          size={5}
        >
          {questionsToAdd.map((q) => (
            <option key={q.questionId} value={q.questionId}>
              {q.questionName} ({getQuestionTypeLabel(q.questionType)} -{" "}
              {q.difficulty})
            </option>
          ))}
        </select>
        <small className="test-question-hint">
          Hold Ctrl/Cmd to select multiple questions
        </small>
      </div>
      <button
        type="button"
        className="btn btn-primary"
        onClick={onAdd}
        disabled={disabled || selectedQuestionIds.length === 0}
      >
        Add Selected Questions
      </button>
    </>
  );
}

export function QuestionList({
  questions,
  onRemove,
  loading = false,
  disabled = false,
}: QuestionListProps) {
  if (loading) {
    return <p className="text-muted">Loading questions...</p>;
  }

  if (questions.length === 0) {
    return <p className="text-muted">No questions in this test yet.</p>;
  }

  return (
    <div className="list-group test-question-list">
      {questions.map((q) => (
        <div key={q.questionId} className="list-group-item test-question-item">
          <div className="test-question-content">
            <div className="fw-bold mb-2">
              {q.questionName || "Untitled Question"}
            </div>
            <div className="test-question-badges">
              <span
                className={`badge ${getDifficultyBadgeClass(q.difficulty)}`}
              >
                {q.difficulty || "Unknown"}
              </span>
              <span className="badge bg-info">
                {getQuestionTypeLabel(q.questionType)}
              </span>
            </div>
          </div>
          <button
            type="button"
            className="btn btn-sm btn-outline-danger test-question-remove-btn"
            onClick={() => onRemove(q.questionId)}
            disabled={disabled}
          >
            Remove
          </button>
        </div>
      ))}
    </div>
  );
}
