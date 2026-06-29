import { ResumeResponse } from "./resume";

export interface ChatbotResponse{
    message:string;
    creator:string;
    table_data:ResumeResponse
}