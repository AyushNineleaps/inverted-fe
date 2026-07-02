import { apiGet, apiPost } from "@/lib/api-client";
import { ChatbotResponse } from "@/types/chatbot";

export const askbot = (query:{user_input:string,session_id:string}) => {
  return apiGet<ChatbotResponse>("/resume/chatbot", query);
};
