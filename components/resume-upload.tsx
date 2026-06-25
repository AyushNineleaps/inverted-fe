"use client";
import { ApiError } from "@/lib/api-client";
import { resumeUpload } from "@/services/resume.service";
import React, { useRef, useState } from "react";
import { toast } from "sonner";

const ResumeUpload = () => {
  const [file, setFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null); // 2. Created ref for the input
  const submitHandler = async () => {
    console.log(file);
    if (!file) {
      toast.error("Please select a PDF file");
      return;
    }

    try {
      console.log(file);
      const formData = new FormData();
      formData.append("file", file);
      console.log(formData);
      console.log(formData.get("file"));
      
      const response = await resumeUpload(formData);
      console.log(response);
      setFile(null); 
      if (fileInputRef.current) {
        fileInputRef.current.value = ""; 
      }
      toast.success("Resume uploaded successfully");
    } catch (error) {
      const err = error as ApiError;
      toast.error(err.message);
    }
  };

  const fileChangeHandler = (event: any) => {
    if (event.target.files && event.target.files[0]) {
      setFile(event.target.files[0]);
    }
  };
  return (
    <div className="mx-auto mt-10 flex max-w-md flex-col gap-4 rounded-lg border border-border p-6">
      <h2 className="text-lg font-semibold">Upload PDF</h2>

      <div className="w-full">
        <label
          htmlFor="resume-upload"
          className="flex cursor-pointer items-center justify-center rounded-md border-2 border-dashed border-border p-6 text-sm font-medium hover:bg-accent"
        >
          {file ? file.name : "+ Upload PDF File"}
        </label>

        <input
          ref={fileInputRef}
          id="resume-upload"
          className="hidden"
          accept="application/pdf"
          onChange={fileChangeHandler}
          type="file"
        />
      </div>

      <button
        onClick={submitHandler}
        className="cursor-pointer rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
      >
        Submit
      </button>
    </div>
  );
};

export default ResumeUpload;
