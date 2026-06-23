import AuthCard from "@/components/auth/AuthCard";
import ForgotPasswordForm from "@/components/auth/ForgotPasswordForm";

export default function ForgotPasswordPage() {
  return (
    <AuthCard>
      <h2 className="text-center text-3xl font-bold">
        Forgot Password
      </h2>

      <p className="mt-2 text-center text-slate-500">
        Enter your email address to continue.
      </p>

      <ForgotPasswordForm />
    </AuthCard>
  );
}