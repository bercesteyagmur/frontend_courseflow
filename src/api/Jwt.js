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

export const getAccountVerifiedFromToken = (token) => {
  const decoded = decodeToken(token);
  return decoded?.isVerified || false;
}

export const getUserEmailFromToken = (token) => {
    const decoded = decodeToken(token);
    return decoded?.sub || "";
}

export const getUserIdFromToken = (token) => {
    const decoded = decodeToken(token);
    // backend puts userId into JWT claims: claims.put("userId", user.getId());
    return decoded?.userId ?? null;
};

export const getRefreshTokenFromToken = (token) => {
    const decoded = decodeToken(token);
    return decoded?.refreshtoken || [];
    };

export const getUserIdFromToken = (token) => {
    const decoded = decodeToken(token);
    return decoded?.userId || null;
};