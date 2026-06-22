"use client";
import { useAuth } from "@/context/auth-context";
import { ApiError } from "@/lib/api-client";
import { searchResumeList } from "@/services/resume.service";
import { IResume, ResumeResponse, Skill } from "@/types/resume";
import React, { ChangeEvent, useEffect, useState } from "react";
import { toast } from "sonner";

const CandidateSearch = () => {
  const { user, loading } = useAuth();
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [resumeList, setResumeList] = useState<ResumeResponse>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const searchHandler = async (query: string) => {
    console.log(query);

    try {
      setIsLoading(true);
      const data = await searchResumeList({ search_term: query });
      console.log(data);
      setResumeList(data);
      setIsLoading(false);
    } catch (error) {
      const err = error as ApiError;
      toast.error(err.message);
    } finally {
      setIsLoading(false);
    }
  };
  useEffect(() => {
    if (!searchTerm.trim()) return;

    const delayDebounceFn = setTimeout(() => {
      searchHandler(searchTerm);
    }, 500); // 500ms delay

    return () => clearTimeout(delayDebounceFn);
  }, [searchTerm]);
  if (user && !loading) {
    return (
      <div>
        <input
          type="text"
          placeholder="Search..."
          onChange={(event: ChangeEvent<HTMLInputElement>) =>
            setSearchTerm(event.target.value)
          }
          className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground outline-none transition focus:border-primary focus:ring-1 focus:ring-primary"
        />
        <div>
          <h2 className="text-lg font-semibold mb-4 text-foreground">
            Resume List
          </h2>

          {isLoading ? (
            <div className="text-sm text-muted-foreground animate-pulse">
              Loading resumes...
            </div>
          ) : resumeList.length > 0 ? (
            <div className="overflow-x-auto rounded-lg border border-border bg-card">
              <table className="w-full text-sm border-collapse text-foreground">
                <thead>
                  <tr className="border-b border-border bg-muted">
                    <th className="px-4 py-3 text-left font-medium text-muted-foreground">
                      Match %
                    </th>
                    <th className="px-4 py-3 text-left font-medium text-muted-foreground">
                      ID
                    </th>
                    <th className="px-4 py-3 text-left font-medium text-muted-foreground">
                      File
                    </th>
                    <th className="px-4 py-3 text-left font-medium text-muted-foreground">
                      Summary
                    </th>
                    <th className="px-4 py-3 text-left font-medium text-muted-foreground">
                      Created By
                    </th>
                    <th className="px-4 py-3 text-left font-medium text-muted-foreground">
                      Skills
                    </th>
                    <th className="px-4 py-3 text-left font-medium text-muted-foreground">
                      Feedback
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {resumeList.map((resume: IResume) => {
                    const skillsString = resume.skills
                      .map((s: Skill) => s.skill_name)
                      .join(", ");

                    return (
                      <tr key={resume.id} className="border-border">
                        <td className="px-4 py-3 text-foreground font-mono">
                          {resume.match_percent?.toFixed(2)}%
                        </td>
                        <td className="px-4 py-3 text-foreground font-mono">
                          {resume.id.slice(0, 8)}...
                        </td>

                        <td className="max-w-[160px] px-4 py-3 font-medium relative group cursor-help">
                          <div className="truncate">{resume.file_name}</div>
                          <div className="absolute z-50 hidden group-hover:block bg-card text-card-foreground text-xs rounded-md p-2 shadow-xl border border-border max-w-xs top-full left-4 mt-1 whitespace-normal break-all">
                            {resume.file_name}
                          </div>
                        </td>

                        <td className="max-w-xs px-4 py-3 relative group cursor-help">
                          <div className="truncate">{resume.summary}</div>
                          <div className="absolute z-50 hidden group-hover:block bg-card text-card-foreground text-xs rounded-md p-3 shadow-xl border border-border max-w-sm top-full left-4 mt-1 whitespace-normal break-words leading-relaxed">
                            {resume.summary}
                          </div>
                        </td>

                        <td className="px-4 py-3 text-muted-foreground">
                          {resume.created_by_name}...
                        </td>

                        <td className="max-w-[180px] px-4 py-3 relative group cursor-help">
                          <div className="truncate">{skillsString}</div>
                          <div className="absolute z-50 hidden group-hover:block bg-card text-card-foreground text-xs rounded-md p-2 shadow-xl border border-border max-w-xs top-full left-4 mt-1 whitespace-normal break-words">
                            {skillsString}
                          </div>
                        </td>

                        <td className="max-w-xs px-4 py-3 relative group cursor-help">
                          <div className="truncate">{resume.feedback}</div>
                          <div className="absolute z-50 hidden group-hover:block bg-card text-card-foreground text-xs rounded-md p-3 shadow-xl border border-border max-w-sm top-full right-4 mt-1 whitespace-normal break-words leading-relaxed">
                            {resume.feedback}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-sm text-muted-foreground py-4">
              No resumes found.
            </div>
          )}
        </div>
      </div>
    );
  } else {
    <>Loading...</>;
  }
};

export default CandidateSearch;
