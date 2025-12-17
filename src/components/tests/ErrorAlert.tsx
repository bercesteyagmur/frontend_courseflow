import { ErrorAlertProps } from "../../types/testsTypes";

export default function ErrorAlert({
  message,
  className = "mb-4",
}: ErrorAlertProps) {
  if (!message) return null;

  return (
    <div className={`alert alert-danger ${className}`} role="alert">
      {message}
    </div>
  );
}
