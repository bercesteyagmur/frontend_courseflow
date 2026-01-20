// util/testUtils.ts
import { QuestionType, Difficulty, CreateQuestionOptionDto, TestStatus } from "../types/testsTypes";

export const getQuestionTypeLabel = (type: QuestionType | null): string => {
  switch (type) {
    case "MULTIPLE_CHOICE":
      return "Multiple Choice";
    case "TRUE_FALSE":
      return "True/False";
    default:
      return "Unknown";
  }
};

export const getDifficultyBadgeClass = (difficulty: Difficulty | null): string => {
  switch (difficulty) {
    case "EASY":
      return "bg-success";
    case "MEDIUM":
      return "bg-warning";
    case "HARD":
      return "bg-danger";
    default:
      return "bg-secondary";
  }
};

export const getStatusBadgeClass = (status: TestStatus | null): string => {
  switch (status) {
    case "PASSED":
      return "bg-success";
    case "FAILED":
      return "bg-danger";
    case "IN_PROGRESS":
      return "bg-warning";
    case "EXPIRED":
      return "bg-secondary";
    default:
      return "bg-secondary";
  }
};


export interface QuestionValidationResult {
  isValid: boolean;
  error: string | null;
}

export const validateQuestionName = (questionName: string): QuestionValidationResult => {
  if (!questionName.trim()) {
    return { isValid: false, error: "Question name is required." };
  }
  return { isValid: true, error: null };
};

export const validateMultipleChoiceOptions = (
  options: CreateQuestionOptionDto[]
): QuestionValidationResult => {
  const validOptions = options.filter((opt) => opt.optionText.trim());
  if (validOptions.length < 2) {
    return { isValid: false, error: "Multiple choice questions need at least 2 options." };
  }
  const hasCorrect = validOptions.some((opt) => opt.isCorrect);
  if (!hasCorrect) {
    return { isValid: false, error: "At least one option must be marked as correct." };
  }
  return { isValid: true, error: null };
};

export const validateQuestion = (
  questionName: string,
  questionType: QuestionType,
  options: CreateQuestionOptionDto[]
): QuestionValidationResult => {
  const nameValidation = validateQuestionName(questionName);
  if (!nameValidation.isValid) {
    return nameValidation;
  }

  if (questionType === "MULTIPLE_CHOICE") {
    const optionsValidation = validateMultipleChoiceOptions(options);
    if (!optionsValidation.isValid) {
      return optionsValidation;
    }
  }

  return { isValid: true, error: null };
};

export interface TestValidationResult {
  isValid: boolean;
  error: string | null;
}

export const validateTestTitle = (title: string): TestValidationResult => {
  if (!title.trim()) {
    return { isValid: false, error: "Title is required." };
  }
  return { isValid: true, error: null };
};

export const validateTestPassingScore = (passingScore: string): TestValidationResult => {
  if (!passingScore || isNaN(Number(passingScore))) {
    return { isValid: false, error: "Passing score is required and must be a number." };
  }
  return { isValid: true, error: null };
};

export const validateTestQuestions = (selectedQuestionIds: number[]): TestValidationResult => {
  if (selectedQuestionIds.length === 0) {
    return { isValid: false, error: "Please select at least one question." };
  }
  return { isValid: true, error: null };
};

export const validateCreateTest = (
  title: string,
  passingScore: string,
  selectedQuestionIds: number[]
): TestValidationResult => {
  const titleValidation = validateTestTitle(title);
  if (!titleValidation.isValid) {
    return titleValidation;
  }

  const passingScoreValidation = validateTestPassingScore(passingScore);
  if (!passingScoreValidation.isValid) {
    return passingScoreValidation;
  }

  const questionsValidation = validateTestQuestions(selectedQuestionIds);
  if (!questionsValidation.isValid) {
    return questionsValidation;
  }

  return { isValid: true, error: null };
};

export const formatTime = (seconds: number | null): string => {
  if (seconds === null || isNaN(seconds) || seconds < 0) {
    return "0:00";
  }
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, "0")}`;
};
