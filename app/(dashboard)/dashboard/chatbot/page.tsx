"use client";
import ResumeTable from "@/components/resume-table";
import { ApiError } from "@/lib/api-client";
import { askbot } from "@/services/chatbot.service";
import { ChatbotResponse } from "@/types/chatbot";
import React, { useEffect, useRef, useState } from "react";
import { toast } from "sonner";

function Chatbot() {
  const [userInput, setUserInput] = useState<string>("");
  const [chats, setChats] = useState<ChatbotResponse[]>([]);
  const chatInputRef = useRef<HTMLInputElement>(null); // 2. Created ref for the input

  const botSubmitHander = async (userInput: string) => {
    try {
      const _chats = [...chats];
      _chats.push({
        message: userInput,
        creator: "User",
      });
      const response = await askbot(userInput);
      _chats.push(response);
      setChats(_chats);
      if (chatInputRef.current) {
        chatInputRef.current.value = "";
      }
      console.log(chats);
    } catch (error) {
      const err = error as ApiError;
      toast.error(err.message);
    }
  };
  useEffect(() => {
    if (!userInput.trim()) return;

    const delayDebounceFn = setTimeout(() => {
      botSubmitHander(userInput);
    }, 1000); // 1second delay

    return () => clearTimeout(delayDebounceFn);
  }, [userInput]);
  return (
    <div className="flex max-w-2xl flex-col rounded-xl border border-border bg-card p-4 shadow-sm mx-auto my-6">
      {/* Header */}
      <div className="pb-3 border-b border-border mb-4">
        <h2 className="text-lg font-semibold tracking-tight text-foreground">
          Humble Servant
        </h2>
      </div>

      {/* Chat History Container */}
      <div className="h-[400px] w-full overflow-y-auto pr-1 flex flex-col gap-3 scrollbar-thin">
        {chats.length > 0 ? (
          chats.map((chat: ChatbotResponse, index: number) => {
            // Assuming your responses have a way to identify user vs system,
            // or adjusting the layout cleanly per message block
            return (
              <div
                className={`flex w-full ${chat.creator === "bot" ? "justify-start" : "justify-end"} mb-4`}
              >
                <div
                  key={index}
                  className={`flex max-w-[75%] flex-col gap-1 ${chat.creator === "bot" ? "items-start" : "items-end"}`}
                >
                  <div
                    className={`rounded-lg px-4 py-2.5 text-sm ${
                      chat.creator === "bot"
                        ? "bg-muted text-foreground"
                        : "bg-primary text-primary-foreground" // Optional: distinct styling for user
                    }`}
                  >
                    <div className="font-semibold opacity-80 mb-1 text-xs capitalize">
                      {chat.creator}
                    </div>
                    <div className="whitespace-pre-wrap break-words">
                      {chat.message}
                    </div>
                  </div>

                  {/* Table Data Container */}
                  {chat.table_data && chat.table_data.length > 0 && (
                    <div className="w-full overflow-x-auto max-w-full">
                      <ResumeTable resumeList={chat.table_data} />
                    </div>
                  )}

                  {/* Optional Action Footer */}
                  {/* {chat.action !== "none" && (
        <span className="text-[11px] font-mono text-muted-foreground px-2">
          Action: {chat.action}
        </span>
      )} */}
                </div>
              </div>
            );
          })
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
            Start chat!
          </div>
        )}
      </div>

      {/* Input Area */}
      <div className="mt-4 pt-3 border-t border-border">
        <input
          ref={chatInputRef}
          type="text"
          placeholder="Ask a question"
          onChange={(event) => setUserInput(event.target.value)}
          className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 transition-all"
        />
      </div>
    </div>
  );
}

export default Chatbot;
