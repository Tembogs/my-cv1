"use client";

import Link from "next/link";
import { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import Dark from "../darkMode/page"; // Assuming this is your toggle button
import clsx from "clsx";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathName = usePathname(); 

  const links = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Projects", href: "/projects" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <nav className={clsx(
      "fixed top-0 left-0 w-full z-50 backdrop-blur-xl border-b shadow-lg transition-colors duration-300",
      "bg-white border-gray-200 text-gray-900",
      // DARK MODE: Black background, gray border, white text
      "dark:bg-black dark:border-white/10 dark:text-white"
    )}>
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        
        {/* Logo */}
        <Link href="/" className="text-2xl font-bold tracking-wide">
          Temmy
          {/* Text is blue in light mode, lighter blue or white in dark mode */}
          <span className="text-blue-600 dark:text-blue-400">.dev</span>
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-10 font-medium">
          {links.map((item) => {
            const isActive = pathName === item.href;
            return (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className={clsx(
                    "px-4 py-2 rounded-lg transition-all duration-300",
                    isActive
                      ? "bg-blue-600 text-white shadow-md scale-105"
                      : "hover:bg-gray-200 dark:hover:bg-white/10 hover:text-blue-600 dark:hover:text-blue-400 hover:scale-105"
                  )}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
          
          {/* Moved Dark Toggle inside the flex container so it sits next to menu */}
          <li>
            <Dark />
          </li>
        </ul>

        {/* Mobile Menu Button & Toggle (for mobile) */}
        <div className="flex items-center gap-4 md:hidden">
            <Dark /> 
            <button
              className="text-3xl focus:outline-none"
              onClick={() => setOpen(!open)}
            >
              {open ? <FiX /> : <FiMenu />}
            </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={clsx(
          "md:hidden border-t transition-all duration-300 overflow-hidden",
          // Mobile menu background colors
          "bg-white/90 dark:bg-black/90 border-gray-200 dark:border-white/10",
          open ? "max-h-96 opacity-100 py-4" : "max-h-0 opacity-0 py-0"
        )}
      >
        <ul className="flex flex-col gap-6 px-6">
          {links.map((item) => {
             const isActive = pathName === item.href;
             return (
            <li key={item.label}>
              <Link
                href={item.href}
                className={clsx(
                  "block px-4 py-2 rounded-lg transition-all duration-300",
                  isActive
                    ? "bg-blue-600 text-white"
                    : "hover:bg-gray-100 dark:hover:bg-white/10 hover:text-blue-500"
                )}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            </li>
          )})}
        </ul>
      </div>
    </nav>
  );
}