"use client";

import { getProfile, logoutUser } from "@/services/auth.service";
import { UserDetailResponse } from "@/types/auth";
import { ApiError } from "@/lib/api-client";
import { createContext, useContext, useEffect, useState } from "react";
import { toast } from "sonner";
import { registerLogoutHandler } from "./auth-event";
import { useRouter } from "next/navigation";

interface AuthContextType {
  user: UserDetailResponse | null;
  loading: boolean;
  refreshUser: () => Promise<void>;
  authLogoutUser: () => Promise<void>;
}
const AuthContext = createContext<AuthContextType | null>(null);
export function AuthProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [user, setUser] = useState<UserDetailResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  const refreshUser = async () => {
    try {
      console.log("REFRESH");
      
      let data = await getProfile();
      console.log("REFRESHed",structuredClone(data));
      setUser(data);
    } catch (error) {
      const err = error as ApiError;
      setUser(null);
      if (err.status !== 401) {
        toast.error(err.message);
      }
    } finally {
      setLoading(false);
    }
  };

  const authLogoutUser = async () => {
    try {
      setUser(null);
      await performLogout();
      console.log("here logout");
      
      router.replace("/login");
    } catch (error) {
      const err = error as ApiError;
      toast.error(err.message);
    }
  };
  const performLogout = async () => {
    const data = await logoutUser();
    toast.success(data.message);
  };

  const clearUser = () => {
    setUser(null);
    router.replace("/login");
    console.log('GGG');
    
  };
  useEffect(() => {
    registerLogoutHandler(clearUser);
  }, []);

  useEffect(() => {
    refreshUser();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user: user,
        loading: loading,
        refreshUser: refreshUser,
        authLogoutUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("context missing");
  }
  return context;
}
