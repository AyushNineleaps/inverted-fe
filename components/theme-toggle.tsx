"use client";
import { useAuth } from "@/context/auth-context";
import { themeUpdate } from "@/services/auth.service";
import { useTheme } from "next-themes";
import { ApiError } from "@/lib/api-client";
import React, { useEffect, useState } from "react";
import { toast } from "sonner";

interface ThemeToggleProps {
  themeProp: string;
}
const ThemeToggle = ({themeProp}: ThemeToggleProps) => {
  console.log(themeProp);

  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();

  const { user, loading,refreshUser } = useAuth();
  useEffect(() => {
    setMounted(true);
    setTheme(themeProp);
  }, [themeProp]);
  if (mounted === false) {
    return null;
  }
  const applyTheme = async () => {
    try {
      if (user) {
        const data = await themeUpdate(user.user.id, {
          theme: theme === "dark" ? "light" : "dark",
        });
        await refreshUser();
        setTheme(theme === "dark" ? "light" : "dark");
      }
    } catch (error) {
      const err: ApiError = error as ApiError;
      toast.error(err.message);
    }
  };
  return (
    <div>
<button
  className="cursor-pointer rounded-lg border border-border px-4 py-2 text-sm font-medium transition-all duration-200 hover:scale-105 hover:bg-accent hover:text-accent-foreground active:scale-95"
  onClick={applyTheme}
>
  {theme === "dark" ? "☀️ Light" : "🌙 Dark"}
</button>
      {/* <div className="bg-foreground text-primary p-10">Theme Test</div> */}
    </div>
  );
};

export default ThemeToggle;
