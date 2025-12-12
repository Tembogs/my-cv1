"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function Projects() {
  const filters = ["All", "Frontend", "Fullstack", "UI/UX"];

  const [active, setActive] = useState("All");

  const projects = [
    {
      title: "Portfolio Website",
      desc: "A modern portfolio built with Next.js & TailwindCSS.",
      image: "/projects/portfolio.png",
      category: "Frontend",
    },
    {
      title: "E-Commerce Store",
      desc: "Fullstack e-commerce store with payments & admin.",
      image: "/projects/store.png",
      category: "Fullstack",
    },
    {
      title: "Dashboard UI",
      desc: "Responsive admin dashboard using React & Tailwind.",
      image: "/projects/dashboard.png",
      category: "UI/UX",
    },
    {
      title: "API Authentication System",
      desc: "JWT auth with Next.js backend and MongoDB.",
      image: "/projects/auth.png",
      category: "Fullstack",
    },
  ];

  const filteredProjects =
    active === "All"
      ? projects
      : projects.filter((p) => p.category === active);

  return (
    <section className="px-6 md:px-20 py-20 max-w-7xl mx-auto">
      {/* Title */}
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl md:text-5xl font-bold text-center mb-14"
      >
        Projects
      </motion.h1>

      {/* Filters */}
      <div className="flex justify-center gap-4 mb-10">
        {filters.map((filter) => (
          <button
            key={filter}
            onClick={() => setActive(filter)}
            className={`
              px-5 py-2 rounded-full border transition
              ${
                active === filter
                  ? "bg-blue-600 text-white border-white shadow-lg"
                  : "border-gray-300 text-gray-600 dark:text-blue-500 dark:border-blue-600 hover:bg-gray-100"
              }
            `}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* Project Cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {filteredProjects.map((project, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.03 }}
            className="bg-white shadow-md rounded-xl overflow-hidden border hover:shadow-xl transition"
          >

            <div className="h-48 w-full overflow-hidden">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover hover:scale-110 transition duration-500"
              />
            </div>

            <div className="p-5">
              <h3 className="text-xl font-semibold text-blue-600">{project.title}</h3>
              <p className="text-gray-600 mt-2">{project.desc}</p>

              <span className="inline-block mt-3 px-3 py-1 text-sm rounded-full bg-blue-100 text-blue-600">
                {project.category}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
