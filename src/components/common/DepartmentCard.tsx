import { LucideIcon } from "lucide-react";

interface DepartmentCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
}

export default function DepartmentCard({
  icon: Icon,
  title,
  description,
}: DepartmentCardProps) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
      <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-100">
        <Icon className="h-7 w-7 text-blue-600" />
      </div>

      <h3 className="text-xl font-bold text-slate-900">
        {title}
      </h3>

      <p className="mt-3 text-slate-600">
        {description}
      </p>
    </div>
  );
}