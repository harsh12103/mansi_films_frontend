import { AnimatePresence, motion } from "framer-motion";
import React, { useState } from "react";
import { FaChevronLeft, FaChevronRight, FaTimes } from "react-icons/fa";

export default function LightboxGallery({ photos }) {
  const [selectedIndex, setSelectedIndex] = useState(null);

  const openPhoto = (i) => setSelectedIndex(i);
  const closePhoto = () => setSelectedIndex(null);
  const prevPhoto = (e) => {
    e.stopPropagation();
    setSelectedIndex((prev) => (prev - 1 + photos.length) % photos.length);
  };
  const nextPhoto = (e) => {
    e.stopPropagation();
    setSelectedIndex((prev) => (prev + 1) % photos.length);
  };

  return (
    <motion.div
      className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4"
      initial="hidden"
      animate="visible"
      variants={{
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: { staggerChildren: 0.1 },
        },
      }}
    >
      {photos.map((photo, i) => (
        <motion.div
          key={i}
          className="overflow-hidden rounded-xl cursor-pointer group relative"
          variants={{
            hidden: { opacity: 0, y: 40, scale: 0.95 },
            visible: { opacity: 1, y: 0, scale: 1 },
          }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          whileHover={{ scale: 1.05 }}
          onClick={() => openPhoto(i)}
        >
          <motion.img
            src={photo}
            alt={`photo-${i}`}
            className="w-full h-full object-cover rounded-xl group-hover:scale-110 transition-transform duration-700"
            whileHover={{ rotate: 0.5 }}
          />
        </motion.div>
      ))}

      {/* Lightbox */}
      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div
            key="lightbox"
            className="fixed inset-0 bg-black/90 flex items-center justify-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closePhoto}
          >
            <button
              onClick={closePhoto}
              className="absolute top-6 right-6 text-white text-3xl hover:text-purple-400 transition"
            >
              <FaTimes />
            </button>
            <button
              onClick={prevPhoto}
              className="absolute left-6 text-white text-3xl hover:text-purple-400 transition"
            >
              <FaChevronLeft />
            </button>
            <button
              onClick={nextPhoto}
              className="absolute right-6 text-white text-3xl hover:text-purple-400 transition"
            >
              <FaChevronRight />
            </button>

            <motion.img
              key={photos[selectedIndex]}
              src={photos[selectedIndex]}
              alt="selected"
              className="max-h-[80vh] max-w-[90vw] object-contain rounded-lg shadow-2xl"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.5 }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
