// import { motion } from "framer-motion";
// import React from "react";
// import { useSelector } from "react-redux";
// import GalleryCard from "../components/GalleryCard";

// export default function Portfolio() {
//   const categories = useSelector((state) => state.gallery.categories);

//   return (
//     <section className="bg-gradient-to-b from-gray-900 via-black to-gray-900 text-white py-24 px-6">
//         <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8"></div>
//       <div className="max-w-6xl mx-auto">
//         {/* Header Section */}
//         <motion.div
//           initial={{ opacity: 0, y: -40 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8 }}
//           className="text-center mb-16"
//         >
//           <h2 className="text-5xl font-bold tracking-tight mb-4">
//             Our Timeless Creations
//           </h2>
//           <p className="text-gray-400 max-w-2xl mx-auto text-lg">
//             Explore our curated collections — each frame tells a love story.
//             Click on any category to dive into the full gallery.
//           </p>
//         </motion.div>

//         {/* Animated Grid */}
//         <motion.div
//           initial="hidden"
//           animate="visible"
//           variants={{
//             hidden: { opacity: 0 },
//             visible: {
//               opacity: 1,
//               transition: { staggerChildren: 0.15 },
//             },
//           }}
//           className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
//         >
//           {categories.map((cat) => (
//             <motion.div
//               key={cat.id}
//               variants={{
//                 hidden: { opacity: 0, scale: 0.9, y: 20 },
//                 visible: { opacity: 1, scale: 1, y: 0 },
//               }}
//               transition={{ duration: 0.4 }}
//             >
//               <GalleryCard category={cat} />
//             </motion.div>
//           ))}
//         </motion.div>
//       </div>
//     </section>
//   );
// }





// import { motion } from "framer-motion";
// import React, { useEffect } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { Link } from "react-router-dom";
// import { fetchMedia } from "../redux/gallerySlice";

// export default function Portfolio() {
//   const dispatch = useDispatch();
//   const { media, status } = useSelector((state) => state.gallery || {});

//   // Fetch media once on load
//   useEffect(() => {
//     dispatch(fetchMedia());
//   }, [dispatch]);

//   if (status === "loading") {
//     return (
//       <div className="flex justify-center items-center min-h-screen bg-black text-gray-400 text-xl">
//         Loading portfolio...
//       </div>
//     );
//   }

//   if (status === "failed") {
//     return (
//       <div className="flex justify-center items-center min-h-screen bg-black text-red-500 text-xl">
//         Failed to load portfolio. Please try again later.
//       </div>
//     );
//   }

//   if (!media || media.length === 0) {
//     return (
//       <div className="flex justify-center items-center min-h-screen bg-black text-gray-400 text-lg">
//         No photos or videos available yet.
//       </div>
//     );
//   }

//   // ✅ Group media by category (Wedding, Pre-Wedding, etc.)
//   const grouped = media.reduce((acc, item) => {
//     if (!acc[item.category]) acc[item.category] = [];
//     acc[item.category].push(item);
//     return acc;
//   }, {});

//   return (
//     <section className="bg-gradient-to-b from-black via-gray-900 to-black text-white py-20 px-6">
//       <div className="max-w-7xl mx-auto text-center">
//         <h1 className="text-5xl font-bold mb-6">Our Portfolio</h1>
//         <p className="text-gray-400 mb-12 text-lg">
//           Explore our work — weddings, pre-weddings, baby shoots, and cinematic teasers.
//         </p>

//         {Object.keys(grouped).map((category, i) => (
//           <div key={i} className="mb-16">
//             <h2 className="text-3xl font-semibold mb-6">{category}</h2>
//             <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
//               {grouped[category].map((item, index) => (
//                 <motion.div
//                   key={item.id || index}
//                   initial={{ opacity: 0, y: 30 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   transition={{ duration: 0.5, delay: index * 0.05 }}
//                   className="relative rounded-xl overflow-hidden bg-gray-800/40 shadow-lg hover:shadow-purple-500/20 transition-all duration-300"
//                 >
//                   {item.type === "photo" ? (
//                     <img
//                       src={`http://localhost:5000${item.filePath}`}
//                       alt={item.title}
//                       className="w-full h-64 object-cover hover:scale-105 transition-transform duration-500"
//                       loading="lazy"
//                     />
//                   ) : (
//                     <video
//                       src={`http://localhost:5000${item.filePath}`}
//                       controls
//                       className="w-full h-64 object-cover"
//                     />
//                   )}

//                   <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-3 text-left">
//                     <h3 className="text-lg font-semibold">{item.title}</h3>
//                   </div>
//                 </motion.div>
//               ))}
//             </div>
//           </div>
//         ))}

//         <Link
//           to="/contact"
//           className="inline-block mt-8 px-8 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-full font-semibold shadow-lg transition-all duration-300"
//         >
//           Book Your Event
//         </Link>
//       </div>
//     </section>
//   );
// }




// import React, { useEffect, useState } from "react";
// import { Link } from "react-router-dom";

// export default function Portfolio() {
//   const [media, setMedia] = useState([]);
//   const [folders, setFolders] = useState([]);

//   // ✅ Fetch media data from backend
//   useEffect(() => {
//     const fetchMedia = async () => {
//       try {
//         const res = await fetch("http://localhost:5000/api/media");
//         const data = await res.json();
//         setMedia(data);

//         // Extract unique folders
//         const uniqueFolders = [...new Set(data.map((m) => m.folder))].filter(Boolean);
//         setFolders(uniqueFolders);
//       } catch (err) {
//         console.error("⚠️ Error fetching media:", err);
//       }
//     };
//     fetchMedia();
//   }, []);

//   return (
//     <section className="bg-gradient-to-b from-black via-gray-900 to-black text-white py-20 px-6 min-h-screen">
//       <div className="max-w-6xl mx-auto text-center">
//         <h2 className="text-5xl font-bold mb-10">Our Portfolio</h2>
//         <p className="text-gray-400 mb-12 text-lg">
//           Explore our photography & videography albums — each crafted with passion and precision.
//         </p>

//         {/* Folder Display */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
//           {folders.map((folder, index) => {
//             // Pick a cover image from that folder
//             const folderItems = media.filter((m) => m.folder === folder);
//             const cover = folderItems.find((m) => m.type === "photo") || folderItems[0];

//             return (
//               <Link
//                 key={index}
//                 to={`/portfolio/${folder}`}
//                 className="group bg-gray-800/50 rounded-2xl overflow-hidden hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-purple-500/30"
//               >
//                 {cover ? (
//                   cover.type === "photo" ? (
//                     <img
//                       src={`http://localhost:5000${cover.filePath}`}
//                       alt={folder}
//                       className="w-full h-64 object-cover group-hover:opacity-80 transition-all duration-300"
//                     />
//                   ) : (
//                     <video
//                       src={`http://localhost:5000${cover.filePath}`}
//                       muted
//                       loop
//                       autoPlay
//                       className="w-full h-64 object-cover group-hover:opacity-80 transition-all duration-300"
//                     />
//                   )
//                 ) : (
//                   <div className="w-full h-64 flex items-center justify-center bg-gray-700 text-gray-400">
//                     No media yet
//                   </div>
//                 )}
//                 <div className="p-5">
//                   <h3 className="text-2xl font-semibold text-purple-400">{folder}</h3>
//                   <p className="text-gray-400 mt-1">{folderItems.length} items</p>
//                 </div>
//               </Link>
//             );
//           })}
//         </div>
//       </div>
//     </section>
//   );
// }




import { motion } from "framer-motion";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Portfolio() {
  const [folders, setFolders] = useState([]);
  const [media, setMedia] = useState([]);
  const [loading, setLoading] = useState(true);

  // ✅ Fetch all media from backend
  useEffect(() => {
    const fetchMedia = async () => {
      try {
        const res = await fetch("https://mansi-films-backend.onrender.com/api/media");

        const data = await res.json();
        setMedia(data);
        const uniqueFolders = [...new Set(data.map((m) => m.folder))].filter(Boolean);
        setFolders(uniqueFolders);
      } catch (err) {
        console.error("⚠️ Error fetching media:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchMedia();
  }, []);

  if (loading)
    return (
      <div className="flex justify-center items-center h-screen text-gray-300 text-xl">
        Loading portfolio...
      </div>
    );

  if (folders.length === 0)
    return (
      <div className="text-center py-24 text-gray-400 text-lg">
        No albums available yet. Please upload from Admin Panel.
      </div>
    );

  return (
    <section className="bg-gradient-to-b from-black via-gray-900 to-black text-white py-20 px-6 min-h-screen">
      <div className="max-w-6xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl font-bold mb-10 tracking-tight"
        >
          📸 Our Portfolio
        </motion.h2>

        <p className="text-gray-400 mb-16 text-lg max-w-2xl mx-auto">
          Explore our beautiful collections of wedding, pre-wedding, candid, and cinematic moments.
        </p>

        {/* Display all folders as albums */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
          {folders.map((folder, i) => {
            const folderItems = media.filter((m) => m.folder === folder);
            const coverItem =
              folderItems.find((m) => m.type === "photo") || folderItems[0];

            return (
              <motion.div
                key={folder}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="relative bg-gray-800/40 border border-gray-700 rounded-2xl overflow-hidden backdrop-blur-md hover:shadow-2xl hover:shadow-purple-500/20 transition-all duration-300 group"
              >
                <Link to={`/portfolio/${folder}`}>
                  {coverItem ? (
                    coverItem.type === "photo" ? (
                      <img
                        src={`https://mansi-films-backend.onrender.com${coverItem.filePath}`}
                        alt={folder}
                        className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110"
                      />
                    ) : (
                      <video
                        src={`https://mansi-films-backend.onrender.com${coverItem.filePath}`}
                        className="w-full h-64 object-cover"
                        muted
                        autoPlay
                        loop
                      />
                    )
                  ) : (
                    <div className="w-full h-64 bg-gray-700 flex items-center justify-center text-gray-400">
                      No media yet
                    </div>
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-end justify-center pb-6">
                    <h3 className="text-2xl font-semibold text-white">{folder}</h3>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
// import { AnimatePresence, motion } from "framer-motion";
// import React, { useEffect, useState } from "react";

// export default function Portfolio() {
//   const [folders, setFolders] = useState([]);
//   const [media, setMedia] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [selectedItem, setSelectedItem] = useState(null); // 🆕 For lightbox

//   // ✅ Fetch all media from backend
//   useEffect(() => {
//     const fetchMedia = async () => {
//       try {
//         const res = await fetch("http://localhost:5000/api/media");
//         const data = await res.json();
//         setMedia(data);
//         const uniqueFolders = [...new Set(data.map((m) => m.folder))].filter(Boolean);
//         setFolders(uniqueFolders);
//       } catch (err) {
//         console.error("⚠️ Error fetching media:", err);
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchMedia();
//   }, []);

//   if (loading)
//     return (
//       <div className="flex justify-center items-center h-screen text-gray-300 text-xl">
//         Loading portfolio...
//       </div>
//     );

//   if (folders.length === 0)
//     return (
//       <div className="text-center py-24 text-gray-400 text-lg">
//         No albums available yet. Please upload from Admin Panel.
//       </div>
//     );

//   return (
//     <section className="bg-gradient-to-b from-black via-gray-900 to-black text-white py-20 px-6 min-h-screen">
//       <div className="max-w-6xl mx-auto text-center">
//         <motion.h2
//           initial={{ opacity: 0, y: -30 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.6 }}
//           className="text-5xl font-bold mb-10 tracking-tight"
//         >
//           📸 Our Portfolio
//         </motion.h2>

//         <p className="text-gray-400 mb-16 text-lg max-w-2xl mx-auto">
//           Explore our beautiful collections of wedding, pre-wedding, candid, and cinematic moments.
//         </p>

//         {/* Display all folders as albums */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
//           {folders.map((folder, i) => {
//             const folderItems = media.filter((m) => m.folder === folder);
//             const coverItem =
//               folderItems.find((m) => m.type === "photo") || folderItems[0];

//             return (
//               <motion.div
//                 key={folder}
//                 initial={{ opacity: 0, y: 40 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 transition={{ duration: 0.5, delay: i * 0.1 }}
//                 whileHover={{ scale: 1.05 }}
//                 className="relative bg-gray-800/40 border border-gray-700 rounded-2xl overflow-hidden backdrop-blur-md hover:shadow-2xl hover:shadow-purple-500/20 transition-all duration-300 group"
//               >
//                 {coverItem ? (
//                   coverItem.type === "photo" ? (
//                     <img
//                       src={`http://localhost:5000${coverItem.filePath}`}
//                       alt={folder}
//                       className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110 cursor-pointer"
//                       onClick={() => setSelectedItem(coverItem)} // 🆕 Click to enlarge
//                     />
//                   ) : (
//                     <video
//                       src={`http://localhost:5000${coverItem.filePath}`}
//                       className="w-full h-64 object-cover cursor-pointer"
//                       muted
//                       autoPlay
//                       loop
//                       onClick={() => setSelectedItem(coverItem)} // 🆕 Click to enlarge
//                     />
//                   )
//                 ) : (
//                   <div className="w-full h-64 bg-gray-700 flex items-center justify-center text-gray-400">
//                     No media yet
//                   </div>
//                 )}

//                 <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-end justify-center pb-6">
//                   <h3 className="text-2xl font-semibold text-white">{folder}</h3>
//                 </div>
//               </motion.div>
//             );
//           })}
//         </div>
//       </div>

//       {/* 🆕 LIGHTBOX POPUP */}
//       <AnimatePresence>
//         {selectedItem && (
//           <motion.div
//             className="fixed inset-0 bg-black/90 backdrop-blur-md flex items-center justify-center z-50"
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             onClick={() => setSelectedItem(null)} // close on background click
//           >
//             <motion.div
//               className="relative max-w-5xl w-full p-4"
//               initial={{ scale: 0.9, opacity: 0 }}
//               animate={{ scale: 1, opacity: 1 }}
//               exit={{ scale: 0.9, opacity: 0 }}
//               transition={{ duration: 0.3 }}
//               onClick={(e) => e.stopPropagation()} // prevent closing on content click
//             >
//               <button
//                 onClick={() => setSelectedItem(null)}
//                 className="absolute top-3 right-6 text-white text-4xl font-bold hover:text-red-500"
//               >
//                 ×
//               </button>

//               {selectedItem.type === "photo" ? (
//                 <img
//                   src={`http://localhost:5000${selectedItem.filePath}`}
//                   alt={selectedItem.title}
//                   className="w-full h-auto rounded-lg shadow-lg"
//                 />
//               ) : (
//                 <video
//                   src={`http://localhost:5000${selectedItem.filePath}`}
//                   controls
//                   autoPlay
//                   className="w-full h-auto rounded-lg shadow-lg"
//                 />
//               )}

//               <p className="text-center text-gray-300 mt-4 text-lg">
//                 {selectedItem.title} — {selectedItem.category}
//               </p>
//             </motion.div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </section>
//   );
// }
