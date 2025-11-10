import { Instagram } from 'lucide-react'
import React from 'react'

export default function Footer(){
  return (
    <footer className="border-t mt-12 py-8">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-sm text-gray-500">© {new Date().getFullYear()} Mansi Films — Capturing Love Stories Since 2000</p>
        <div className="flex items-center gap-4">
          <a href="https://www.instagram.com/mansifilms/" target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm text-gray-700"><Instagram className="w-4"/> @mansifilms</a>
          <a href="https://www.youtube.com/@mansifilmsstudio9448" className="text-sm text-gray-700">YouTube</a>
        </div>
      </div>
    </footer>
  )
}
