import { motion } from "framer-motion";
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchMedia } from "../redux/gallerySlice";

export default function Gallery() {
  const dispatch = useDispatch();
  const { media, status } = useSelector((state) => state.gallery);

  useEffect(() => {
    dispatch(fetchMedia());
  }, [dispatch]);

  if (status === "loading")
    return <p className="text-center text-gray-400 mt-20">Loading...</p>;

  if (status === "failed")
    return <p className="text-center text-red-500 mt-20">Failed to load media.</p>;

  return (
    <section className="bg-gradient-to-b from-black via-gray-900 to-black text-white py-20 px-6">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-12">Our Gallery</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {media.map((item, index) => (
            <motion.div
              key={item.id || index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="rounded-xl overflow-hidden bg-gray-800 shadow-lg hover:shadow-purple-500/30 transition-all duration-300"
            >
              {item.type === "photo" ? (
                <img
                src={`https://mansi-films-backend.onrender.com${item.filePath}`}

                  alt={item.title}
                  className="w-full h-64 object-cover hover:scale-105 transition-transform duration-500"
                />
              ) : (
                <video
                src={`https://mansi-films-backend.onrender.com${item.filePath}`}

                  controls
                  className="w-full h-64 object-cover"
                />
              )}
              <div className="p-4">
                <h3 className="text-lg font-semibold">{item.title}</h3>
                <p className="text-sm text-gray-400">{item.category}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
