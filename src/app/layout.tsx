import type { Metadata } from "next";
import { ThemeProvider } from "next-themes";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "react-hot-toast";

const geistSans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Patient Management System",
  description: "Modern Patient Management System",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <ThemeProvider
  attribute="class"
  defaultTheme="light"
  enableSystem={false}
>
  {children}

  <Toaster
    position="top-right"
    reverseOrder={false}
    toastOptions={{
      duration: 3000,
      style: {
        borderRadius: "12px",
        background: "#ffffff",
        color: "#111827",
        fontWeight: "600",
      },
      success: {
        style: {
          border: "2px solid #22c55e",
        },
      },
      error: {
        style: {
          border: "2px solid #ef4444",
        },
      },
    }}
  />

</ThemeProvider>
      </body>
    </html>
  );
}