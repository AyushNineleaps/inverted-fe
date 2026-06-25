import { apiGet, apiPost } from "@/lib/api-client";
import { ResumeResponse } from "@/types/resume";

export const resumeUpload = (formData: FormData) => {
  return apiPost<any>("/resume/upload", formData);
};

export const getResumeList = () => {
  return apiGet<ResumeResponse>("/resume/resume-list");
};

export const searchResumeList = (payload: { search_term: string }) => {
  return apiGet<ResumeResponse>("/resume/search",payload);
};

export const generateEmbeddings = () => {
  return apiGet<ResumeResponse>("/resume/start-embedding");
};
