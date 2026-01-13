import { useNavigate } from "react-router-dom";

export default function DashboardButton({ 
  children, 
  to, 
  onClick,
  ...props 
}) {
  const navigate = useNavigate();

  const handleClick = () => {
    if (to) {
      navigate(to);
    }
    if (onClick) {
      onClick();
    }
  };

  return (
    <button
      type="button"
      className="btn btn-outline-primary"
      onClick={handleClick}
      {...props}
    >
      {children}
    </button>
  );
}
