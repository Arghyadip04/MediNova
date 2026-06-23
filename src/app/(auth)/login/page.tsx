import AuthCard from "@/components/auth/AuthCard";
import LoginForm from "@/components/auth/LoginForm";

export default function LoginPage() {
  return (
    <AuthCard>

      <h1 className="text-3xl font-bold">
        Welcome Back 👋
      </h1>

      <p className="mt-2 text-slate-500">
        Login to continue to MediNova HMS
      </p>

      <LoginForm />

    </AuthCard>
  );
}