// src/app/auth/login/components/LoginForm.tsx

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { createClient } from "@/../utils/supabase/client";

const supabase = createClient();

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    loginWithGoogle();
  };

  const loginWithGoogle = async () => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
      },
    });
    if (error) console.error("Login error:", error.message);
  };
  return (
    <div className="relative flex h-screen items-center justify-center px-5">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="/webflix-background.jpg"
          alt="WebFlix hero"
          fill
          priority
          className="hidden object-cover sm:block"
        />
        <div className="absolute inset-0 bg-black/50" />
      </div>

      {/* Form Container */}
      <div className="w-full max-w-lg rounded-md px-5 py-10 sm:bg-black/65 sm:px-12 sm:py-14">
        <h1 className="mb-6 text-3xl font-bold text-white sm:text-4xl">
          Sign In
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="email" className="sr-only">
              Email or mobile number
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email or mobile number"
              required
              className="w-full rounded-sm border border-gray-600 bg-black p-4 font-light text-white placeholder-gray-400 focus:ring-2 focus:ring-white focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="password" className="sr-only">
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              required
              className="w-full rounded-sm border border-gray-600 bg-black p-4 font-light text-white placeholder-gray-400 focus:ring-2 focus:ring-white focus:outline-none"
            />
          </div>

          {errorMsg && <p className="text-sm text-red-500">{errorMsg}</p>}

          <button
            type="submit"
            className="w-full rounded-sm bg-red-600 py-3 font-medium text-white transition duration-200 hover:bg-red-700"
          >
            Sign In
          </button>
        </form>

        {/* Extra Actions */}
        <div className="mt-6 text-center text-gray-400">
          <p>OR</p>
          <button
            onClick={loginWithGoogle}
            className="mt-4 w-full rounded-sm bg-[#2e2e2e] py-3 font-medium text-white transition duration-200 hover:bg-[#212121]"
          >
            Sign-In With Google
          </button>
        </div>

        <div className="mt-4 text-lg font-light text-white">
          <div className="mb-3 text-center">
            <a href="#" className="underline hover:underline">
              Forgot password?
            </a>
          </div>
          <div className="flex items-center">
            <input type="checkbox" id="rememberMe" className="mr-2" />
            <label htmlFor="rememberMe">Remember me</label>
          </div>
        </div>

        <div className="mt-5 text-gray-400 sm:text-base">
          <p>
            New to WebFlix?{" "}
            <a href="/auth/signup" className="text-white hover:underline">
              Sign up now.
            </a>
          </p>
          <p className="mt-5 text-xs sm:text-sm">
            This page is protected by Google reCAPTCHA to ensure you are not a
            bot.{" "}
            <a href="#" className="text-blue-500 underline hover:underline">
              Learn more.
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
