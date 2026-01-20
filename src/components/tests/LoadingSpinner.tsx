import { LoadingSpinnerProps } from "../../types/testsTypes";

export default function LoadingSpinner({
  message = "Loading...",
  className = "text-center py-3",
}: LoadingSpinnerProps) {
  return (
    <div className={className}>
      <div className="spinner-border" role="status">
        <span className="visually-hidden">{message}</span>
      </div>
    </div>
  );
}
