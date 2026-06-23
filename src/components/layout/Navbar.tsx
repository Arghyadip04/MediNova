"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, CalendarPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { navigation } from "@/constants/navigation";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed left-0 top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-white/95 shadow-md backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">

        {/* Logo */}
        <Link href="#home" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-600 text-xl font-bold text-white">
            M
          </div>

          <div>
            <h1 className="text-xl font-bold text-slate-900">
              MediNova
            </h1>

            <p className="text-xs text-slate-500">
              Healthcare Management System
            </p>
          </div>
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden items-center gap-8 lg:flex">
          {navigation.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="font-medium text-slate-700 transition hover:text-blue-600"
            >
              {item.name}
            </a>
          ))}
        </nav>

        {/* Desktop Buttons */}
        <div className="hidden items-center gap-3 lg:flex">
          <Button variant="outline">
            Login
          </Button>

          <Button className="bg-blue-600 hover:bg-blue-700">
            <CalendarPlus className="mr-2 h-4 w-4" />
            Book Appointment
          </Button>
        </div>

        {/* Mobile Button */}
        <button
          className="lg:hidden"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X /> : <Menu />}
        </button>

      </div>

      {/* Mobile Menu */}

      {isOpen && (
        <div className="border-t bg-white lg:hidden">
          <div className="flex flex-col p-5">

            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="py-3 text-slate-700"
                onClick={() => setIsOpen(false)}
              >
                {item.name}
              </a>
            ))}

            <Button className="mt-5">
              Login
            </Button>

          </div>
        </div>
      )}

    </header>
  );
}