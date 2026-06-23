import Container from "@/components/common/Container";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white py-12">
      <Container>

        <div className="grid gap-10 md:grid-cols-3">

          <div>
            <h2 className="text-2xl font-bold">
              MediNova HMS
            </h2>

            <p className="mt-4 text-slate-400">
              Modern Healthcare Management System built with Next.js.
            </p>
          </div>

          <div>
            <h3 className="font-semibold">
              Quick Links
            </h3>

            <ul className="mt-4 space-y-2 text-slate-400">
              <li>Home</li>
              <li>Services</li>
              <li>Doctors</li>
              <li>Contact</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold">
              Contact
            </h3>

            <p className="mt-4 text-slate-400">
              support@medinova.com
            </p>

            <p className="text-slate-400">
              +91 XXXXX XXXXX
            </p>
          </div>

        </div>

        <div className="mt-10 border-t border-slate-700 pt-6 text-center text-slate-500">
          © 2026 MediNova HMS. All rights reserved.
        </div>

      </Container>
    </footer>
  );
}