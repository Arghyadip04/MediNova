export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-blue-100 via-white to-indigo-100 p-6">

      {/* Background Blur Circle 1 */}
      <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-blue-400/30 blur-3xl" />

      {/* Background Blur Circle 2 */}
      <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-purple-400/30 blur-3xl" />

      {/* Background Blur Circle 3 */}
      <div className="absolute top-1/2 left-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-300/20 blur-3xl" />

      {/* Login Card */}
      <div className="relative z-10 w-full flex justify-center">
        {children}
      </div>

    </main>
  );
}