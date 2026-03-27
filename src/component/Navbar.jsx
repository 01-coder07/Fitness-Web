import React from 'react'
import logo from "../assets/logo.jpg"

function Navbar() {
  return (
    <nav className="flex items-center justify-between 
                    bg-white/10 backdrop-blur-md 
                    border border-white/10 
                    rounded-full px-6 py-3">

      {/* Logo */}
      <div className='flex items-center gap-2'>
        <img src={logo} alt="logo" className='w-6 h-6'/>
        <span className='text-white font-semibold'>FFL</span>
      </div>

      {/* Links */}
      <div className='flex gap-8 text-gray-300'>
        <a href="#" className='hover:text-white transition text-xl'>About Us</a>
        <a href="#" className='hover:text-white transition text-xl'>Services</a>
        <a href="#" className='hover:text-white transition text-xl'>Project</a>
        <a href="#" className='hover:text-white transition text-xl'>FAQ</a>
      </div>

      {/* CTA */}
      <button className='bg-orange-500 hover:bg-orange-600 
                         text-white px-5 py-2 
                         rounded-full transition'>
        Free Trial
      </button>

    </nav>
  )
}

export default Navbar