import { useState, useEffect, useCallback } from "react";
import {
  getMyQuestions,
  getTestQuestionsForTeacher,
} from "../api/shortTestService";
import { QuestionDto, TestQuestionDto } from "../types/testsTypes";

export function useMyQuestions() {
  const [questions, setQuestions] = useState<QuestionDto[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const loadQuestions = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getMyQuestions();
      setQuestions(data || []);
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Failed to load questions";
      setError(errorMessage);
      console.error("Error loading questions:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadQuestions();
  }, []);

  const reload = useCallback(() => {
    loadQuestions();
  }, []);

  return { questions, loading, error, reload };
}

export function useTestQuestions(testId: number | null) {
  const [questions, setQuestions] = useState<TestQuestionDto[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const loadQuestions = useCallback(async () => {
    if (!testId) return;

    try {
      setLoading(true);
      setError(null);
      const data = await getTestQuestionsForTeacher(testId);
      setQuestions(data || []);
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Failed to load test questions";
      setError(errorMessage);
      console.error("Error loading test questions:", err);
    } finally {
      setLoading(false);
    }
  }, [testId]);

  useEffect(() => {
    loadQuestions();
  }, [loadQuestions]);

  return { questions, loading, error, reload: loadQuestions };
}
