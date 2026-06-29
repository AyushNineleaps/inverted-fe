import { apiGet, apiPost } from "@/lib/api-client";
import { ChatbotResponse } from "@/types/chatbot";

export const askbot = (userInput: string) => {
  return apiGet<ChatbotResponse>("/resume/chatbot", { user_input: userInput });
};
