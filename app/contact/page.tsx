"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function ContactPage() {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setLoading(true);
    setStatus("");

    const form = new FormData(e.target);
    const data = {
      name: form.get("name"),
      email: form.get("email"),
      message: form.get("message"),
    };

    const res = await fetch("/api/contact", {
      method: "POST",
      body: JSON.stringify(data),
    });

    const result = await res.json();
    setLoading(false);

    if (result.ok) {
      setStatus("success");
      e.target.reset();
    } else {
      setStatus("error");
    }
  };

  return (
    <section className="px-6 md:px-20 py-20 max-w-4xl mx-auto">
      {/* Title */}
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl md:text-5xl font-bold text-center mb-10"
      >
        Contact Me
      </motion.h1>

      <form
        onSubmit={handleSubmit}
        className="bg-white border shadow-lg rounded-2xl p-8 space-y-6"
      >
        {/* Name */}
        <div>
          <label className="text-sm font-semibold dark:text-blue-600">Full Name</label>
          <motion.input
            whileFocus={{ scale: 1.02 }}
            type="text"
            name="name"
            required
            className="w-full p-3 mt-1 border border-gray-500 rounded-lg focus:ring focus:ring-blue-200 outline-none"
          />
        </div>

        {/* Email */}
        <div>
          <label className="text-sm font-semibold dark:text-blue-600">Email Address</label>
          <motion.input
            whileFocus={{ scale: 1.02 }}
            type="email"
            name="email"
            required
            className="w-full p-3 mt-1 border border-gray-500 rounded-lg focus:ring focus:ring-blue-200 outline-none"
          />
        </div>

        {/* Message */}
        <div>
          <label className="text-sm font-semibold dark:text-blue-600">Message</label>
          <motion.textarea
            whileFocus={{ scale: 1.02 }}
            name="message"
            rows={5}
            required
            className="w-full p-3 mt-1 border border-gray-500 rounded-lg resize-none focus:ring focus:ring-blue-200 outline-none"
          ></motion.textarea>
        </div>

        {/* Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 disabled:bg-gray-400 transition"
        >
          {loading ? "Sending..." : "Send Message"}
        </button>

        {/* Status */}
        {status === "success" && (
          <p className="text-green-600 text-center">Message sent successfully!</p>
        )}
        {status === "error" && (
          <p className="text-red-600 text-center">Failed to send message.</p>
        )}
      </form>
    </section>
  );
}
