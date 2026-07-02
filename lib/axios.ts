import { logoutHandler } from "@/context/auth-event";
import axios from "axios";

export const api = axios.create({
  baseURL: "http://localhost:8000",
  timeout: 180000,
  withCredentials: true,
  // headers: {
  //   "Content-Type": "application/json",
  // },
});
let isLoggingOut = false;

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response.status === 401 && !isLoggingOut) {
      isLoggingOut = true;
      try{
        logoutHandler?.();
      }
      finally{
        isLoggingOut=false;
      }
    }
    return Promise.reject(error);
  },
);
