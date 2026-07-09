import { ResumeResponse } from "./resume";

// export interface ChatbotResponse {
//   message: string;
//   creator: string;
//   table_data: ResumeResponse;
// }

export interface ChatListResponse {
  title: string;
  created_by: string;
  created_at: string;
  session_id: string;
}

export interface ChatDataResponse {
  id: string;
  session_id: string;
  creator: string;
  content: string;
  created_at: string;
  chat_metadata: any | ChatMetaData;
  created_by: string;
  table_data: ResumeResponse;

}

export interface ChatMetaData
    { action: string; resume_ids: string[] }

