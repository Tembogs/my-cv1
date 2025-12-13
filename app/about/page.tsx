"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section
      id="about"
      className="px-6 md:px-16 lg:px-28 py-20 bg-white/60 dark:bg-black"
    >
      {/* Section Title */}
      <motion.h2
        className="text-4xl font-bold text-center mb-12 text-black dark:text-white"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        About <span className="text-blue-600">Me</span>
      </motion.h2>

      <div className="grid md:grid-cols-2 gap-14 items-start">
        {/* ==== LEFT: About Text ==== */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-4 text-gray-700 leading-relaxed"
        >
          <p className="text-lg dark:text-gray-300">
            I am a passionate <span className="font-semibold text-blue-600">Full-stack Developer</span> 
             {" "}specializing in building modern, responsive, and scalable web applications with 
            <span className="font-semibold"> Next.js, React, TypeScript, and TailwindCSS, Express, MongoDb, RESTful APIs, Node.Js and Javascript</span>.
          </p>

          <p className="text-lg dark:text-gray-300">
            My focus is on creating clean seamless, optimizing performance, and ensuring accessibility.
            I enjoy solving real-world problems and turning ideas into high-quality digital products.
          </p>

          <p className="text-lg dark:text-gray-300">
            When I’m not coding, I learn new technologies, explore open-source projects, and improve
            my skills to stay ahead in the fast-moving web ecosystem.
          </p>
        </motion.div>

        {/* ==== RIGHT: Skills Box ==== */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h3 className="text-2xl font-semibold text-black mb-4">Skills</h3>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {[
              { name: "HTML", color: "from-orange-400 to-red-500" },
              { name: "CSS", color: "from-blue-400 to-blue-600" },
              { name: "JavaScript", color: "from-yellow-400 to-amber-500" },
              { name: "TypeScript", color: "from-blue-500 to-blue-700" },
              { name: "React", color: "from-cyan-400 to-blue-500" },
              { name: "Next.js", color: "from-gray-700 to-black" },
              { name: "TailwindCSS", color: "from-teal-400 to-teal-600" },
              { name: "Node.js", color: "from-green-500 to-green-700" },
              { name: "Git/GitHub", color: "from-gray-500 to-gray-700" },
              { name: "MongoDB", color: "from-green-400 to-green-600" },
              { name: "Express", color: "from-gray-600 to-gray-800" },
              { name: "RESTful APIs", color: "from-purple-400 to-purple-600" },
            ].map((skill) => (
              <motion.div
                key={skill.name}
                whileHover={{ scale: 1.08 }}
                className={`
                  px-4 py-3 
                  rounded-xl 
                  text-center 
                  font-semibold 
                  text-white  
                  bg-gradient-to-r ${skill.color}
                  transition 
                  cursor-pointer
                `}
              >
                {skill.name}
              </motion.div>
            ))}
          </div>

        </motion.div>
      </div>
    </section>
  );
}
