import { Calendar, CheckCircle2 } from "lucide-react";

interface FloatingCardProps {
  title: string;
  subtitle: string;
}

export default function FloatingCard({
  title,
  subtitle,
}: FloatingCardProps) {
  return (
    <div className="rounded-2xl bg-white p-4 shadow-xl border border-slate-200">
      <div className="flex items-center gap-3">

        <div className="rounded-full bg-blue-100 p-3">
          <Calendar className="h-5 w-5 text-blue-600" />
        </div>

        <div>
          <h4 className="font-semibold text-slate-900">
            {title}
          </h4>

          <p className="text-sm text-slate-500">
            {subtitle}
          </p>
        </div>

        <CheckCircle2 className="ml-auto h-5 w-5 text-green-500" />

      </div>
    </div>
  );
}