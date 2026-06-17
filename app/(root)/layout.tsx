import Navbar from "@/components/navbar";
import RouteGuard from "@/components/route-guard";
import { AuthProvider } from "@/context/auth-context";
import React from "react";

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div>
      <AuthProvider>
        <Navbar></Navbar>
        <RouteGuard roles={["admin", "visitor"]}>{children}</RouteGuard>
      </AuthProvider>
    </div>
  );
};

export default Layout;
