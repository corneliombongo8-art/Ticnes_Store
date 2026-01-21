<<<<<<< HEAD

import { NavLink } from "react-router-dom";

export default function Header({navLinks}) {
  return (
    <header className="bg-white border-b border-black/10 z-50 fixed w-full px-6 py-1">
      <div className="max-w-7xl mx-auto py-4 flex items-center gap-6">
        
        {/* Logo */}
        <div className="flex items-center gap-2 font-bold text-lg">
          <div className="w-9 h-9 flex items-center justify-center rounded-full bg-linear-to-r from-blue-500 to-purple-600 text-white">
            T
          </div>
          <span>TicnesStore</span>
        </div>

        {/* Search */}
        <div className="flex-1">
=======
import { useState } from 'react';
import { NavLink } from "react-router-dom";

export default function Header({ navLinks }) {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white border-b border-black/10 z-50 fixed w-full px-4 md:px-6 py-1">
      <div className="max-w-7xl mx-auto py-4 flex items-center justify-between md:gap-6">
        
        {/* Logo e Menu Mobile */}
        <div className="flex items-center gap-4">
          {/* Botão Menu Mobile */}
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>

          {/* Logo com Link */}
          <NavLink to="/" className="flex items-center gap-2">
            <div className="w-9 h-9 flex items-center justify-center rounded-full bg-gradient-to-r from-blue-500 to-purple-600 text-white">
              T
            </div>
            <span className="hidden md:block font-bold text-lg">TicnesStore</span>
          </NavLink>
        </div>

        {/* Search Desktop */}
        <div className="hidden md:flex flex-1 mx-6">
>>>>>>> 7d40b2b (ultima atualização)
          <input
            type="text"
            placeholder="Buscar aplicativos..."
            className="w-full px-4 py-2 rounded-xl border border-black/10 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

<<<<<<< HEAD
        {/* Navigation */}

        <nav className="flex items-center gap-6">
=======
        {/* Search Mobile */}
        <div className="md:hidden">
          <button 
            onClick={() => setIsSearchOpen(!isSearchOpen)}
            className="p-2 rounded-lg hover:bg-gray-100"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>
        </div>

        {/* Navigation Desktop */}
        <nav className="hidden md:flex items-center gap-6">
>>>>>>> 7d40b2b (ultima atualização)
          {navLinks.map(link => (
            <NavLink
              key={link.id}
              to={link.href}
              className={({ isActive }) =>
                `flex items-center gap-1 font-medium transition
                ${isActive
                  ? "text-blue-600 border-b-2 border-blue-600"
                  : "text-gray-700 hover:text-blue-600"}`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

      </div>
<<<<<<< HEAD
    </header>
  );
}
=======

      {/* Search Bar Mobile (Dropdown) */}
      {isSearchOpen && (
        <div className="md:hidden px-4 py-3 border-t border-gray-100 bg-white">
          <div className="max-w-7xl mx-auto">
            <input
              type="text"
              placeholder="Buscar aplicativos..."
              className="w-full px-4 py-3 rounded-xl border border-black/10 focus:outline-none focus:ring-2 focus:ring-blue-500"
              autoFocus
            />
          </div>
        </div>
      )}

      {/* Menu Mobile (Dropdown) */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-gray-100 bg-white">
          <div className="max-w-7xl mx-auto px-4 py-3">
            {navLinks.map(link => (
              <NavLink
                key={link.id}
                to={link.href}
                onClick={() => setIsMenuOpen(false)}
                className={({ isActive }) =>
                  `block py-3 px-2 font-medium transition border-l-4
                  ${isActive
                    ? "text-blue-600 border-blue-600 bg-blue-50"
                    : "text-gray-700 border-transparent hover:text-blue-600 hover:bg-gray-50"}`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
>>>>>>> 7d40b2b (ultima atualização)
