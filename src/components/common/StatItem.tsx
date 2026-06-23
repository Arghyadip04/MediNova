"use client";

import CountUp from "react-countup";

interface StatItemProps {
  end: number;
  suffix: string;
  label: string;
}

export default function StatItem({
  end,
  suffix,
  label,
}: StatItemProps) {
  return (
    <div>
      <h3 className="text-3xl font-bold text-blue-600">
        <CountUp end={end} duration={2} />
        {suffix}
      </h3>

      <p className="text-slate-600 mt-1">
        {label}
      </p>
    </div>
  );
}