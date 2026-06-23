import { ShieldCheck } from "lucide-react";

export default function HeroBadge() {
  return (
    <div className="inline-flex items-center gap-2 rounded-full bg-blue-100 px-4 py-2 text-sm font-medium text-blue-700">
      <ShieldCheck className="h-4 w-4" />
      Trusted Healthcare Platform
    </div>
  );
}