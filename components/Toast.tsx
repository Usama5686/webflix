// components/Toast.tsx

"use client";

import { useSelector, useDispatch } from "react-redux";
import { RootState } from "@/app/store";
import { clearToast } from "@/app/store/slices/toastSlice";
import { useEffect } from "react";

export default function Toast() {
  const dispatch = useDispatch();
  const { message } = useSelector((state: RootState) => state.toast);

  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => {
        dispatch(clearToast());
      }, 8000);
      return () => clearTimeout(timer);
    }
  }, [message, dispatch]);

  if (!message) return null;

  const color = "bg-red-600";

  return (
    <div className="fixed right-5 bottom-5 z-50">
      <div className={`rounded px-4 py-2 text-white shadow-lg ${color}`}>
        {message}
      </div>
    </div>
  );
}
