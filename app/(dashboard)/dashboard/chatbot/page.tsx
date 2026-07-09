"use client";
import ResumeTable from "@/components/resume-table";
import { ApiError } from "@/lib/api-client";
import {
  askbot,
  chatsList,
  getChatData,
  getResumeTableData,
} from "@/services/chatbot.service";
import { ChatDataResponse, ChatListResponse } from "@/types/chatbot";
import React, { useEffect, useRef, useState } from "react";
import { toast } from "sonner";

function Chatbot() {
  const [userInput, setUserInput] = useState<string>("");
  const [chats, setChats] = useState<ChatDataResponse[]>([]);
  const [chatList, setChatList] = useState<ChatListResponse[]>([]);

  const chatInputRef = useRef<HTMLInputElement>(null);
  const [sessionId, setSessionId] = useState<string>("");

  const [newChatFlag, setNewChatFlag] = useState(true);

  const generateSessionId = (): string => {
    return `session_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
  };

  const fetchChatList = async () => {
    try {
      const response = await chatsList();
      setChatList(response);
    } catch (error) {
      const err = error as ApiError;
      toast.error(err.message);
    }
  };
  const fetchChatData = async (session_id: string) => {
    try {
      const response = await getChatData({ session_id: session_id });
      setChats(response);
    } catch (error) {
      const err = error as ApiError;
      toast.error(err.message);
    }
  };

  useEffect(() => {
    assignSession();
  }, []);

  const assignSession = () => {
    let localSession = localStorage.getItem("chatbot_session_id");

    if (!localSession) {
      setNewChatFlag(true);
      localSession = generateSessionId();
      localStorage.setItem("chatbot_session_id", localSession);
    } else {
      fetchChatData(localSession);
    }

    setSessionId(localSession);
  };

  useEffect(() => {
    fetchChatList();
  }, []);

  const botSubmitHander = async (textToSend: string) => {
    if (!textToSend.trim()) return;

    try {
      const response: ChatDataResponse[] = await askbot({
        user_input: textToSend,
        session_id: sessionId,
      });
      if (chatInputRef.current) {
        chatInputRef.current.value = "";
      }
      setUserInput("");
      if (newChatFlag) {
        setNewChatFlag(false);
        fetchChatList();
      }
      setChats((prev) => [...prev, ...response]);
    } catch (error) {
      const err = error as ApiError;
      toast.error(err.message);
    }
  };

  const fetchTableData = async (chatToUpdate: ChatDataResponse) => {
    try {
      const resumeTableData = await getResumeTableData(
        chatToUpdate.chat_metadata.resume_ids,
      );
      setChats((prevChats) =>
        prevChats.map((chat) =>
          chat.id === chatToUpdate.id
            ? { ...chat, table_data: resumeTableData }
            : chat,
        ),
      );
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
  const clearSession = () => {
    localStorage.removeItem("chatbot_session_id");
    setChats([]);
    assignSession();
  };

  const chatSelectionHandler = (session_id: string) => {
    console.log(session_id);
    setNewChatFlag(false);
    setSessionId(session_id);
    fetchChatData(session_id);
    localStorage.setItem("chatbot_session_id", session_id);
  };

  return (
    <div className="flex flex-row gap-6 max-w-5xl mx-auto my-6 px-4">
      {/* Chat Container */}
      <div className="flex flex-1 max-w-2xl flex-col rounded-xl border border-border bg-card p-4 shadow-sm">
        {/* Header */}
        <div className="pb-3 border-b border-border mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold tracking-tight text-foreground">
            Humble Servant JarBis
          </h2>
          <button
            onClick={clearSession}
            className="rounded-md border border-border bg-background px-3 py-1.5 text-xs font-medium text-muted-foreground hover:bg-muted hover:text-foreground transition-all shadow-sm"
          >
            New Chat
          </button>
        </div>

        {/* Chat History Container */}
        <div className="h-[400px] w-full overflow-y-auto pr-1 flex flex-col gap-3 scrollbar-thin">
          {chats.length > 0 ? (
            chats.map((chat: ChatDataResponse, index: number) => {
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
                          : "bg-primary text-primary-foreground"
                      }`}
                    >
                      <div className="font-semibold opacity-80 mb-1 text-xs capitalize">
                        {chat.creator}
                      </div>
                      <div className="whitespace-pre-wrap break-words">
                        {chat.content}
                      </div>
                    </div>
                    {chat?.chat_metadata?.resume_ids?.length > 0 &&
                      (!chat.table_data || chat.table_data.length === 0) && (
                        <button
                          onClick={() => fetchTableData(chat)}
                          className="mt-1 inline-flex items-center rounded-md border border-border bg-background px-2.5 py-1 text-xs font-medium text-muted-foreground hover:bg-muted hover:text-foreground transition-all shadow-sm"
                        >
                          More Info
                        </button>
                      )}
                    {chat.table_data && chat.table_data.length > 0 && (
                      <div className="w-full overflow-x-auto max-w-full">
                        <ResumeTable resumeList={chat.table_data} />
                      </div>
                    )}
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

      {/* Styled History Sidebar */}
      <div className="w-64 rounded-xl border border-border bg-card p-4 shadow-sm flex flex-col h-[538px]">
        <div className="pb-3 border-b border-border mb-4">
          <h3 className="text-sm font-medium tracking-tight text-muted-foreground uppercase">
            History
          </h3>
        </div>

        <div className="flex-1 overflow-y-auto flex flex-col gap-1 pr-1 scrollbar-thin">
          {chatList.length > 0 ? (
            chatList.map((chat: ChatListResponse, index: number) => (
              <div
                onClick={() => chatSelectionHandler(chat.session_id)}
                key={index}
                className={`text-sm text-forgroundhover:bg-muted px-3 py-2 rounded-md cursor-pointer truncate hover:bg-primary ${sessionId === chat.session_id ? "bg-primary" : ""}`}
                title={chat.title}
              >
                {chat.title}
              </div>
            ))
          ) : (
            <div className="text-xs text-muted-foreground italic p-2">
              No recent chats
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Chatbot;
