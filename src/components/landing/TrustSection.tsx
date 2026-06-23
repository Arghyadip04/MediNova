import { ShieldCheck, Clock3, Users, Award } from "lucide-react";
import Container from "@/components/common/Container";

const items = [
  {
    icon: Users,
    title: "5000+",
    subtitle: "Happy Patients",
  },
  {
    icon: ShieldCheck,
    title: "100%",
    subtitle: "Secure Records",
  },
  {
    icon: Clock3,
    title: "24/7",
    subtitle: "Support",
  },
  {
    icon: Award,
    title: "15+",
    subtitle: "Departments",
  },
];

export default function TrustSection() {
  return (
    <section className="bg-white py-16">
      <Container>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-100">
                  <Icon className="h-7 w-7 text-blue-600" />
                </div>

                <h3 className="text-3xl font-bold text-slate-900">
                  {item.title}
                </h3>

                <p className="mt-2 text-slate-600">
                  {item.subtitle}
                </p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}