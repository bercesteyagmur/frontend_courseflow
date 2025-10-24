import React from "react";
import { useLocation } from "react-router-dom";

export const UnAuthorized = () => {
  const location = useLocation();
  const requiredRole = location.state?.requiredRole || "N/A";
  return (
    <div>
      UnAuthorized: You don't have access to this page you need role :{" "}
      {requiredRole}
    </div>
  );
};
