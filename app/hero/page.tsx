"use client";

import Image from "next/image";
import Pic from "@/public/me.jpg";
import { motion } from "framer-motion";
import TypingText from "../typing/page";
import clsx from "clsx";

export default function Hero() {
  return (
    <section
      id="home"
      className={clsx("min-h-[90vh] flex flex-col-reverse md:flex-row items-center justify-center gap-10 px-6 md:px-16 lg:px-28 py-20 transition-colors duration-500",
        "bg-white/60 ", 
        "dark:bg-black"
      )}
    >
      {/* Left Text Area */}
      <motion.div
        className="flex-1 text-center md:text-left"
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7 }}
      >
        {/* Heading */}
        <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white leading-tight transition-colors duration-500">
          Hi, I’m{" "}
          <span className="text-blue-600 dark:text-blue-400 transition-colors duration-500">
            Temmy Ezekiel
          </span>
        </h1>

        {/* Animated typing role */}
        <motion.p
          className="text-xl md:text-2xl text-gray-700 dark:text-gray-300 mt-4 flex items-center justify-center md:justify-start"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          A{" "}
          {/* <span className="text-blue-600 dark:text-blue-400 font-semibold mx-2 typing">
            Full-Stack Developer
          </span> */}

          <TypingText/>
        </motion.p>

        {/* Description */}
        <p className="text-gray-600 dark:text-gray-300 mt-4 md:max-w-lg transition-colors duration-500">
          I build modern, responsive, and high-performance web applications using
          React, Next.js, TailwindCSS, TypeScript, Node.js, Express, MongoDB, and
          JavaScript.
        </p>

        {/* Call-to-Actions */}
        <div className="mt-6 flex flex-col md:flex-row gap-4 md:gap-6 justify-center md:justify-start">
          <a
            href="#contact"
            className="px-6 py-3 bg-gradient-to-r from-blue-800 via-blue-600 to-blue-300 text-white rounded-lg shadow-lg hover:bg-gradient-to-r hover:from-blue-300 hover:via-blue-500 hover:to-blue-800  dark:bg-blue-500 dark:hover:bg-blue-400 transition-colors duration-300"
          >
            Hire Me
          </a>

          <a
            href="#projects"
            className="px-6 py-3 border border-blue-600 text-blue-600 rounded-lg  dark:border-blue-400 hover:bg-blue-500 hover:text-white dark:text-blue-400 dark:hover:bg-blue-900 transition-colors duration-300"
          >
            View Projects
          </a>
        </div>
        
      </motion.div>

      {/* Right Image Area */}
      <motion.div
        className="flex-1 flex justify-center md:justify-end"
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7 }}
      >
        <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden shadow-2xl border-4 border-blue-600 dark:border-blue-400 transition-colors duration-500">
          <Image
            src={Pic}
            alt="Temmy's Photo"
            fill
            className="object-cover"
          />
        </div>
      </motion.div>
    </section>
  );
}
