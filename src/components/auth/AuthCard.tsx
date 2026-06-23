interface Props {
  children: React.ReactNode;
}

export default function AuthCard({
  children,
}: Props) {
  return (
    <div className="w-full max-w-md">

      <div className="rounded-[32px] border border-white/30 bg-white/90 p-8 shadow-2xl backdrop-blur-xl transition-all duration-300 hover:shadow-blue-200">

        <div className="mb-8 text-center">

          <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 text-4xl text-white shadow-lg">
            🏥
          </div>

          <h1 className="text-3xl font-extrabold text-slate-800">
            MediNova HMS
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Hospital Management System
          </p>

        </div>

        {children}

      </div>

    </div>
  );
}