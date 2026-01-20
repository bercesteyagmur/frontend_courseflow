// components/tests/ShortTestModal.tsx
import { useEffect, useState, useRef } from "react";

import useShortTest from "../../hooks/useShortTest";
import { ShortTestModalProps, SubmissionResult } from "../../types/testsTypes";
import { getStatusBadgeClass, formatTime } from "../../util/testUtils";
import QuestionAnswerInput from "./QuestionAnswerInput";
import ErrorAlert from "./ErrorAlert";
import LoadingSpinner from "./LoadingSpinner";
import useAchievement from "../../hooks/useAchievement";
import { AchievementContextType } from "../../types/achievementTypes";

export const ShortTestModal = ({
  testId,
  show,
  onClose,
}: ShortTestModalProps) => {
  const achievementContext = useAchievement() as AchievementContextType | null;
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
  const [timeRemaining, setTimeRemaining] = useState<number | null>(null);
  const timerIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const hasAutoSubmittedRef = useRef<boolean>(false);
  const localStartTimeRef = useRef<number | null>(null);
  const submitHandlerRef = useRef<() => Promise<void>>(() => Promise.resolve());

  useEffect(() => {
    if (show && testId) {
      fetchTestDetails();
      fetchRemainingAttempts();
      setSubmissionResult(null);
      hasAutoSubmittedRef.current = false;
      localStartTimeRef.current = null;
    }
  }, [show, testId, fetchTestDetails, fetchRemainingAttempts]);

  useEffect(() => {
    if (!currentAttempt || !testDetails?.timeLimitMinutes || submissionResult) {
      setTimeRemaining(null);
      if (timerIntervalRef.current) {
        clearInterval(timerIntervalRef.current);
        timerIntervalRef.current = null;
      }
      return;
    }

    const timeLimitMinutes = testDetails.timeLimitMinutes;
    if (!timeLimitMinutes || timeLimitMinutes <= 0) {
      setTimeRemaining(null);
      return;
    }

    const getStartTime = (): number => {
      if (localStartTimeRef.current) {
        return localStartTimeRef.current;
      }

      if (currentAttempt.startedAt) {
        const parsed = new Date(currentAttempt.startedAt).getTime();
        if (!isNaN(parsed)) {
          localStartTimeRef.current = parsed;
          return parsed;
        }
      }

      return Date.now();
    };

    const startTime = getStartTime();
    const timeLimitMs = timeLimitMinutes * 60 * 1000;

    const calculateRemainingTime = (): number => {
      const elapsed = Date.now() - startTime;
      const remaining = Math.max(0, timeLimitMs - elapsed);
      return Math.floor(remaining / 1000);
    };

    const updateTimer = () => {
      const remaining = calculateRemainingTime();
      setTimeRemaining(remaining);

      if (remaining <= 0 && !hasAutoSubmittedRef.current) {
        hasAutoSubmittedRef.current = true;
        submitHandlerRef.current();
      }
    };

    updateTimer();
    timerIntervalRef.current = setInterval(updateTimer, 1000);

    return () => {
      if (timerIntervalRef.current) {
        clearInterval(timerIntervalRef.current);
        timerIntervalRef.current = null;
      }
    };
  }, [currentAttempt, testDetails?.timeLimitMinutes, submissionResult]);

  const handleStartClick = async () => {
    const attempt = await handleStartAttempt();
    if (!attempt) return;
    setSubmissionResult(null);
    hasAutoSubmittedRef.current = false;
    localStartTimeRef.current = Date.now();
  };

  const handleSubmitClick = async () => {
    if (timerIntervalRef.current) {
      clearInterval(timerIntervalRef.current);
      timerIntervalRef.current = null;
    }

    const result = await handleSubmitAttempt();
    if (result) {
      setSubmissionResult(result);
      setTimeout(() => {
        achievementContext?.checkNow?.();
      }, 1500);
    }
  };

  useEffect(() => {
    submitHandlerRef.current = async () => {
      if (timerIntervalRef.current) {
        clearInterval(timerIntervalRef.current);
        timerIntervalRef.current = null;
      }

      const result = await handleSubmitAttempt();
      if (result) {
        setSubmissionResult(result);
        setTimeout(() => {
          achievementContext?.checkNow?.();
        }, 1500);
      }
    };
  }, [handleSubmitAttempt, achievementContext]);

  const handleClose = async () => {
    if (timerIntervalRef.current) {
      clearInterval(timerIntervalRef.current);
      timerIntervalRef.current = null;
    }

    if (currentAttempt) {
      try {
        await cancelAttempt();
      } catch (err) {
        console.error("Failed to cancel attempt:", err);
      }
    }

    await resetTest();
    setSubmissionResult(null);
    hasAutoSubmittedRef.current = false;
    localStartTimeRef.current = null;
    onClose();
  };


  if (!show) return null;

  const isTestStarted = currentAttempt !== null;
  const isSubmitted = submissionResult !== null;
  const isTimeExpired = timeRemaining !== null && timeRemaining <= 0;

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
              <div className="flex-grow-1">
                <h5 className="modal-title" id="shortTestModalLabel">
                  {testDetails?.title || "Test"}
                </h5>
                {isTestStarted &&
                  !isSubmitted &&
                  testDetails?.timeLimitMinutes &&
                  timeRemaining !== null &&
                  !isNaN(timeRemaining) && (
                    <div className="mt-2">
                      <span
                        className={`badge ${
                          timeRemaining <= 60
                            ? "bg-danger"
                            : timeRemaining <= 300
                              ? "bg-warning"
                              : "bg-info"
                        }`}
                        style={{ fontSize: "1rem", padding: "0.5rem 1rem" }}
                      >
                        Time Remaining: {formatTime(timeRemaining)}
                      </span>
                    </div>
                  )}
              </div>
              <button
                type="button"
                className="btn-close"
                onClick={handleClose}
                aria-label="Close"
              ></button>
            </div>
            <div className="modal-body">
              {loading && <LoadingSpinner />}

              <ErrorAlert message={error} className="" />

              {isTimeExpired && !isSubmitted && (
                <div className="alert alert-warning" role="alert">
                  Time has expired! Your test is being submitted
                  automatically...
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
                        <h6 className="mb-2">
                          Question {index + 1} ({question.points} points)
                        </h6>
                        <p className="mb-3">{question.questionName}</p>

                        <QuestionAnswerInput
                          question={question}
                          answer={answers[question.questionId]}
                          onAnswerChange={updateAnswer}
                          disabled={loading}
                        />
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
