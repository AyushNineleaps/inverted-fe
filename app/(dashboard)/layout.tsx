"use client";
import React from "react";
import { AuthProvider} from "@/context/auth-context";
import RouteGuard from "@/components/route-guard";
import Navbar from "@/components/navbar";

const Layout = ({ children }: { children: React.ReactNode }) => {

  return (
    <div>
      <AuthProvider>
        <Navbar></Navbar>
        <RouteGuard roles={["admin",'visitor']}>
          {children}
        </RouteGuard>
      </AuthProvider>
    </div>
  );
};

export default Layout;
