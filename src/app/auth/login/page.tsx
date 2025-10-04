import React from "react";
import LoginForm from "./components/LoginForm";
import { getUserServer } from "../../../../utils/getUserServer";
import { redirect } from "next/navigation";

async function LoginPage() {
  const { user } = await getUserServer();

  if (user) {
    redirect("/");
  }
  return (
    <div>
      <LoginForm />
    </div>
  );
}

export default LoginPage;
