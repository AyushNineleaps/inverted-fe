"use client";
import { useAuth } from "@/context/auth-context";
import { ApiError } from "@/lib/api-client";
import { getProfile, loginUser, registerUser } from "@/services/auth.service";
import { LoginPayload, RegisterPayload } from "@/types/auth";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { toast } from "sonner";

const Login = () => { 
  const { user, loading } = useAuth();
  const [login, setLogin] = useState(true);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const resetState = () => {
    setEmail("");
    setName("");
    setPassword("");
  };

  useEffect(() => {
    // if (loading) return;

    if (user && !loading) {
      console.log(` router.replace("/landing");`, structuredClone(user));

      router.replace("/landing");
    }
  }, [user, loading, router]);

  const loginHandler = async () => {
    let errorList: string[] = [];
    console.log(email, password);
    if (password.trim().length === 0) {
      errorList.push("Please enter Password.");
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      errorList.push("Enter Valid email.");
    }
    if (errorList.length) {
      for (let e of errorList) {
        toast.error(e);
      }
      return;
    }
    let payload: LoginPayload = {
      email: email,
      password: password,
    };
    try {
      const data = await loginUser(payload);
      console.log("data", data);
      router.replace("/landing");
      return;
    } catch (error) {
      const apiError = error as ApiError;
      toast.error(apiError.message);
    }
  };

  const registrationHandler = async () => {
    let errorList: string[] = [];
    console.log(email, password);
    if (password.trim().length < 6) {
      errorList.push("Password length should be atleast 6.");
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      errorList.push("Enter Valid email.");
    }

    if (name.trim().length === 0) {
      errorList.push("Please enter Name.");
    }
    if (errorList.length) {
      for (let e of errorList) {
        toast.error(e);
      }
    } else {
      try {
        let payload: RegisterPayload = {
          email: email,
          password: password,
          name: name,
        };
        const data = await registerUser(payload);
        toast.success(
          `Welcome ${data.user.name}! Your account has been created.`,
        );
        resetState();
        setLogin(true);
      } catch (error) {
        const apiError = error as ApiError;
        if (apiError.status === 409) {
          toast.error(apiError.message);
          return;
        }
        toast.error(apiError.message);
      }
    }
  };
  if (login) {
    return (
      <div className="p-6 mx-auto border border-border rounded-xl bg-background text-foreground mt-10">
        <div className="flex flex-col space-y-2">
          <label className="font-semibold">Email:</label>
          <input
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            type="email"
            className="border border-border p-2 rounded bg-background text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
          />

          <label className="font-semibold">Password:</label>
          <input
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            type="password"
            className="border border-border p-2 rounded bg-background text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
          />
          <div className="flex flex-col gap-4">
            <button
              onClick={() => loginHandler()}
              className="cursor-pointer bg-primary text-background p-2 rounded font-medium"
            >
              Login
            </button>
          <button
            onClick={() => {
              setLogin(false);
              resetState();
            }}
            className="cursor-pointer hover:underline text-sm block text-center w-full"
          >
            Register
          </button>
          <button
            className="cursor-pointer bg-primary text-background p-2 rounded font-medium"
            onClick={() => {
              window.location.href = "http://localhost:8000/google/login";
            }}
          >
            Continue with Google
          </button>
          </div>

        </div>
      </div>
    );
  } else {
    return (
      <div className="p-6 max-w-sm mx-auto border border-border rounded-xl shadow-md space-y-4 bg-background text-foreground mt-10">
        <div className="flex flex-col space-y-2">
          <label className="font-semibold">Name:</label>
          <input
            value={name}
            onChange={(event) => setName(event?.target.value)}
            type="text"
            className="border border-border p-2 rounded bg-background text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
          />

          <label className="font-semibold">Email:</label>
          <input
            value={email}
            onChange={(event) => setEmail(event?.target.value)}
            type="email"
            className="border border-border p-2 rounded bg-background text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
          />

          <label className="font-semibold">Password:</label>
          <input
            value={password}
            onChange={(event) => setPassword(event?.target.value)}
            type="password"
            className="border border-border p-2 rounded bg-background text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
          />

          <button
            onClick={() => registrationHandler()}
            className="cursor-pointer bg-primary text-background p-2 rounded font-medium"
          >
            Register
          </button>

          <button
            onClick={() => {
              setLogin(true);
              resetState();
            }}
            className="cursor-pointer hover:underline text-sm pt-2 text-center"
          >
            Back To Login
          </button>
        </div>
      </div>
    );
  }
};

export default Login;
