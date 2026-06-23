import {
  ShieldCheck,
  Clock3,
  Database,
  Bell,
} from "lucide-react";

const features = [
  {
    title: "Secure Data",
    description: "Patient records are stored securely with role-based access.",
    icon: ShieldCheck,
  },
  {
    title: "24/7 Access",
    description: "Doctors and patients can access the system anytime.",
    icon: Clock3,
  },
  {
    title: "Centralized Records",
    description: "Manage all patient information from one dashboard.",
    icon: Database,
  },
  {
    title: "Smart Notifications",
    description: "Receive appointment reminders and important updates.",
    icon: Bell,
  },
];

export default function Features() {
  return (
    <section className="bg-slate-950 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center">
          <h2 className="text-4xl font-bold text-white">
            Why Choose Our System?
          </h2>

          <p className="mt-4 text-slate-400">
            Built to simplify healthcare management with speed, security, and reliability.
          </p>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-2">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="flex gap-5 rounded-2xl border border-white/10 bg-slate-900 p-8"
              >
                <div className="rounded-xl bg-blue-600 p-3">
                  <Icon className="h-6 w-6 text-white" />
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-white">
                    {feature.title}
                  </h3>

                  <p className="mt-2 text-slate-400">
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}