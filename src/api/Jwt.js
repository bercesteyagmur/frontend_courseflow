import { jwtDecode } from "jwt-decode";

export const decodeToken = (token) => {
  if (!token) return null;
  try {
    return jwtDecode(token);
  } catch (error) {
    console.error("Failed to decode token:", error);
    return null;
  }
};

export const getRolesFromToken = (token) => {
  const decoded = decodeToken(token);
  return decoded?.roles || [];
};

export const getRefreshTokenFromToken = (token) => {
    const decoded = decodeToken(token);
    return decoded?.refreshtoken || [];
    };