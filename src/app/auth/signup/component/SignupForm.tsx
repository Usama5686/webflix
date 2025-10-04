"use client";

import { useState, useTransition } from "react";
import { useDispatch } from "react-redux";
import { showToast } from "@/app/store/slices/toastSlice";
import { signupAction } from "../actions/actions";
import { redirect } from "next/navigation";

export default function SignupForm({ top }: { top: boolean }) {
  const dispatch = useDispatch();
  const [email, setEmail] = useState("");
  const [pending, startTransition] = useTransition();

  async function handleSubmit(formData: FormData) {
    startTransition(async () => {
      const result = await signupAction(formData);

      if (result?.error) {
        dispatch(showToast({ message: result.error, type: "error" }));
      } else if (result?.success) {
        dispatch(showToast({ message: result.success, type: "success" }));
        redirect("/auth/login");
      }
    });
  }

  return (
    <div>
      <form action={handleSubmit}>
        <div
          className={`flex flex-col space-y-4 sm:flex-row sm:space-y-0 sm:space-x-4 ${!top && "lg:mx-auto lg:w-[70%]"} `}
        >
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            type="email"
            name="email"
            placeholder="Email address"
            className="flex-grow rounded-sm rounded-l-md border border-gray-500 bg-black/30 p-4 text-white placeholder:text-white focus:outline-white"
          />
          <div className={`${top && "flex justify-center"}`}>
            <button
              type="submit"
              disabled={pending}
              className="flex h-full items-center justify-center gap-2 rounded-sm bg-red-600 px-6 py-3 text-lg font-semibold text-white transition hover:bg-red-700 disabled:opacity-50 lg:text-2xl"
            >
              {pending ? "Signing up..." : "Get Started"}
              <svg
                viewBox="0 0 24 24"
                width="24"
                height="24"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                role="img"
              >
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M15.5859 12L8.29303 19.2928L9.70725 20.7071L17.7072 12.7071C17.8948 12.5195 18.0001 12.2652 18.0001 12C18.0001 11.7347 17.8948 11.4804 17.7072 11.2928L9.70724 3.29285L8.29303 4.70706L15.5859 12Z"
                  fill="currentColor"
                />
              </svg>
            </button>
          </div>
        </div>
        {email && (
          <div className={`start my-2 flex ${!top && "lg:mx-auto lg:w-[70%]"}`}>
            <input
              required
              type="password"
              name="password"
              placeholder="Password"
              className="flex-grow rounded-sm rounded-l-md border border-gray-500 bg-black/30 p-4 text-white placeholder:text-white focus:outline-white"
            />
          </div>
        )}
      </form>
    </div>
  );
}
