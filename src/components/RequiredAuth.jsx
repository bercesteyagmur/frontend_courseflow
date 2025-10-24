import React from "react";
import useAuth from "../hooks/useAuth.js";
import { useLocation, Navigate, Outlet } from "react-router-dom";

export const RequiredAuth = ({ allowedRoles }) => {
  const { auth } = useAuth();
  const location = useLocation();
  
  return (
    //will be user
    auth?.roles?.find((role) => allowedRoles?.includes(role)) ? (
      <Outlet />
    ) : //will be guest
    auth?.accessToken ? (
      <Navigate to="/unauthorized" state={{ from: location }} replace />
    ) : (
      <Navigate to="/login" state={{ from: location }} replace />
    )
  );
};
export default RequiredAuth;
