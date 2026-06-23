import { Star } from "lucide-react";

interface TestimonialCardProps {
  name: string;
  role: string;
  review: string;
}

export default function TestimonialCard({
  name,
  role,
  review,
}: TestimonialCardProps) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-lg transition">
      <div className="flex mb-4">
        {[1,2,3,4,5].map((i)=>(
          <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400"/>
        ))}
      </div>

      <p className="text-slate-600 leading-7">
        "{review}"
      </p>

      <div className="mt-6">
        <h4 className="font-semibold text-slate-900">
          {name}
        </h4>

        <p className="text-sm text-slate-500">
          {role}
        </p>
      </div>
    </div>
  );
}