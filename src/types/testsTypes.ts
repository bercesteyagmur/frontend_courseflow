// types/testsTypes.ts
import React from "react";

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

export interface EditTestModalProps {
  isOpen: boolean;
  onClose: () => void;
  test: TestDto | null;
  onTestUpdated: () => void;
}

export interface CreateQuestionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onQuestionCreated: () => void;
}

export interface CreateTestModalProps {
  isOpen: boolean;
  onClose: () => void;
  onTestCreated: () => void;
}

export interface TestModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  maxWidth?: string;
  testId?: string;
}

export interface QuestionSelectorProps {
  availableQuestions: QuestionDto[];
  currentQuestionIds: number[];
  selectedQuestionIds: number[];
  onSelectionChange: (ids: number[]) => void;
  onAdd: () => void;
  loading?: boolean;
  disabled?: boolean;
}

export interface QuestionListProps {
  questions: TestQuestionDto[];
  onRemove: (questionId: number) => void;
  loading?: boolean;
  disabled?: boolean;
}
export interface TrueFalseInputProps {
  value: boolean | string | null;
  onChange: (value: boolean | string) => void;
  disabled?: boolean;
  name?: string;
  idPrefix?: string;
  label?: string;
}

export interface QuestionAnswerInputProps {
  question: TestQuestionDto;
  answer: string | undefined;
  onAnswerChange: (questionId: number, answer: string) => void;
  disabled?: boolean;
}


export interface LoadingSpinnerProps {
  message?: string;
  className?: string;
}

export interface ErrorAlertProps {
  message: string | null;
  className?: string;
}

export interface ModalFooterProps {
  onCancel: () => void;
  onSave: () => void;
  saveLabel?: string;
  cancelLabel?: string;
  saving?: boolean;
  disabled?: boolean;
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
