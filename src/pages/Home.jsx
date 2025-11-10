import React from 'react'
import { useSelector } from 'react-redux'
import Hero from '../components/Hero'

export default function Home(){
  const categories = useSelector(state=>state.gallery.categories)
  return (
    
    <div>
      <Hero />
     
    
    </div>
  )
}
// import { motion } from "framer-motion";
// import React, { useEffect } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { fetchMedia } from "../redux/gallerySlice";

// export default function Home() {
//   const dispatch = useDispatch();
//   const { media, status } = useSelector((state) => state.gallery);

//   useEffect(() => {
//     dispatch(fetchMedia());
//   }, [dispatch]);

//   if (status === "loading") {
//     return (
//       <div className="flex justify-center items-center min-h-screen bg-black text-gray-400 text-xl">
//         Loading gallery...
//       </div>
//     );
//   }

//   if (status === "failed") {
//     return (
//       <div className="flex justify-center items-center min-h-screen bg-black text-red-500 text-xl">
//         Failed to load media. Please try again later.
//       </div>
//     );
//   }

//   return (
//     <section className="bg-gradient-to-b from-black via-gray-900 to-black text-white py-20 px-6">
//       <div className="max-w-7xl mx-auto text-center">
//         <h1 className="text-5xl font-bold mb-6">Mansi Films Gallery</h1>
//         <p className="text-gray-400 mb-12 text-lg">
//           Relive timeless wedding moments — captured beautifully across India.
//         </p>

//         {media.length === 0 ? (
//           <p className="text-gray-400">No photos or videos yet. Upload some from the admin panel!</p>
//         ) : (
//           <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
//             {media.map((item, index) => (
//               <motion.div
//                 key={item.id || index}
//                 initial={{ opacity: 0, y: 30 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ duration: 0.5, delay: index * 0.05 }}
//                 className="relative rounded-xl overflow-hidden bg-gray-800/50 shadow-md hover:shadow-purple-500/20 transition-all duration-300"
//               >
//                 {item.type === "photo" ? (
//                   <img
//                     src={`http://localhost:5000${item.filePath}`}
//                     alt={item.title}
//                     className="w-full h-64 object-cover hover:scale-105 transition-transform duration-500"
//                     loading="lazy"
//                   />
//                 ) : (
//                   <video
//                     src={`http://localhost:5000${item.filePath}`}
//                     controls
//                     className="w-full h-64 object-cover"
//                   />
//                 )}
//                 <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4 text-left">
//                   <h3 className="text-lg font-semibold">{item.title}</h3>
//                   <p className="text-sm text-gray-400">{item.category}</p>
//                 </div>
//               </motion.div>
//             ))}
//           </div>
//         )}
//       </div>
//     </section>
//   );
// }
