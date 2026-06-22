// lib/api-client.ts

import axios from "axios";
import { api } from "./axios";
import { logoutHandler } from "@/context/auth-event";

export interface ApiError {
  status: number;
  message: string;
}

function handleApiError(error: unknown): never {
  if (axios.isAxiosError(error)) {
    console.log(error.response?.status);
    throw {
      status: error.response?.status ?? 500,
      message:
        error.response?.data?.detail ??
        error.response?.data?.message ??
        error.message ??
        "Something went wrong",
    } satisfies ApiError;
  }

  throw {
    status: 500,
    message: "Unexpected error",
  } satisfies ApiError;
}

export async function apiGet<T>(url: string,query_param?:any): Promise<T> {
  try {
    const response = await api.get<T>(url,{params:query_param});
    return response.data;
  } catch (error) {
    handleApiError(error);
  }
}

export async function apiPost<T>(url: string, payload: unknown): Promise<T> {
  try {
    const response = await api.post<T>(url, payload);
    return response.data;
  } catch (error) {
    console.log(error);

    handleApiError(error);
  }
}

export async function apiPut<T>(url: string, payload: unknown): Promise<T> {
  try {
    const response = await api.put<T>(url, payload);
    return response.data;
  } catch (error) {
    handleApiError(error);
  }
}

export async function apiPatch<T>(url: string, payload: unknown): Promise<T> {
  try {
    const response = await api.patch<T>(url, payload);
    return response.data;
  } catch (error) {
    handleApiError(error);
  }
}

export async function apiDelete<T>(url: string): Promise<T> {
  try {
    const response = await api.delete<T>(url);
    return response.data;
  } catch (error) {
    handleApiError(error);
  }
}
