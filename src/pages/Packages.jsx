import { motion } from "framer-motion";
import React from "react";

export default function Packages() {
  const pkgs = [
    {
      title: "Classic",
      
      items: [
        "Book now to know the price"
      ],
    },
    {
      title: "Cinematic",
      
      items: [
       "Book now to know the price"
      ],
    },
    {
      title: "Luxury",
      
      items: [
      "Book now to know the price"
      ],
    },
  ];

  return (
  


    <section className="bg-gradient-to-b from-black via-gray-900 to-black text-white py-24 px-6">
       <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl font-bold mb-8 tracking-tight"
        >
          Wedding Packages
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-gray-400 max-w-2xl mx-auto mb-16 text-lg"
        >
          Choose a package that suits your story — crafted for every couple who
          believes in timeless memories.
          
        </motion.p>


        {/* Cards Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {pkgs.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              whileHover={{ scale: 1.05 }}
              className="relative bg-gray-800/40 border border-gray-700 rounded-2xl p-8 backdrop-blur-md hover:shadow-2xl hover:shadow-purple-500/20 transition-all duration-300"
            >
              <h4 className="text-2xl font-semibold mb-2">{p.title}</h4>
              
              <ul className="space-y-2 text-gray-300 mb-6">
                {p.items.map((it, idx) => (
                  <li key={idx}>• {it}</li>
                ))}
              </ul>
              <motion.a
                whileHover={{ backgroundColor: "#8B5CF6", color: "#fff" }}
                href="/book"

                className="inline-block px-6 py-2 border border-purple-500 rounded-full transition-colors duration-300"
              >
                Book Now
              </motion.a>
            </motion.div>
          ))}
        </div>
      </div>
      </div>
    </section>
    
  );
}
