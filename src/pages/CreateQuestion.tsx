import { useState } from "react";
import { useNavigate } from "react-router-dom";
import useAxiosPrivate from "../hooks/useAxiosPrivate";
import { CreateQuestionOptionDto } from "../types/testsTypes";

export default function CreateQuestion() {
  const axiosPrivate = useAxiosPrivate();
  const navigate = useNavigate();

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
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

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

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    if (!questionName.trim()) {
      setError("Question name is required.");
      return;
    }

    if (questionType === "MULTIPLE_CHOICE") {
      const validOptions = options.filter((opt) => opt.optionText.trim());
      if (validOptions.length < 2) {
        setError("Multiple choice questions need at least 2 options.");
        return;
      }
      const hasCorrect = validOptions.some((opt) => opt.isCorrect);
      if (!hasCorrect) {
        setError("At least one option must be marked as correct.");
        return;
      }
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

    setLoading(true);
    try {
      await axiosPrivate.post("/questions", payload);
      navigate("/dashboard/teacher");
    } catch (err: unknown) {
      console.error("Failed to create question:", err);
      setError("Could not create question. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="create-lesson-page">
      <div className="container create-lesson-container">
        <h1 className="create-lesson-title">Create Question</h1>

        {error && (
          <div className="alert alert-danger" role="alert">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label create-lesson-label">Question</label>
            <textarea
              className="form-control create-lesson-input"
              rows={3}
              placeholder="Enter your question"
              value={questionName}
              onChange={(e) => setQuestionName(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <label className="form-label create-lesson-label">
              Question Type
            </label>
            <select
              className="form-select create-lesson-input"
              value={questionType}
              onChange={(e) =>
                setQuestionType(
                  e.target.value as "TRUE_FALSE" | "MULTIPLE_CHOICE"
                )
              }
            >
              <option value="TRUE_FALSE">True/False</option>
              <option value="MULTIPLE_CHOICE">Multiple Choice</option>
            </select>
          </div>

          <div className="mb-3">
            <label className="form-label create-lesson-label">Difficulty</label>
            <select
              className="form-select create-lesson-input"
              value={difficulty}
              onChange={(e) =>
                setDifficulty(e.target.value as "EASY" | "MEDIUM" | "HARD")
              }
            >
              <option value="EASY">Easy</option>
              <option value="MEDIUM">Medium</option>
              <option value="HARD">Hard</option>
            </select>
          </div>

          {questionType === "TRUE_FALSE" && (
            <div className="mb-3">
              <label className="form-label create-lesson-label">
                Correct Answer
              </label>
              <div className="btn-group w-100" role="group">
                <input
                  type="radio"
                  className="btn-check"
                  name="trueFalse"
                  id="true"
                  checked={trueFalseCorrect === true}
                  onChange={() => setTrueFalseCorrect(true)}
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
                />
                <label
                  className="form-check-label create-lesson-label"
                  htmlFor="allowMultiple"
                >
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
                />
                <label
                  className="form-check-label create-lesson-label"
                  htmlFor="randomizeOptions"
                >
                  Randomize option order
                </label>
              </div>

              <div className="mb-3">
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <label className="form-label create-lesson-label mb-0">
                    Options
                  </label>
                  <button
                    type="button"
                    className="btn btn-sm btn-outline-primary"
                    onClick={addOption}
                  >
                    + Add Option
                  </button>
                </div>
                {options.map((option, index) => (
                  <div
                    key={index}
                    className="mb-2 d-flex gap-2 align-items-start"
                  >
                    <input
                      type="text"
                      className="form-control"
                      placeholder={`Option ${index + 1}`}
                      value={option.optionText}
                      onChange={(e) =>
                        updateOption(index, "optionText", e.target.value)
                      }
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
                      >
                        Remove
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </>
          )}

          <div className="text-center mb-5">
            <button
              type="submit"
              className="btn btn-primary btn-lg"
              disabled={loading}
            >
              {loading ? "Creating..." : "Create Question"}
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
