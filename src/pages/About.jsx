import { motion } from "framer-motion";
import React from "react";

export default function About() {
  return (
  


    <section className="bg-gradient-to-b from-black via-gray-900 to-black text-white py-24 px-6">
       <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
       {/* Page content */}
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl font-bold mb-6 text-center tracking-tight"
        >
          About Mansi Films
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-gray-400 max-w-3xl mx-auto text-center mb-16 leading-relaxed"
        >
          Capturing Love Stories Since 2000.  
          Based in Meerut, serving all over India — we at <span className="text-purple-400 font-medium">Mansi Films</span> combine cinematic creativity and heartfelt storytelling to create timeless memories that couples cherish forever.
        </motion.p>

        {/* Content */}
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <motion.img
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            src="/public/New folder/WhatsApp Image 2025-11-05 at 16.16.20_77062d81.jpg"
            alt="about"
            className="rounded-3xl shadow-2xl hover:scale-105 transition-transform duration-500"
          />

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-3xl font-semibold mb-4 text-purple-400">Our Team</h3>
            <p className="text-gray-300 leading-relaxed mb-6">
              Our passionate team of filmmakers, photographers, and editors share
              one vision — to tell every couple’s story with emotion, elegance, and
              artistry. From intimate weddings to grand celebrations, every frame we
              capture reflects genuine love and timeless beauty.
            </p>

            <p className="text-gray-400 italic">
              “Your story deserves more than just a video — it deserves a legacy.”
            </p>
          </motion.div>
        </div>
      </div>
      </div>
    </section>
   
  );
}
