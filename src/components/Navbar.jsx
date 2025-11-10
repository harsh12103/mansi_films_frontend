import { Camera } from 'lucide-react'
import React from 'react'
import { Link, NavLink } from 'react-router-dom'

export default function Navbar(){
  return (
    <header className="fixed top-0 w-full z-40 bg-gold/60 backdrop-blur border-b border-golden-200">
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <div className="p-2 bg-white-100 rounded-md"><Camera className="w-5 h-5"/></div>
          <div>
            <div className="font-semibold">Mansi Films</div>
            <div className="text-xs text-white-500">Capturing Love Stories Since 2000</div>
          </div>
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-sm">
          <NavLink to="/portfolio" className={({isActive})=>isActive? 'font-medium text-gray-900':'text-white-700'}>Portfolio</NavLink>
          <NavLink to="/packages" className={({isActive})=>isActive? 'font-medium text-gray-900':'text-white-700'}>Packages</NavLink>
          <NavLink to="/about" className={({isActive})=>isActive? 'font-medium text-gray-900':'text-white-700'}>About</NavLink>
          <NavLink to="/contact" className={({isActive})=>isActive? 'font-medium text-gray-900':'text-white-700'}>Contact</NavLink>
        </nav>
      </div>
    </header>
  )
}
