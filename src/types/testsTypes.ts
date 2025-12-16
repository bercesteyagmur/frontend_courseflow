// types/testsTypes.ts

// Shared Types
export type TestStatus = "IN_PROGRESS" | "PASSED" | "FAILED" | "EXPIRED";

// Modal Types
export interface ShortTestModalProps {
  testId: number | null;
  show: boolean;
  onClose: () => void;
}

export interface SubmissionResult {
  score: number | null;
  status: TestStatus | null;
  durationSeconds: number | null;
}

export interface CreateQuestionOptionDto {
  optionText: string;
  isCorrect: boolean;
  position: number | null;
}

// Hook Types
export type QuestionType = "MULTIPLE_CHOICE" | "TRUE_FALSE";
export type Difficulty = "EASY" | "MEDIUM" | "HARD";

export interface TestDto {
  id: number;
  title: string;
  description: string | null;
  timeLimitMinutes: number | null;
  passingScore: number | null;
  maxAttempts: number | null;
  isAvailable: boolean | null;
}

export interface QuestionOptionDto {
  optionId: number;
  text: string;
  isCorrect: boolean | null;
  position: number | null;
}

export interface TestQuestionDto {
  testId: number;
  questionId: number;
  position: number;
  points: number;
  isRequired: boolean;
  questionName: string | null;
  questionType: QuestionType | null;
  difficulty: Difficulty | null;
  options: QuestionOptionDto[] | null;
  allowMultiple: boolean | null;
}

export interface TestAttemptDto {
  attemptId: number;
  testId: number;
  attemptNumber: number | null;
  startedAt: string | null;
  submittedAt: string | null;
  score: number | null;
  status: TestStatus | null;
  durationSeconds: number | null;
}

export interface RemainingAttemptsDto {
  remainingAttempts: number;
}

export interface QuestionDto {
  questionId: number;
  questionName: string;
  questionType: "MULTIPLE_CHOICE" | "TRUE_FALSE";
  difficulty: "EASY" | "MEDIUM" | "HARD";
}