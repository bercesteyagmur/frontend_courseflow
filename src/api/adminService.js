import axios from "axios";
import API from "./API.js";


const url = "http://localhost:8080"
export const getAllReports = (token) => {
  return axios.get(url + '/report/all',{
    headers:{
        'Authorization':`Bearer ${token}`
    }
  })

};  
