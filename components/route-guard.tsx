"use client";
import { useAuth } from "@/context/auth-context";
import { useRouter } from "next/navigation";
import React, { useEffect } from "react";

interface RouteGuardProps {
  children: React.ReactNode;
  roles?: string[];
}
const RouteGuard = ({ children, roles }: RouteGuardProps) => {
  const { user, loading } = useAuth();
  const router = useRouter();
  useEffect(() => {
    if (loading) {
      return;
    }
    // if (!user) {
    //   console.log(`router.replace("/login");`);
    //   router.replace("/login");
    //   return;
    // }
    if(user && !loading){
      if (roles && !roles.includes(user.user.role)) {        
        router.back();
      }
    }
  }, [user, loading, roles, router]);
  if (loading) {
    return <>Loading...</>;
  }
  if (!user) {
    return null;
  }
  return <>{children}</>;
};

export default RouteGuard;
