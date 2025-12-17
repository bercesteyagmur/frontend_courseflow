import { TrueFalseInputProps } from "../../types/testsTypes";

export default function TrueFalseInput({
  value,
  onChange,
  disabled = false,
  name = "trueFalse",
  idPrefix = "",
  label,
}: TrueFalseInputProps) {
  const trueId = idPrefix ? `true-${idPrefix}` : "true";
  const falseId = idPrefix ? `false-${idPrefix}` : "false";
  const isTrue = value === true || value === "true";

  return (
    <div>
      {label && <label className="form-label">{label}</label>}
      <div className="btn-group w-100" role="group">
        <input
          type="radio"
          className="btn-check"
          name={name}
          id={trueId}
          checked={isTrue}
          onChange={() => onChange(true)}
          disabled={disabled}
        />
        <label className="btn btn-outline-primary" htmlFor={trueId}>
          True
        </label>
        <input
          type="radio"
          className="btn-check"
          name={name}
          id={falseId}
          checked={!isTrue}
          onChange={() => onChange(false)}
          disabled={disabled}
        />
        <label className="btn btn-outline-primary" htmlFor={falseId}>
          False
        </label>
      </div>
    </div>
  );
}
