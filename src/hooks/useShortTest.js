import { useState, useCallback } from "react";
import useAxiosPrivate from "./useAxiosPrivate";
import {
  getTestDetails,
  getTestQuestions,
  startTestAttempt,
  submitTestAttempt,
  getRemainingAttempts,
} from "../api/shortTestService";

const useShortTest = (testId) => {
  const axiosPrivate = useAxiosPrivate();

  const [testDetails, setTestDetails] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [currentAttempt, setCurrentAttempt] = useState(null);
  const [answers, setAnswers] = useState({});
  const [remainingAttempts, setRemainingAttempts] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchTestDetails = useCallback(async () => {
    if (!testId) return;

    setLoading(true);
    setError("");

    try {
      const details = await getTestDetails(testId);
      setTestDetails(details);
    } catch (err) {
      console.error("Error fetching test details:", err);
      setError(err.response?.data?.message || "Could not load test details.");
    } finally {
      setLoading(false);
    }
  }, [testId]);

  const fetchRemainingAttempts = useCallback(async () => {
    if (!testId) return;

    try {
      const data = await getRemainingAttempts(testId);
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
    } catch (err) {
      console.error("Error fetching questions:", err);
      setError(err.response?.data?.message || "Could not load questions.");
    } finally {
      setLoading(false);
    }
  }, [testId]);

  const handleStartAttempt = useCallback(async () => {
    if (!testId) return null;

    setLoading(true);
    setError("");

    try {
      const attempt = await startTestAttempt(testId);
      setCurrentAttempt(attempt);
      await fetchQuestions();
      return attempt;
    } catch (err) {
      console.error("Error starting test attempt:", err);
      setError(err.response?.data?.message || "Could not start test attempt.");
      return null;
    } finally {
      setLoading(false);
    }
  }, [testId, fetchQuestions]);

  const handleSubmitAttempt = useCallback(async () => {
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
    } catch (err) {
      console.error("Error submitting test attempt:", err);
      setError(err.response?.data?.message || "Could not submit test attempt.");
      return null;
    } finally {
      setLoading(false);
    }
  }, [currentAttempt, testId, answers]);

  const updateAnswer = useCallback((questionId, answer) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: answer,
    }));
  }, []);

  const resetTest = useCallback(() => {
    setCurrentAttempt(null);
    setQuestions([]);
    setAnswers({});
    setError("");
  }, []);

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
    resetTest,
  };
};

export default useShortTest;
