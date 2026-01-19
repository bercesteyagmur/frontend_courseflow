import useAuth from "./useAuth";
import { axiosPublic, setAccessToken } from "../api/API";
import {
  getRolesFromToken,
  getAccountVerifiedFromToken,
  getUserEmailFromToken,
} from "../api/Jwt";

const useRefreshToken = () => {
  const { setAuth } = useAuth();

  const refresh = async () => {
    const response = await axiosPublic.post(
      "/user/auth/refresh-token",
      null,
      { withCredentials: true }
    );

    const newAccessToken = response?.data;
    setAccessToken(newAccessToken);

    setAuth((prev) => {
      return {
        ...prev,
        roles: getRolesFromToken(newAccessToken),
        isVerified: getAccountVerifiedFromToken(newAccessToken),
        email: getUserEmailFromToken(newAccessToken),
        accessToken: newAccessToken,
      };
    });
    return response.data;
  };
  return refresh;
};

export default useRefreshToken;
