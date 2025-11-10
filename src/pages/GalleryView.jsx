// import React from 'react'
// import { useSelector } from 'react-redux'
// import { Link, useParams } from 'react-router-dom'
// import LightboxGallery from '../components/LightboxGallery'

// export default function GalleryView(){
//   const { category } = useParams()
//   const cat = useSelector(s=> s.gallery.categories.find(c=>c.id===category))
//   if(!cat){
//     return <div className="max-w-4xl mx-auto px-6 py-20"><p className="text-gray-600">Collection not found. <Link to="/portfolio" className="text-blue-600">Back to Portfolio</Link></p></div>
//   }
//   return (
//     <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
//   {/* Page content */}


//     <div className="max-w-6xl mx-auto px-6 py-20">
//       <div className="mb-6"><Link to="/portfolio" className="text-sm text-gray-600">← Back to Portfolio</Link></div>
//       <h2 className="text-3xl font-semibold mb-2">{cat.title}</h2>
//       <p className="text-gray-600 mb-8">{cat.photos.length} photos</p>
//       <LightboxGallery photos={cat.photos} />
//     </div>
//     </div>
//   )
// }
import { motion } from "framer-motion";
import React from "react";
import { useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";
import LightboxGallery from "../components/LightboxGallery";

export default function GalleryView() {
  const { category } = useParams();
  const cat = useSelector((s) =>
    s.gallery.categories.find((c) => c.id === category)
  );

  if (!cat) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-20">
        <p className="text-gray-600">
          Collection not found.{" "}
          <Link to="/portfolio" className="text-blue-600">
            Back to Portfolio
          </Link>
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="mb-6">
        <Link to="/portfolio" className="text-sm text-gray-400">
          ← Back to Portfolio
        </Link>
      </div>

      <h2 className="text-3xl font-bold mb-2">{cat.title}</h2>

      {/* Photos Section */}
      {cat.photos?.length > 0 && (
        <>
          <p className="text-gray-400 mb-6">{cat.photos.length} Photos</p>
          <LightboxGallery photos={cat.photos} />
        </>
      )}

       
      {cat.videos?.length > 0 && (
        <>
        <motion.h3
      initial={{ opacity: 0, y: -20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="text-3xl font-semibold mt-16 mb-10 text-center text-purple-400"
    >
      
    </motion.h3>
          <h3 className="text-2xl font-semibold mt-16 mb-6">Videos</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {cat.videos.map((video, i) => (
              
              <motion.video
                key={i}
                src={video}
                controls
                preload="metadata"
                className="w-full h-60 object-cover rounded-2xl shadow-lg hover:scale-[1.02] transition-transform duration-500"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
              />
                


            ))}
            
          </div>
        </>
      )} 

    </div>
  );
}





   
      
         