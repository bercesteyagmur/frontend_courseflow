import axios from "axios";
import { appConstants } from "../util/constants";
const BASE_URL = appConstants.BASE_URL;

import { getAccountVerifiedFromToken } from "./Jwt.js";
import API, { setAccessToken } from "./API.js";
import { getRolesFromToken } from "./Jwt.js";
import useRefreshToken from "../hooks/useRefreshToken.js";

export const registerUser = async (
  firstName,
  lastName,
  email,
  password,
  // this should not be hardcoded in production code!!!!!
  role = "STUDENT"
) => {
  try {
    const response = await axios.post(
      `${BASE_URL}/user/auth/register`,
      { firstName, lastName, email, password, role },
      { withCredentials: true, responseType: "text" }
    );
    return response;
  } catch (error) {
    console.error("Error registering user:", error);
    throw error;
  }
};

export const loginUser = async (email, password, setAuth, persist = false) => {
  const response = await API.post(
    "/user/auth/login",
    { email, password, persist },
    { responseType: "text" }
  );

  const accessToken = response.data;
  setAccessToken(accessToken);

  const roles = getRolesFromToken(accessToken);
  const isVerified = getAccountVerifiedFromToken(accessToken);
  setAuth({ email, roles, accessToken, isVerified });


  return response;
};

export const getUserData = async () => {
  try {
    const response = await API.get("/user/profile");
    return response;
  } catch (error) {
    console.error("Error fetching user data:", error);
    throw error;
  }
};

export const getTeacherContent = async () => {
  return API.get("/teacher/content/get");
};

export const getAllContent = async (axiosPrivate) => {
  return axiosPrivate.get("/teacher/content/all");
};


export const resendOtp = async (email) => {
  try {
    API.post("/user/auth/resend-otp", { email });
  } catch (error) {
    console.error("Error resending OTP:", error);
    throw error;
  }
};


export const verifyOtp = async (email, otp) => {
  try {
    const response = await API.post("/user/auth/verify-otp", { email, otp });
    return response;
  } catch (error) {
    console.error("Error verifying OTP:", error);
    throw error;
  }
};