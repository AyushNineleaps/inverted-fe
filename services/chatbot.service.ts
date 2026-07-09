import { apiGet, apiPost } from "@/lib/api-client";
import {
  ChatbotResponse,
  ChatDataResponse,
  ChatListResponse,
} from "@/types/chatbot";
import { ResumeResponse } from "@/types/resume";

export const askbot = (query: { user_input: string; session_id: string }) => {
  return apiGet<ChatDataResponse>("/resume/chatbot", query);
};

export const chatsList = () => {
  return apiGet<ChatListResponse[]>("/resume/chat-list");
};

export const getChatData = (payload: { session_id: string }) => {
  return apiGet<ChatDataResponse[]>("/resume/chat-data", payload);
};

export const getResumeTableData = ( resume_ids: string[] ) => {
  return apiPost<ResumeResponse>("/resume/resume-table", resume_ids);
};
