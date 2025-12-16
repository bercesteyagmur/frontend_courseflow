import { useEffect, useState } from "react";
import useShortTest from "../hooks/useShortTest";
import { ShortTestModalProps, SubmissionResult } from "../types/testsTypes";

export const ShortTestModal = ({
  testId,
  show,
  onClose,
}: ShortTestModalProps) => {
  const {
    testDetails,
    questions,
    currentAttempt,
    answers,
    remainingAttempts,
    loading,
    error,
    fetchTestDetails,
    fetchRemainingAttempts,
    handleStartAttempt,
    handleSubmitAttempt,
    updateAnswer,
    cancelAttempt,
    resetTest,
  } = useShortTest(testId);

  const [submissionResult, setSubmissionResult] =
    useState<SubmissionResult | null>(null);

  useEffect(() => {
    if (show && testId) {
      fetchTestDetails();
      fetchRemainingAttempts();
      setSubmissionResult(null);
    }
  }, [show, testId, fetchTestDetails, fetchRemainingAttempts]);

  const handleStartClick = async () => {
    const attempt = await handleStartAttempt();
    if (!attempt) return;
    setSubmissionResult(null);
  };

  const handleSubmitClick = async () => {
    const result = await handleSubmitAttempt();
    if (result) {
      setSubmissionResult(result);
    }
  };

  const handleClose = async () => {
    // Cancel any in-progress attempt
    if (currentAttempt) {
      try {
        await cancelAttempt();
      } catch (err) {
        console.error("Failed to cancel attempt:", err);
      }
    }

    await resetTest();
    setSubmissionResult(null);
    onClose();
  };

  if (!show) return null;

  const isTestStarted = currentAttempt !== null;
  const isSubmitted = submissionResult !== null;

  const getStatusBadgeClass = (status: string | null): string => {
    switch (status) {
      case "PASSED":
        return "bg-success";
      case "FAILED":
        return "bg-danger";
      case "IN_PROGRESS":
        return "bg-warning";
      default:
        return "bg-secondary";
    }
  };

  return (
    <>
      <div
        className="modal-backdrop fade show"
        onClick={handleClose}
        style={{ zIndex: 1040 }}
      ></div>
      <div
        className="modal fade show"
        id="shortTestModal"
        tabIndex={-1}
        style={{ display: "block", zIndex: 2000 }}
        aria-labelledby="shortTestModalLabel"
        aria-hidden="false"
      >
        <div className="modal-dialog modal-lg">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title" id="shortTestModalLabel">
                {testDetails?.title || "Test"}
              </h5>
              <button
                type="button"
                className="btn-close"
                onClick={handleClose}
                aria-label="Close"
              ></button>
            </div>
            <div className="modal-body">
              {loading && (
                <div className="text-center py-3">
                  <div className="spinner-border" role="status">
                    <span className="visually-hidden">Loading...</span>
                  </div>
                </div>
              )}

              {error && (
                <div className="alert alert-danger" role="alert">
                  {error}
                </div>
              )}

              {!loading && !error && !isTestStarted && testDetails && (
                <div>
                  <p className="mb-2">{testDetails.description}</p>
                  <div className="mb-3">
                    {testDetails.timeLimitMinutes && (
                      <p className="mb-1">
                        <strong>Time Limit:</strong>{" "}
                        {testDetails.timeLimitMinutes} minutes
                      </p>
                    )}
                    {testDetails.passingScore && (
                      <p className="mb-1">
                        <strong>Passing Score:</strong>{" "}
                        {testDetails.passingScore}%
                      </p>
                    )}
                    {remainingAttempts !== null && (
                      <p className="mb-1">
                        <strong>Remaining Attempts:</strong> {remainingAttempts}
                      </p>
                    )}
                  </div>
                </div>
              )}

              {!loading &&
                !error &&
                isTestStarted &&
                !isSubmitted &&
                questions.length > 0 && (
                  <div>
                    <h6 className="mb-3">Answer the questions below:</h6>
                    {questions.map((question, index) => (
                      <div
                        key={question.questionId}
                        className="mb-4 p-3 border rounded"
                      >
                        <div className="d-flex justify-content-between align-items-start mb-2">
                          <h6 className="mb-0">
                            Question {index + 1} ({question.points} points)
                          </h6>
                          {question.isRequired && (
                            <span className="badge bg-danger">Required</span>
                          )}
                        </div>
                        <p className="mb-3">{question.questionName}</p>

                        {question.questionType === "TRUE_FALSE" && (
                          <div className="btn-group" role="group">
                            <input
                              type="radio"
                              className="btn-check"
                              name={`question-${question.questionId}`}
                              id={`true-${question.questionId}`}
                              value="true"
                              checked={answers[question.questionId] === "true"}
                              onChange={(e) =>
                                updateAnswer(
                                  question.questionId,
                                  e.target.value
                                )
                              }
                            />
                            <label
                              className="btn btn-outline-primary"
                              htmlFor={`true-${question.questionId}`}
                            >
                              True
                            </label>
                            <input
                              type="radio"
                              className="btn-check"
                              name={`question-${question.questionId}`}
                              id={`false-${question.questionId}`}
                              value="false"
                              checked={answers[question.questionId] === "false"}
                              onChange={(e) =>
                                updateAnswer(
                                  question.questionId,
                                  e.target.value
                                )
                              }
                            />
                            <label
                              className="btn btn-outline-primary"
                              htmlFor={`false-${question.questionId}`}
                            >
                              False
                            </label>
                          </div>
                        )}

                        {question.questionType === "MULTIPLE_CHOICE" && (
                          <div>
                            {question.options && question.options.length > 0 ? (
                              <div className="list-group">
                                {question.options
                                  .sort(
                                    (a, b) =>
                                      (a.position || 0) - (b.position || 0)
                                  )
                                  .map((option) => {
                                    // Determine if this question allows multiple selections
                                    // Default to false (single selection) if allowMultiple is null/undefined
                                    const allowsMultiple =
                                      question.allowMultiple === true;

                                    // For single selection (radio): check if this exact option is selected
                                    // For multiple selection (checkbox): check if this option is in the comma-separated list
                                    const isSelected = allowsMultiple
                                      ? (answers[question.questionId] || "")
                                          .split(",")
                                          .map((id) => id.trim())
                                          .includes(String(option.optionId))
                                      : answers[question.questionId] ===
                                        String(option.optionId);

                                    return (
                                      <label
                                        key={option.optionId}
                                        className="list-group-item d-flex align-items-center"
                                        style={{ cursor: "pointer" }}
                                      >
                                        <input
                                          type={
                                            allowsMultiple
                                              ? "checkbox"
                                              : "radio"
                                          }
                                          className="form-check-input me-3"
                                          name={
                                            allowsMultiple
                                              ? undefined
                                              : `question-${question.questionId}`
                                          }
                                          value={option.optionId}
                                          checked={isSelected}
                                          onChange={(e) => {
                                            if (allowsMultiple) {
                                              // Handle multiple selection (checkboxes)
                                              const currentAnswers = (
                                                answers[question.questionId] ||
                                                ""
                                              )
                                                .split(",")
                                                .filter(
                                                  (id) => id.trim() !== ""
                                                );

                                              if (e.target.checked) {
                                                // Add this option if not already present
                                                if (
                                                  !currentAnswers.includes(
                                                    String(option.optionId)
                                                  )
                                                ) {
                                                  currentAnswers.push(
                                                    String(option.optionId)
                                                  );
                                                }
                                              } else {
                                                // Remove this option
                                                const index =
                                                  currentAnswers.indexOf(
                                                    String(option.optionId)
                                                  );
                                                if (index > -1) {
                                                  currentAnswers.splice(
                                                    index,
                                                    1
                                                  );
                                                }
                                              }

                                              updateAnswer(
                                                question.questionId,
                                                currentAnswers.join(",")
                                              );
                                            } else {
                                              // Handle single selection (radio buttons)
                                              updateAnswer(
                                                question.questionId,
                                                e.target.value
                                              );
                                            }
                                          }}
                                        />
                                        <span>{option.text}</span>
                                      </label>
                                    );
                                  })}
                              </div>
                            ) : (
                              <div className="alert alert-warning">
                                Options are not available. Please contact your
                                instructor.
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}

              {!loading && !error && isSubmitted && submissionResult && (
                <div>
                  <h6 className="mb-3">Test Results</h6>
                  <div className="card mb-3">
                    <div className="card-body">
                      <div className="d-flex justify-content-between align-items-center mb-2">
                        <h5 className="mb-0">
                          Score: {submissionResult.score ?? "N/A"}
                        </h5>
                        {submissionResult.status && (
                          <span
                            className={`badge ${getStatusBadgeClass(submissionResult.status)}`}
                          >
                            {submissionResult.status}
                          </span>
                        )}
                      </div>
                      {testDetails?.passingScore && (
                        <p className="mb-0 text-muted">
                          Passing Score: {testDetails.passingScore}%
                        </p>
                      )}
                      {submissionResult.durationSeconds && (
                        <p className="mb-0 text-muted">
                          Time taken:{" "}
                          {Math.floor(submissionResult.durationSeconds / 60)}{" "}
                          minutes {submissionResult.durationSeconds % 60}{" "}
                          seconds
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
            <div className="modal-footer">
              {!isTestStarted && (
                <button
                  type="button"
                  className="btn btn-primary me-auto"
                  onClick={handleStartClick}
                  disabled={loading || remainingAttempts === 0}
                >
                  {remainingAttempts === 0 ? "No attempts left" : "Start Test"}
                </button>
              )}
              {isTestStarted && !isSubmitted && (
                <button
                  type="button"
                  className="btn btn-success me-auto"
                  onClick={handleSubmitClick}
                  disabled={loading}
                >
                  Submit Test
                </button>
              )}
              <button
                type="button"
                className="btn btn-secondary"
                onClick={handleClose}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
