import AuthCard from "@/components/auth/AuthCard";
import RegisterForm from "@/components/auth/RegisterForm";

export default function RegisterPage() {
  return (
    <AuthCard>

      <h1 className="text-3xl font-bold">
        Create Account
      </h1>

      <p className="mt-2 text-slate-500">
        Join MediNova HMS today
      </p>

      <RegisterForm />

    </AuthCard>
  );
}