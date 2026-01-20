import React from "react";
import useAuth from "../hooks/useAuth.js";
import { useLocation, Navigate, Outlet } from "react-router-dom";

export const RequiredAuth = ({ allowedRoles }) => {
  const { auth } = useAuth(); // auth = { roles, accessToken, isVerified }
  const location = useLocation();

  // If user not logged in at all
  if (!auth?.accessToken) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // If user logged in but not verified
  if (auth?.isVerified === false) {
    return <Navigate to="/verify-otp" state={{ from: location }} replace />;
  }

  // If user has a valid role
  if (auth?.roles?.find((role) => allowedRoles?.includes(role))) {
    return <Outlet />;
  }

  // Otherwise, logged in but unauthorized
  return <Navigate to="/unauthorized" state={{ from: location }} replace />;
};

export default RequiredAuth;
