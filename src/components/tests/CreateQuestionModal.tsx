import { useState } from "react";
import TestModal from "./TestModal";
import { createQuestion } from "../../api/shortTestService";
import {
  CreateQuestionOptionDto,
  CreateQuestionModalProps,
} from "../../types/testsTypes";
import { validateQuestion } from "../../util/testUtils";
import "./tests.css";

export default function CreateQuestionModal({
  isOpen,
  onClose,
  onQuestionCreated,
}: CreateQuestionModalProps) {
  const [questionName, setQuestionName] = useState("");
  const [questionType, setQuestionType] = useState<
    "TRUE_FALSE" | "MULTIPLE_CHOICE"
  >("TRUE_FALSE");
  const [difficulty, setDifficulty] = useState<"EASY" | "MEDIUM" | "HARD">(
    "EASY"
  );
  const [trueFalseCorrect, setTrueFalseCorrect] = useState(true);
  const [allowMultiple, setAllowMultiple] = useState(false);
  const [randomizeOptions, setRandomizeOptions] = useState(false);
  const [options, setOptions] = useState<CreateQuestionOptionDto[]>([
    { optionText: "", isCorrect: false, position: null },
    { optionText: "", isCorrect: false, position: null },
  ]);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const resetForm = () => {
    setQuestionName("");
    setQuestionType("TRUE_FALSE");
    setDifficulty("EASY");
    setTrueFalseCorrect(true);
    setAllowMultiple(false);
    setRandomizeOptions(false);
    setOptions([
      { optionText: "", isCorrect: false, position: null },
      { optionText: "", isCorrect: false, position: null },
    ]);
    setError(null);
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  const addOption = () => {
    setOptions([
      ...options,
      { optionText: "", isCorrect: false, position: null },
    ]);
  };

  const removeOption = (index: number) => {
    if (options.length > 2) {
      setOptions(options.filter((_, i: number) => i !== index));
    }
  };

  const updateOption = (
    index: number,
    field: keyof CreateQuestionOptionDto,
    value: string | boolean
  ) => {
    const updated = [...options];
    updated[index] = { ...updated[index], [field]: value };
    setOptions(updated);
  };

  const handleSave = async () => {
    setError(null);

    const validation = validateQuestion(questionName, questionType, options);
    if (!validation.isValid) {
      setError(validation.error || "Validation failed");
      return;
    }

    const payload = {
      questionName: questionName.trim(),
      questionType,
      difficulty,
      ...(questionType === "TRUE_FALSE"
        ? {
            trueFalseData: {
              correctValue: trueFalseCorrect,
            },
          }
        : {
            multipleChoiceData: {
              allowMultiple,
              randomizeOptions,
              options: options
                .filter((opt) => opt.optionText.trim())
                .map((opt, index: number) => ({
                  optionText: opt.optionText.trim(),
                  isCorrect: opt.isCorrect,
                  position: index + 1,
                })),
            },
          }),
    };

    setSaving(true);
    try {
      await createQuestion(payload);
      resetForm();
      onQuestionCreated();
      onClose();
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Could not create question";
      setError(errorMessage);
      console.error("Failed to create question:", err);
    } finally {
      setSaving(false);
    }
  };

  const footer = (
    <>
      <button
        type="button"
        className="btn btn-secondary"
        onClick={handleClose}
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
        {saving ? "Creating..." : "Create Question"}
      </button>
    </>
  );

  return (
    <TestModal
      isOpen={isOpen}
      onClose={handleClose}
      title="Create Question"
      footer={footer}
      testId="create-question-modal"
    >
      {error && (
        <div className="alert alert-danger mb-4" role="alert">
          {error}
        </div>
      )}

      <div className="mb-4">
        <label htmlFor="question-name" className="form-label">
          Question *
        </label>
        <textarea
          id="question-name"
          className="form-control"
          rows={3}
          placeholder="Enter your question"
          value={questionName}
          onChange={(e) => setQuestionName(e.target.value)}
          disabled={saving}
        />
      </div>

      <div className="mb-4">
        <label htmlFor="question-type" className="form-label">
          Question Type
        </label>
        <select
          id="question-type"
          className="form-select"
          value={questionType}
          onChange={(e) =>
            setQuestionType(e.target.value as "TRUE_FALSE" | "MULTIPLE_CHOICE")
          }
          disabled={saving}
        >
          <option value="TRUE_FALSE">True/False</option>
          <option value="MULTIPLE_CHOICE">Multiple Choice</option>
        </select>
      </div>

      <div className="mb-4">
        <label htmlFor="difficulty" className="form-label">
          Difficulty
        </label>
        <select
          id="difficulty"
          className="form-select"
          value={difficulty}
          onChange={(e) =>
            setDifficulty(e.target.value as "EASY" | "MEDIUM" | "HARD")
          }
          disabled={saving}
        >
          <option value="EASY">Easy</option>
          <option value="MEDIUM">Medium</option>
          <option value="HARD">Hard</option>
        </select>
      </div>

      {questionType === "TRUE_FALSE" && (
        <div className="mb-4">
          <label className="form-label">Correct Answer</label>
          <div className="btn-group w-100" role="group">
            <input
              type="radio"
              className="btn-check"
              name="trueFalse"
              id="true"
              checked={trueFalseCorrect === true}
              onChange={() => setTrueFalseCorrect(true)}
              disabled={saving}
            />
            <label className="btn btn-outline-primary" htmlFor="true">
              True
            </label>
            <input
              type="radio"
              className="btn-check"
              name="trueFalse"
              id="false"
              checked={trueFalseCorrect === false}
              onChange={() => setTrueFalseCorrect(false)}
              disabled={saving}
            />
            <label className="btn btn-outline-primary" htmlFor="false">
              False
            </label>
          </div>
        </div>
      )}

      {questionType === "MULTIPLE_CHOICE" && (
        <>
          <div className="mb-3 form-check">
            <input
              type="checkbox"
              className="form-check-input"
              id="allowMultiple"
              checked={allowMultiple}
              onChange={(e) => setAllowMultiple(e.target.checked)}
              disabled={saving}
            />
            <label className="form-check-label" htmlFor="allowMultiple">
              Allow multiple selections
            </label>
          </div>

          <div className="mb-3 form-check">
            <input
              type="checkbox"
              className="form-check-input"
              id="randomizeOptions"
              checked={randomizeOptions}
              onChange={(e) => setRandomizeOptions(e.target.checked)}
              disabled={saving}
            />
            <label className="form-check-label" htmlFor="randomizeOptions">
              Randomize option order
            </label>
          </div>

          <div className="mb-4">
            <div className="d-flex justify-content-between align-items-center mb-2">
              <label className="form-label mb-0">Options</label>
              <button
                type="button"
                className="btn btn-sm btn-outline-primary"
                onClick={addOption}
                disabled={saving}
              >
                + Add Option
              </button>
            </div>
            {options.map((option, index) => (
              <div key={index} className="mb-2 d-flex gap-2 align-items-start">
                <input
                  type="text"
                  className="form-control"
                  placeholder={`Option ${index + 1}`}
                  value={option.optionText}
                  onChange={(e) =>
                    updateOption(index, "optionText", e.target.value)
                  }
                  disabled={saving}
                />
                <div className="form-check d-flex align-items-center">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    id={`correct-${index}`}
                    checked={option.isCorrect}
                    onChange={(e) =>
                      updateOption(index, "isCorrect", e.target.checked)
                    }
                    disabled={saving}
                  />
                  <label
                    className="form-check-label small"
                    htmlFor={`correct-${index}`}
                  >
                    Correct
                  </label>
                </div>
                {options.length > 2 && (
                  <button
                    type="button"
                    className="btn btn-sm btn-outline-danger"
                    onClick={() => removeOption(index)}
                    disabled={saving}
                  >
                    Remove
                  </button>
                )}
              </div>
            ))}
          </div>
        </>
      )}
    </TestModal>
  );
}
