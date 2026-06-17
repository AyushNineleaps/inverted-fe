import { apiGet, apiPost, apiPut } from "@/lib/api-client";
import {
  LoginPayload,
  LoginResponse,
  LogoutResponse,
  RegisterPayload,
  RegisterResponse,
  UserDetailResponse,
} from "@/types/auth";

export const registerUser = (payload: RegisterPayload) => {
  return apiPost<RegisterResponse>("/new-user", payload);
};

export const loginUser = (payload: LoginPayload) => {
  return apiPost<LoginResponse>("/login", payload);
};

export const logoutUser= ()=>{
  return apiPost<LogoutResponse>('/logout',null);
}

export const getProfile=()=>{
  return apiGet<UserDetailResponse>('/profile')
}

export const themeUpdate=(userId:string,themePayload:{theme:string})=>{
  return apiPut<UserDetailResponse>('/theme-update/'+userId,themePayload);
}