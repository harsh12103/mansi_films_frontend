import { motion } from "framer-motion";
import React from "react";
import { FaEnvelope, FaInstagram, FaYoutube } from "react-icons/fa";

export default function Contact() {
  return (
    
  


    <section className="bg-gradient-to-b from-black via-gray-900 to-black text-white py-24 px-6 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto text-center">
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl font-bold mb-4 tracking-tight"
        >
          Let’s Connect
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-gray-400 mb-12 text-lg"
        >
          Meerut Main Branch • Services available all over India
          <br /> We’d love to be part of your beautiful story.
        </motion.p>

        {/* Contact Details */}
        <div className="flex flex-col md:flex-row justify-center items-center gap-10 relative">
          {[
            {
              name: "Instagram",
              icon: <FaInstagram className="text-2xl" />,
              href: "https://www.instagram.com/mansifilms/",
              gradient: "from-purple-600 to-pink-500 hover:from-pink-600 hover:to-purple-600",
              shadow: "hover:shadow-pink-500/50",
              delay: 0.2,
            },
            {
              name: "YouTube",
              icon: <FaYoutube className="text-2xl" />,
              href: "https://www.youtube.com/@mansifilmsstudio9448",
              gradient: "from-red-600 to-orange-500 hover:from-orange-600 hover:to-red-700",
              shadow: "hover:shadow-red-500/50",
              delay: 0.4,
            },
            {
              name: "Email Us",
              icon: <FaEnvelope className="text-2xl" />,
              href: "mailto:mansifilms3@gmail.com",
              gradient: "from-blue-600 to-indigo-600 hover:from-indigo-700 hover:to-blue-700",
              shadow: "hover:shadow-blue-500/50",
              delay: 0.6,
            },
          ].map((item, i) => (
            <motion.a
              key={i}
              href={item.href}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 20 }}
              animate={{
                opacity: 1,
                y: [0, -8, 0],
              }}
              transition={{
                delay: item.delay,
                duration: 3,
                repeat: Infinity,
                repeatType: "reverse",
              }}
              className={`flex items-center gap-3 px-6 py-3 rounded-full font-semibold text-white shadow-lg ${item.shadow} transition-all duration-300 bg-gradient-to-r ${item.gradient} animate-pulse-slow`}
            >
              {item.icon}
              {item.name}
            </motion.a>
          ))}
        </div>

        {/* WhatsApp Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="mt-14"
        >
          <a
            href="https://wa.me/919897426021"
            target="_blank"
            rel="noreferrer"
            className="inline-block px-8 py-3 bg-green-500 hover:bg-green-600 text-white rounded-full font-semibold shadow-lg hover:shadow-green-500/40 transition-all duration-300 animate-pulse"
          >
            💬 Chat on WhatsApp
          </a>
          <p className="text-gray-400 mt-6">📞 +91 9897426021</p>
        </motion.div>
      </div>
      </div>
    </section>
    
  )
}
