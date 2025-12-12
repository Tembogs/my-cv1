"use client";

import Link from "next/link";
import { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import Dark from "../darkMode/page";
import clsx from "clsx";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("Home");
  const pathName = usePathname()


  const links = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Projects", href: "/projects" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-xl bg-black/40 border-b border-white/10 shadow-lg">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        
        {/* Logo */}
        <Link href="/" className="text-2xl font-bold text-white tracking-wide">
          Temmy<span className="text-blue-500">.dev</span>
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-10 text-white font-medium">
          {links.map((item) => {
            const path = pathName === item.href
            return (
            <li key={item.label}>
              <Link
                href={item.href}
                className={clsx(
                  "px-4 py-2 rounded-lg transition-all duration-300",
                   path
                    ? "bg-blue-600 text-white shadow-md scale-105"
                    : "hover:bg-white/10 hover:text-blue-400 hover:scale-105"
                )}
                onClick={() => setActive(item.label)}
              >
                {item.label}
              </Link>
            </li>
          )})}
        </ul>

        {/* Mobile Menu Button */}
        <button
          className="text-white text-3xl md:hidden"
          onClick={() => setOpen(!open)}
        >
          {open ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={clsx(
          "md:hidden bg-black/80 backdrop-blur-xl border-t border-white/10 transition-all duration-300 overflow-hidden",
          open ? "max-h-96 opacity-100 py-4" : "max-h-0 opacity-0 py-0"
        )}
      >
        <ul className="flex flex-col gap-6 px-6 text-white">
          {links.map((item) => (
            <li key={item.label}>
              <Link
                href={item.href}
                className={clsx(
                  "block px-4 py-2 rounded-lg transition-all duration-300",
                  active === item.label
                    ? "bg-blue-600 text-white"
                    : "hover:bg-white/10 hover:text-blue-400"
                )}
                onClick={() => {
                  setActive(item.label);
                  setOpen(false);
                }}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <Dark />
    </nav>
  );
}
