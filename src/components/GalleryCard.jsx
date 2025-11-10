import React from 'react'
import { Link } from 'react-router-dom'

export default function GalleryCard({category}){
  return (
    <Link to={`/portfolio/${category.id}`} className="group block rounded-2xl overflow-hidden shadow hover:shadow-lg transition">
      <div className="relative h-56">
        <img src={category.cover} alt={category.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform"/>
        <div className="absolute inset-0 bg-black/30 flex items-end p-4 text-white">
          <div>
            <h4 className="text-lg font-semibold">{category.title}</h4>
            <p className="text-xs">{category.photos.length} photos</p>
            <p className="text-xs">{category.videos.length} videos</p>
          </div>
        </div>
      </div>
    </Link>
  )
}
