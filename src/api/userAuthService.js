import axios from "axios";
import { appConstants } from "../util/constants";
const BASE_URL = appConstants.BASE_URL;

import { getAccountVerifiedFromToken } from "./Jwt.js";
import API, { axiosPublic, setAccessToken } from "./API.js";
import { getRolesFromToken } from "./Jwt.js";


const getErrorMessage = (error) => {
  if (error?.response?.data?.message) {
    return error.response.data.message;
  }
  if (typeof error?.response?.data === "string") {
    try {
      const parsed = JSON.parse(error.response.data);
      if (parsed?.message) {
        return parsed.message;
      }
    } catch {
      return error.response.data;
    }
  }
  if (error?.message) {
    return error.message;
  }
  return "An unexpected error occurred. Please try again later.";
};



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
    throw new Error(getErrorMessage(error));
  }
};

export const loginUser = async (email, password, setAuth, persist = false) => {
  try {
    const response = await axiosPublic.post(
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
  } catch (error) {
    // Return only the error message string
    throw new Error(getErrorMessage(error));
  }
};

export const getUserData = async () => {
  try {
    const response = await API.get("/user/profile");
    return response;
  } catch (error) {
    console.error("Error fetching user data:", error);
    throw new Error(getErrorMessage(error));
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
    return await API.post("/user/auth/resend-otp", { email });
  } catch (error) {
    console.error("Error resending OTP:", error);
    throw new Error(getErrorMessage(error));
  }
};



export const verifyOtp = async (email, otp) => {
  try {
    const response = await API.post("/user/auth/verify-otp", { email, otp });
    return response;
  } catch (error) {
    console.error("Error verifying OTP:", error);
    throw new Error(getErrorMessage(error));
  }
};