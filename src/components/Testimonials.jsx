import { motion } from 'framer-motion'
import React from 'react'

export default function Testimonials({items}){
  // simple horizontal scroll with framer-motion
  return (
    <div className="max-w-5xl mx-auto">
      <motion.div className="flex gap-6 overflow-x-auto py-4" drag="x" dragConstraints={{ left: -300, right: 0 }}>
        {items.map((t,i)=>(
          <motion.div key={i} className="testimonial min-w-[300px]" whileHover={{ scale: 1.02 }}>
            <p className="text-mf-muted">“{t.text}”</p>
            <p className="mt-3 font-medium">— {t.name}</p>
          </motion.div>
        ))}
      </motion.div>
    </div>
  )
}
