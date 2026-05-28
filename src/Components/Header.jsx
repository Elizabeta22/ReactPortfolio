import React from 'react'
import { useState } from 'react';

// Your hamburger menu component
function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="bg-gray-600 text-white">
      <div className="flex justify-between items-center p-5">
        {/* Logo */}
        <div>
          <img src="/bethlogo.jpg" alt="logo" className="rounded-full w-15 h-15 object-cover ml-5" />
        </div>
        
        {/* Desktop Navigation - Hidden on mobile */}
        <nav className="hidden md:block">
          <ul className='flex space-x-4 mr-5'>
            <li className='hover:text-gray-300'><a href="#home">Home</a></li>
            <li className='hover:text-gray-300'><a href="#about">About Me</a></li>
            <li className='hover:text-gray-300'><a href="#skills">Skills</a></li>
            <li className='hover:text-gray-300'><a href="#contact">Contact</a></li>
          </ul>
        </nav>
        
        {/* Hamburger Button - Visible only on mobile */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden mr-5 focus:outline-none"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isOpen ? (
              // X icon when open
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              // Hamburger icon when closed
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>
      
      {/* Mobile Navigation Menu - Shows when hamburger is clicked */}
      {isOpen && (
        <nav className="md:hidden bg-grey-700">
          <ul className='flex flex-col space-y-4 p-5'>
            <li className='hover:text-gray-300'><a href="#home" onClick={() => setIsOpen(false)}>Home</a></li>
            <li className='hover:text-gray-300'><a href="#about" onClick={() => setIsOpen(false)}>About Me</a></li>
            <li className='hover:text-gray-300'><a href="#skills" onClick={() => setIsOpen(false)}>Skills</a></li>
            <li className='hover:text-gray-300'><a href="#contact" onClick={() => setIsOpen(false)}>Contact</a></li>
          </ul>
        </nav>
      )}
    </div>
  );
}

export default Navbar;