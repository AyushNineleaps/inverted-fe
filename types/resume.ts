export interface Skill {
  id: string; 
  resume_id: string; 
  skill_name: string;
}

export interface IResume {
  id: string; 
  file_name: string;
  summary: string;
  created_at: string; 
  feedback: string;
  created_by: string; 
  updated_at: string; 
  skills: Skill[];
  created_by_name:string;
  match_percent?:number
}


export type ResumeResponse = IResume[];