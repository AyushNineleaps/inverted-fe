import { apiGet, apiPost } from "@/lib/api-client";
import { ResumeResponse } from "@/types/resume";

export const resumeUpload = (formData: FormData) => {

  return apiPost<any>("/resume/upload", formData);
};

export const getResumeList = ()=>{
  return apiGet<ResumeResponse>('/resume/resume-list');
}