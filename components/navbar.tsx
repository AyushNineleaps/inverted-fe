"use client";

import { useAuth } from "@/context/auth-context";
import Link from "next/link";
import { useRouter } from "next/navigation";

const Navbar = () => {
  const { user, loading, authLogoutUser } = useAuth();
  const router = useRouter();

  if (!user || loading) {
    return null;
  }

  return (
    <nav className="border-b border-border bg-background">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <div>
          <h1 className="text-lg font-semibold tracking-tight">Inverted</h1>
        </div>

        <div className="flex justify-between gap-2 divide-x divide-gray-300 dark:divide-gray-700">
          {(user.user.role === "admin" || user.user.role === "visitor") && (
            <div className="pr-4">
              <Link href="/landing">Profile</Link>
            </div>
          )}
          {user.user.role === "admin" && (
            <div className="pl-4 pr-4">
              <Link href="/dashboard/users">Users List</Link>
            </div>
          )}

          {(user.user.role === "admin" || user.user.role === "visitor") && (
            <div className="pl-4 pr-4">
              <Link href="/dashboard/resume">Resume</Link>
            </div>
          )}
          {user.user.role === "admin" && (
            <div className="pl-4 pr-4">
              <Link href="/dashboard/candidate-search">Search</Link>
            </div>
          )}
          {user.user.role === "admin" && (
            <div className="pl-4 pr-4">
              <Link href="/dashboard/chatbot">Bot</Link>
            </div>
          )}
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden text-right sm:block">
            <p className="text-sm font-medium">{user.user.name}</p>
            <p className="text-xs text-muted-foreground">{user.user.email}</p>
          </div>

          <button
            onClick={authLogoutUser}
            className="cursor-pointer rounded-lg border border-border px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground"
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
