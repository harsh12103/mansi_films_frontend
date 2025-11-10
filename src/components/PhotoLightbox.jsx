import { AnimatePresence, motion } from "framer-motion";
import React from "react";
import { FaChevronLeft, FaChevronRight, FaTimes } from "react-icons/fa";

export default function PhotoLightbox({ photos, index, onClose, onNext, onPrev }) {
  return (
    <AnimatePresence>
      {index !== null && (
        <motion.div
          key="lightbox"
          className="fixed inset-0 bg-black/90 flex items-center justify-center z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* Close Button */}
          <button
            className="absolute top-6 right-6 text-white text-2xl hover:text-purple-400 transition"
            onClick={onClose}
          >
            <FaTimes />
          </button>

          {/* Prev Button */}
          <button
            className="absolute left-6 text-white text-3xl hover:text-purple-400 transition"
            onClick={onPrev}
          >
            <FaChevronLeft />
          </button>

          {/* Next Button */}
          <button
            className="absolute right-6 text-white text-3xl hover:text-purple-400 transition"
            onClick={onNext}
          >
            <FaChevronRight />
          </button>

          {/* Image */}
          <motion.img
            key={photos[index]}
            src={photos[index]}
            alt="gallery"
            className="max-h-[80vh] max-w-[90vw] object-contain rounded-lg shadow-2xl"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.5 }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
