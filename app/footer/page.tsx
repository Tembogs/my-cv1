"use client"

import { Facebook, Github, Linkedin, Mail } from "lucide-react";
import { useState,  } from "react";
import clsx from "clsx";
import { usePathname } from "next/navigation";


const Footer = () => {
 const [active, setActive] = useState("Home")

 const  links = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Projects", href: "/projects" },
    { label: "Contact", href: "/contact" },
  ]
  const pathname = usePathname()
  return (
    <footer className="bg-gray-100 dark:bg-[#0d0d0d] text-gray-700 dark:text-gray-300 py-10 mt-20">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-10">

        {/* Brand */}
        <div>
          <h2 className="text-2xl font-bold text-blue-600 dark:text-blue-400">
            Temmy.
          </h2>
          <p className="mt-3 text-sm">
            Building responsive web experiences with clean UI and powerful backend logic.
          </p>
        </div>

        {/* Links */}
        <div>
          <h3 className="font-semibold mb-3 text-lg">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            {links.map((item) =>{
               const path = pathname === item.href
           return (
              <li 
              key={item.label}
              >
                <a 
                href={item.href}
                onClick={() => setActive(item.label)}
                className={clsx(
                "hover:text-blue-500",
                path 
                ? "text-blue-600 font-semibold"
                : "text-gray-700 dark:text-gray-300"
              )}>
                  {item.label}
                </a>
              </li>
            )})}
           
          </ul>
        </div>

        {/* Socials */}
        <div>
          <h3 className="font-semibold mb-3 text-lg">Connect</h3>
          <div className="flex items-center space-x-4">
            <a href="#" className="hover:text-blue-500"><Github size={22} /></a>
            <a href="#" className="hover:text-blue-500"><Linkedin size={22} /></a>
            <a href="#" className="hover:text-blue-500"><Facebook size={22} /></a>
            <a href="temmytizzy201@gmail.com" className="hover:text-blue-500">
              <Mail size={22} />
            </a>
          </div>
        </div>

      </div>

      <div className="text-center mt-10 text-sm border-t border-gray-300 dark:border-gray-700 pt-5">
        © {new Date().getFullYear()} Temmy — All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
