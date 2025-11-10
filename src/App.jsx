import { AnimatePresence, motion } from "framer-motion"
import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Footer from './components/Footer'
import Navbar from './components/Navbar'
import About from './pages/About'
import AdminLogin from "./pages/AdminLogin"
import AdminPanel from "./pages/AdminPanel"
import AdminUpload from "./pages/AdminUpload"
import BookForm from "./pages/BookForm"
import Contact from './pages/Contact'

import Gallery from "./pages/Gallery"
import GalleryView from './pages/GalleryView'
import Home from './pages/Home'
import Packages from './pages/Packages'
import Portfolio from './pages/Portfolio'
import PortfolioFolder from "./pages/portfoiloFolder"

export default function App(){
  return (
    

 
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
    
    <AnimatePresence mode="wait">
      <motion.div
    key={location.pathname}
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    transition={{ duration: 0.6 }}
  >
      <Routes location={location}>
      
<Route path="/admin/login" element={<AdminLogin />} />
<Route path="/admin/upload" element={<AdminUpload />} />
          <Route path="/" element={<Home/>} />
          <Route path="/book" element={<BookForm />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/admin" element={<AdminPanel />} />
          <Route path="/portfolio" element={<Portfolio/>} />
          
<Route path="/portfolio/:folder" element={<PortfolioFolder />} />
          <Route path="/portfolio/:category" element={<GalleryView/>} />
          <Route path="/packages" element={<Packages/>} />
          <Route path="/about" element={<About/>} />
          <Route path="/contact" element={<Contact/>} />
       
        </Routes>
        
        </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  )
}


// Inside Routes:


// Inside your <Routes>:

