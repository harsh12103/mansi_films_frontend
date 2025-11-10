import { motion } from "framer-motion";
import React, { useRef, useState } from "react";
import { Link } from "react-router-dom";
export default function Hero() {
  const videoRef = useRef(null);
  const [isMuted, setIsMuted] = useState(true);

  const toggleMute = () => {
    const video = videoRef.current;
    if (video) {
      video.muted = !video.muted;
      setIsMuted(video.muted);
      if (video.paused) video.play(); // Ensure video resumes
    }
  };
  return (
    <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
      <video
        ref={videoRef}
        autoPlay
        loop
        playsInline
        muted={isMuted}
        className="absolute inset-0 w-full h-full object-cover"
        src="/public/New folder (4)/WhatsApp Video 2025-11-04 at 10.31.41_30c3d99a.mp4" type="video/mp4"
      >
       
      </video>
      <div className="absolute bottom-6 right-6 z-20">
        <button
          onClick={toggleMute}
          className="bg-black/40 text-white px-3 py-2 rounded-full text-sm hover:bg-black/60 transition"
        >
          {isMuted ? "🔇 " : "🔊 "}
        </button>
      </div>

      <div className="hero-overlay"></div>

      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.4, ease: "easeOut" }}
        className="relative z-20 text-center px-6"
      >
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 1 }}
          className="text-5xl md:text-7xl leading-tight font-serif-heading font-extrabold tracking-tight"
        >
          Mansi Films
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 1 }}
          className="mt-4 text-mf-muted text-sm md:text-base max-w-2xl mx-auto"
        >
          Capturing emotions that last forever — cinematic wedding films &
          photography since 2000.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 1 }}
          className="mt-8 flex items-center justify-center gap-4"
        >
          <Link
            to="/portfolio"
            className="px-6 py-3 rounded-full btn-gold font-medium hover:scale-105 transition-transform"
          >
            View Portfolio
          </Link>
          <Link
            to="/contact"
            className="px-5 py-3 rounded-full border border-white/10 text-sm hover:bg-white/5 transition-all"
          >
            Book Your Date
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
          className="mt-6 text-xs text-mf-muted"
        >
          Meerut (Main) • Services all over India
        </motion.div>
      </motion.div>
    </section>
  )
}
