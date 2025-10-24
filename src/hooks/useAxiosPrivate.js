import API from "../api/API";
import useRefreshToken from "./useRefreshToken";
import useAuth from "./useAuth";
import { useEffect } from "react";

//this is a custom hook to use axios instance with interceptors
//it will add the access token to the request headers
//it will also handle 403 errors and try to get a new access token using the refresh token
//it will return the axios instance
const useAxiosPrivate = () => {
  const refresh = useRefreshToken();
  const { auth } = useAuth();

  useEffect(() => {
    const requestIntercept = API.interceptors.request.use(
      (config) => {
        if (!config.headers["Authorization"]) {
          config.headers["Authorization"] = `Bearer ${auth?.accessToken}`;
        }
        return config;
      },
      (error) => Promise.reject(error)
    );
    const responseIntercept = API.interceptors.response.use(
      (response) => response,
      async (error) => {
        const prevRequest = error?.config;
        if (error?.response?.status === 403 && !prevRequest?.sent) {
          prevRequest.sent = true;
          const newAccessToken = await refresh();
          prevRequest.headers["Authorization"] = `Bearer ${newAccessToken}`;
          return API(prevRequest);
        }
        return Promise.reject(error);
      }
    );
    return () => {
      API.interceptors.response.eject(responseIntercept);
      API.interceptors.request.eject(requestIntercept)
    };
  }, [auth, refresh]);
  return API;
};
export default useAxiosPrivate;
