import {
  TestQuestionDto,
  QuestionOptionDto,
  QuestionAnswerInputProps,
} from "../../types/testsTypes";
import TrueFalseInput from "./TrueFalseInput";

export default function QuestionAnswerInput({
  question,
  answer,
  onAnswerChange,
  disabled = false,
}: QuestionAnswerInputProps) {
  if (question.questionType === "TRUE_FALSE") {
    return (
      <TrueFalseInput
        value={answer ?? null}
        onChange={(value) => onAnswerChange(question.questionId, String(value))}
        disabled={disabled}
        name={`question-${question.questionId}`}
        idPrefix={String(question.questionId)}
      />
    );
  }

  if (question.questionType === "MULTIPLE_CHOICE") {
    const allowsMultiple = question.allowMultiple === true;

    if (!question.options || question.options.length === 0) {
      return (
        <div className="alert alert-warning">
          Options are not available. Please contact your instructor.
        </div>
      );
    }

    const sortedOptions = [...question.options].sort(
      (a, b) => (a.position || 0) - (b.position || 0)
    );

    const isSelected = (optionId: number): boolean => {
      if (allowsMultiple) {
        const currentAnswers = (answer || "")
          .split(",")
          .map((id) => id.trim())
          .filter((id) => id !== "");
        return currentAnswers.includes(String(optionId));
      }
      return answer === String(optionId);
    };

    const handleOptionChange = (optionId: number, checked: boolean) => {
      if (allowsMultiple) {
        const currentAnswers = (answer || "")
          .split(",")
          .map((id) => id.trim())
          .filter((id) => id !== "");

        if (checked) {
          if (!currentAnswers.includes(String(optionId))) {
            currentAnswers.push(String(optionId));
          }
        } else {
          const index = currentAnswers.indexOf(String(optionId));
          if (index > -1) {
            currentAnswers.splice(index, 1);
          }
        }
        onAnswerChange(question.questionId, currentAnswers.join(","));
      } else {
        onAnswerChange(question.questionId, String(optionId));
      }
    };

    return (
      <div className="list-group">
        {sortedOptions.map((option) => (
          <label
            key={option.optionId}
            className="list-group-item d-flex align-items-center"
            style={{ cursor: disabled ? "default" : "pointer" }}
          >
            <input
              type={allowsMultiple ? "checkbox" : "radio"}
              className="form-check-input me-3"
              name={
                allowsMultiple ? undefined : `question-${question.questionId}`
              }
              value={option.optionId}
              checked={isSelected(option.optionId)}
              onChange={(e) =>
                handleOptionChange(option.optionId, e.target.checked)
              }
              disabled={disabled}
            />
            <span>{option.text}</span>
          </label>
        ))}
      </div>
    );
  }

  return null;
}
