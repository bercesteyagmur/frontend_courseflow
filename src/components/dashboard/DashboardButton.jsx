import { useNavigate } from "react-router-dom";

export default function DashboardButton({
  children,
  to,
  onClick,
  icon,
  variant = "primary",
  className = "",
  ...props
}) {
  const navigate = useNavigate();
  
  const handleClick = () => {
    if (to) navigate(to);
    if (onClick) onClick();
  };

  return (
    <button
      type="button"
      className={`btn btn-${variant} d-inline-flex align-items-center gap-2 shadow-sm ${className}`}
      onClick={handleClick}
      style={{
        transition: 'all 0.2s ease-in-out',
        fontWeight: '500'
      }}
      {...props}
    >
      {icon && <span style={{ fontSize: '1.1rem', display: 'flex', alignItems: 'center' }}>{icon}</span>}
      <span>{children}</span>
    </button>
  );
}