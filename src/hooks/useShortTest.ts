import { useState, useCallback } from "react";
import useAxiosPrivate from "./useAxiosPrivate";
import {
  getTestDetails,
  getTestQuestions,
  startTestAttempt,
  submitTestAttempt,
  getRemainingAttempts, cancelTestAttempt
} from "../api/shortTestService";
import { QuestionType, Difficulty, TestStatus, TestDto, 
  QuestionOptionDto, TestQuestionDto, TestAttemptDto, 
  RemainingAttemptsDto } from "../types/testsTypes";

const useShortTest = (testId: number | null) => {
  const axiosPrivate = useAxiosPrivate();

  const [testDetails, setTestDetails] = useState<TestDto | null>(null);
  const [questions, setQuestions] = useState<TestQuestionDto[]>([]);
  const [currentAttempt, setCurrentAttempt] = useState<TestAttemptDto | null>(null);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [remainingAttempts, setRemainingAttempts] = useState<number | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  const fetchTestDetails = useCallback(async () => {
    if (!testId) return;

    setLoading(true);
    setError("");

    try {
      const details = await getTestDetails(testId);
      setTestDetails(details);
    } catch (err: any) {
      console.error("Error fetching test details:", err);
      setError(err.response?.data?.message || "Could not load test details.");
    } finally {
      setLoading(false);
    }
  }, [testId]);

  const fetchRemainingAttempts = useCallback(async () => {
    if (!testId) return;

    try {
      const data: RemainingAttemptsDto = await getRemainingAttempts(testId);
      setRemainingAttempts(data.remainingAttempts);
    } catch (err) {
      console.error("Error fetching remaining attempts:", err);
    }
  }, [testId]);

  const fetchQuestions = useCallback(async () => {
    if (!testId) return;

    setLoading(true);
    setError("");

    try {
      const questionList = await getTestQuestions(testId);
      setQuestions(questionList);
    } catch (err: any) {
      console.error("Error fetching questions:", err);
      setError(err.response?.data?.message || "Could not load questions.");
    } finally {
      setLoading(false);
    }
  }, [testId]);

  const handleStartAttempt = useCallback(async (): Promise<TestAttemptDto | null> => {
    if (!testId) return null;

    setLoading(true);
    setError("");

    try {
      const attempt = await startTestAttempt(testId);
      setCurrentAttempt(attempt);
      await fetchQuestions();
      return attempt;
    } catch (err: any) {
      console.error("Error starting test attempt:", err);
      setError(err.response?.data?.message || "Could not start test attempt.");
      return null;
    } finally {
      setLoading(false);
    }
  }, [testId, fetchQuestions]);

  const handleSubmitAttempt = useCallback(async (): Promise<TestAttemptDto | null> => {
    if (!currentAttempt || !testId) return null;

    setLoading(true);
    setError("");

    try {
      const answersArray = Object.entries(answers).map(([questionId, answer]) => ({
        questionId: Number(questionId),
        answer: String(answer),
      }));

      const result = await submitTestAttempt(
        testId,
        currentAttempt.attemptId,
        answersArray
      );
      return result;
    } catch (err: any) {
      console.error("Error submitting test attempt:", err);
      setError(err.response?.data?.message || "Could not submit test attempt.");
      return null;
    } finally {
      setLoading(false);
    }
  }, [currentAttempt, testId, answers]);

  const updateAnswer = useCallback((questionId: number, answer: string) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: answer,
    }));
  }, []);

  const cancelAttempt = useCallback(async () => {
    if (!currentAttempt || !testId) return;
    
    try {
      await cancelTestAttempt(testId, currentAttempt.attemptId);
    } catch (err: any) {
      console.error("Error cancelling attempt:", err);
      // Don't throw - just log, we're resetting anyway
    }
  }, [currentAttempt, testId]);

  const resetTest = useCallback(async () => {
    // Cancel any in-progress attempt before resetting
    if (currentAttempt) {
      await cancelAttempt();
    }
    
    setCurrentAttempt(null);
    setQuestions([]);
    setAnswers({});
    setError("");
  }, [currentAttempt, testId]);

  return {
    testDetails,
    questions,
    currentAttempt,
    answers,
    remainingAttempts,
    loading,
    error,
    fetchTestDetails,
    fetchRemainingAttempts,
    fetchQuestions,
    handleStartAttempt,
    handleSubmitAttempt,
    updateAnswer,
    cancelAttempt,
    resetTest,
  };
};

export default useShortTest;
