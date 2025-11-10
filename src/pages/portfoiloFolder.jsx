
import { AnimatePresence, motion } from "framer-motion";
import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

export default function PortfolioFolder() {
  const { folder } = useParams();
  const [media, setMedia] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null); // 🆕 for lightbox

  useEffect(() => {
    const fetchMedia = async () => {
      try {
        const res = await fetch("https://mansi-films-backend.onrender.com/api/media");

        const data = await res.json();
        const filtered = data.filter((m) => m.folder === folder);
        setMedia(filtered);
      } catch (err) {
        console.error("⚠️ Error fetching media:", err);
      }
    };
    fetchMedia();
  }, [folder]);

  return (
    <section className="bg-gradient-to-b from-black via-gray-900 to-black text-white py-20 px-6 min-h-screen">
      <div className="max-w-6xl mx-auto">
        <Link to="/portfolio" className="text-gray-400 hover:text-purple-400">
          ← Back to Portfolio
        </Link>
        <h2 className="text-5xl font-bold mb-10 text-center capitalize">
          {folder}
        </h2>

        {media.length === 0 ? (
          <p className="text-center text-gray-400">
            No media in this folder yet.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {media.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
                whileHover={{ scale: 1.05 }}
                className="bg-gray-800/50 rounded-xl overflow-hidden shadow-lg hover:shadow-purple-500/20 transition-all cursor-pointer"
                onClick={() => setSelectedItem(item)} // 🆕 open lightbox
              >
                {item.type === "photo" ? (
                  <img
                  src={`https://mansi-films-backend.onrender.com${item.filePath}`}
                    alt={item.title}
                    className="w-full h-60 object-cover"
                  />
                ) : (
                  <video
                  src={`https://mansi-films-backend.onrender.com${item.filePath}`}
                    muted
                    autoPlay
                    controls
                    loop
                    className="w-full h-60 object-cover"
                  />
                )}
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* 🆕 LIGHTBOX OVERLAY */}
      {/* 🆕 FIXED LIGHTBOX OVERLAY */}
<AnimatePresence>
  {selectedItem && (
    <motion.div
      className="fixed inset-0 bg-black/90 backdrop-blur-md flex items-center justify-center z-50"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={() => setSelectedItem(null)}
    >
      <motion.div
        className="relative max-w-6xl w-[90%] md:w-[80%] p-6 rounded-lg shadow-lg bg-black/40"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ duration: 0.3 }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* ❌ Close Button — always visible */}
        <button
          onClick={() => setSelectedItem(null)}
          className="absolute top-4 right-6 z-[1000] text-white text-5xl font-bold bg-black/60 hover:bg-red-600 hover:text-white transition-all rounded-full px-4 pb-2"
          style={{
            boxShadow: "0 0 10px rgba(255,255,255,0.4)",
          }}
        >
          ×
        </button>

        {/* Image or Video */}
        <div className="flex justify-center items-center">
          {selectedItem.type === "photo" ? (
            <img
            src={`https://mansi-films-backend.onrender.com${selectedItem.filePath}`}
              alt={selectedItem.title}
              className="max-h-[85vh] w-auto mx-auto rounded-lg object-contain"
            />
          ) : (
            <video
            src={`https://mansi-films-backend.onrender.com${selectedItem.filePath}`}
              controls
              autoPlay
              className="max-h-[85vh] w-auto mx-auto rounded-lg object-contain"
            />
          )}
        </div>

        <p className="text-center text-gray-300 mt-6 text-lg">
          {selectedItem.title} — {selectedItem.category}
        </p>
      </motion.div>
    </motion.div>
  )}
</AnimatePresence>

    </section>
  );
}
