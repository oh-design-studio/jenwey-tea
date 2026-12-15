import type { Metadata } from "next";
import { LoginForm } from "@/components/sections/auth/LoginForm";

export const metadata: Metadata = {
  title: "Log In | Jenwey Tea Co.",
  description: "Sign in or create an account to manage your orders.",
};

export default function LoginPage() {
  return <LoginForm />;
}
