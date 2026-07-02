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
  const [sessionId, setSessionId] = useState<string>("");

  const generateSessionId = (): string => {
    return `session_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
  };
  useEffect(() => {
    let localSession = localStorage.getItem("chatbot_session_id");

    if (!localSession) {
      localSession = generateSessionId();
      localStorage.setItem("chatbot_session_id", localSession);
    }

    setSessionId(localSession);
  }, []);
  console.log(sessionId);

  const botSubmitHander = async (textToSend: string) => {
    if (!textToSend.trim()) return;

    try {
      // 1. Clear input field immediately so user knows it's submitted
      if (chatInputRef.current) {
        chatInputRef.current.value = "";
      }
      setUserInput("");

      // 2. Append user message locally
      const updatedChats = [
        ...chats,
        {
          message: textToSend,
          creator: "User",
        },
      ];
      setChats(updatedChats);

      // 3. Fetch response and update state
      const response = await askbot({
        user_input: textToSend,
        session_id: sessionId,
      });
      setChats([...updatedChats, response]);

      console.log(chats);
    } catch (error) {
      const err = error as ApiError;
      toast.error(err.message);
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      botSubmitHander(userInput);
    }
  };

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
                key={index}
                className={`flex w-full ${chat.creator === "bot" ? "justify-start" : "justify-end"} mb-4`}
              >
                <div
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
      <div className="mt-4 pt-3 border-t border-border flex gap-2">
        <input
          ref={chatInputRef}
          type="text"
          placeholder="Ask a question"
          onChange={(event) => setUserInput(event.target.value)}
          onKeyDown={handleKeyDown}
          className="flex-1 rounded-md border border-border bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 transition-all"
        />
        <button
          type="button"
          onClick={() => botSubmitHander(userInput)}
          className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
        >
          Send
        </button>
      </div>
    </div>
  );
}

export default Chatbot;
