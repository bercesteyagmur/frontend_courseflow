import { useCallback } from "react";
import useAuth from "./useAuth";
import { axiosPublic } from "../api/API";
import { getRolesFromToken } from "../api/Jwt";
import { getAccountVerifiedFromToken } from "../api/Jwt";
import { getUserEmailFromToken } from "../api/Jwt";

//this is a custom hook to get a new access token using the refresh token
//it will call the /refresh-token endpoint and update the auth context with the new access token
//it will return the new access token
const useRefreshToken = () => {

  // auth  variable will be needed to set the new access token in the auth context.
  const { setAuth } = useAuth();
  const refresh = useCallback(async () => {
    const response = await axiosPublic.post("/user/auth/refresh-token",null,{ withCredentials: true 
    });
    setAuth((prev) => {
      return {
        ...prev,
        roles: getRolesFromToken(response.data),
        isVerified: getAccountVerifiedFromToken(response.data),
        accessToken: response.data,
        email : getUserEmailFromToken(response.data)
      };
    });
    return response.data;
  }, [setAuth]);
  return refresh;
};
export default useRefreshToken;
