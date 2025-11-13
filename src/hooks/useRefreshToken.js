import useAuth from "./useAuth";
import { axiosPublic } from "../api/API";
import { getRolesFromToken } from "../api/Jwt";

// Custom hook to get a new access token using the refresh token
const useRefreshToken = () => {
  const { setAuth } = useAuth();

  const refresh = async () => {
    const response = await axiosPublic.post(
      "/user/auth/refresh-token",
      null,
      { withCredentials: true }
    );

    const newAccessToken = response?.data;

    setAuth((prev) => {
      console.log("prev: ", JSON.stringify(prev));
      console.log("new accessToken: ", newAccessToken);
      return {
        ...prev,
        roles: getRolesFromToken(newAccessToken),
        accessToken: newAccessToken,
      };
    });

    // IMPORTANT: backend returns the token string directly
    return newAccessToken;
  };

  return refresh;
};

export default useRefreshToken;
