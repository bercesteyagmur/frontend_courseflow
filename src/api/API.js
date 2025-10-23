import axios from "axios";
import React from "react";
import { appConstants } from "../util/constants";
const BASE_URL = appConstants.BASE_URL;

const API =
  axios.create({
    baseURL: BASE_URL,
    headers: {
      "Content-Type": "application/json",},
    withCredentials: true,
  });


  // Public instance (used for refresh / login / register)
export const axiosPublic = axios.create({
  baseURL: BASE_URL,
  headers: { "Content-Type": "application/json" },
  withCredentials: true,
});

let accessToken = null;
export const setAccessToken = (token) => {
  accessToken = token;
};
export const getAccessToken = () => {
  return accessToken;
};

API.interceptors.request.use((config) => {
  const token = getAccessToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default API;
