import React from "react";
import useAuth from "../hooks/useAuth.js";
import { useLocation, Navigate, Outlet } from "react-router-dom";

export const RequireOtpVerification = () => {
  const { auth } = useAuth();
  const location = useLocation();

  // If user not logged in at all
  if (!auth?.accessToken) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // If user logged in and verified
  if (auth?.isVerified === true) {
    return <Navigate to="/profile" replace />;
  }

  // Otherwise, logged in but not verified
  return <Outlet />;
};
