import React from 'react';
import './Navbar.css'; // Import file css vừa tạo

const Navbar = ({ isScrolled }) => {
  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 logo-transition smooth-text ${
        isScrolled 
          ? 'bg-white/90 navbar-glass py-2 shadow-md' 
          : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <div className="logo-transition">
           <h1 className={`font-black tracking-tighter logo-transition ${
              isScrolled ? 'text-2xl text-green-600' : 'text-4xl text-white'
            }`}>
              GREEN EARTH
            </h1>
        </div>

        {/* Menu */}
        <div className="hidden md:flex space-x-8 items-center">
          {['Issues', 'Get Involved', 'News', 'About'].map((item) => (
            <a
              key={item}
              href="#"
              className={`text-sm font-bold uppercase tracking-widest nav-link-effect transition-colors ${
                isScrolled ? 'text-gray-800' : 'text-white'
              }`}
            >
              {item}
            </a>
          ))}
          
          <button className="btn-donate-shadow bg-green-500 hover:bg-green-600 text-white font-bold py-2.5 px-8 rounded-full transition-all active:scale-95">
            DONATE
          </button>
        </div>
      </div>
    </nav>
  );
};